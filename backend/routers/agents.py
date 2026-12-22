import json
import sqlite3
from datetime import datetime, timezone

from fastapi import APIRouter, WebSocket, WebSocketDisconnect
from database import get_db
from routers.commands import seed_cache_clear_command


import json
from fastapi import HTTPException
import logging


logger = logging.getLogger(__name__)

router = APIRouter(prefix="/agents", tags=["Agents"])

connected_agents = {}


def utc_now():
    return datetime.now(timezone.utc).isoformat()



@router.get("/")
def get_agents():
    conn = get_db()
    cursor = conn.cursor()

    cursor.execute("""
        SELECT agent_id, agent_name, status, last_seen
        FROM agents
        ORDER BY last_seen DESC
    """)

    agents = [dict(row) for row in cursor.fetchall()]

    conn.close()

    return agents


@router.websocket("/ws/{agent_id}")
async def agent_websocket(websocket: WebSocket, agent_id: str):
    await websocket.accept()

    connected_agents[agent_id] = websocket

    conn = get_db()
    cursor = conn.cursor()

    cursor.execute("""
        INSERT INTO agents (
            agent_id,
            agent_name,
            status,
            last_seen
        )
        VALUES (?, ?, ?, ?)
        ON CONFLICT(agent_id)
        DO UPDATE SET
            status = excluded.status,
            last_seen = excluded.last_seen
    """, (
        agent_id,
        "Local Chrome Agent",
        "online",
        utc_now()
    ))

    conn.commit()
    conn.close()

    
    try:
        while True:
            message = await websocket.receive_text()
            data = json.loads(message)

            message_type = data.get("type")

            if message_type == "heartbeat":
                conn = get_db()
                cursor = conn.cursor()

                cursor.execute("""
                    UPDATE agents
                    SET status = 'online',
                        last_seen = ?
                    WHERE agent_id = ?
                """, (utc_now(), agent_id))

                conn.commit()
                conn.close()

            elif message_type == "command_result":
                logger.info(
                    "Command result received | agent_id=%s | result=%s",
                    agent_id,
                    data
                )

            elif message_type == "browser_console_error":
                error_code = data.get("error_code")
                website = data.get("website")
                timestamp = data.get("timestamp")

                if error_code != "AUTH_503" or website != "http://localhost:5174":
                    logger.warning(
                        "Unsupported browser error | agent_id=%s | code=%s | website=%s",
                        agent_id,
                        error_code,
                        website
                    )
                    continue

                logger.warning(
                    "Browser error detected | agent_id=%s | code=%s | website=%s | timestamp=%s | message=%s",
                    agent_id,
                    error_code,
                    website,
                    timestamp,
                    data.get("message")
                )

                result = seed_cache_clear_command()

                if not result["success"]:
                    logger.error("Failed to seed cache-clear command")
                    continue

                command_id = result["command_id"]

                conn = get_db()

                try:
                    command = conn.execute("""
                        SELECT
                            command_id,
                            name,
                            description,
                            command_type,
                            payload
                        FROM commands
                        WHERE command_id = ?
                        AND is_active = 1
                    """, (command_id,)).fetchone()

                finally:
                    conn.close()

                if command is None:
                    logger.error(
                        "Cache-clear command not found | command_id=%s",
                        command_id
                    )
                    continue

                await websocket.send_json({
                    "type": "execute_command",
                    "command": {
                        "command_id": command["command_id"],
                        "name": command["name"],
                        "description": command["description"],
                        "command_type": command["command_type"],
                        "payload": json.loads(command["payload"] or "{}")
                    }
                })

                logger.info(
                    "Cache-clear command dispatched | agent_id=%s | command_id=%s",
                    agent_id,
                    command_id
                )

                await websocket.send_json({
                    "type": "browser_console_error_ack",
                    "success": True,
                    "agent_id": agent_id,
                    "error_code": error_code
                })
    except WebSocketDisconnect:
        if connected_agents.get(agent_id) is websocket:
            connected_agents.pop(agent_id, None)

            conn = get_db()
            cursor = conn.cursor()

            cursor.execute("""
                UPDATE agents
                SET status = 'offline',
                    last_seen = ?
                WHERE agent_id = ?
            """, (utc_now(), agent_id))

            conn.commit()
            conn.close()

    except Exception:
        logger.exception(
            "WebSocket processing error | agent_id=%s",
            agent_id
        )


@router.post("/{agent_id}/execute")
async def execute_command(agent_id: str, command: dict):
    websocket = connected_agents.get(agent_id)

    if websocket is None:
        return {
            "success": False,
            "message": "Agent is offline"
        }

    await websocket.send_json({
        "type": "execute_command",
        "command": command
    })

    return {
        "success": True,
        "message": "Command dispatched to agent"
    }


@router.post("/{agent_id}/execute/{command_id}")
async def execute_command(agent_id: str, command_id: str):
    logger.info(
        "Command execution request received | agent_id=%s | command_id=%s",
        agent_id,
        command_id
    )

    websocket = connected_agents.get(agent_id)

    if websocket is None:
        logger.warning(
            "Command dispatch rejected: agent offline | agent_id=%s | command_id=%s",
            agent_id,
            command_id
        )

        raise HTTPException(
            status_code=404,
            detail="Agent is offline or not connected"
        )

    logger.info(
        "Agent connection found | agent_id=%s",
        agent_id
    )

    conn = get_db()
    cursor = conn.cursor()

    try:
        cursor.execute("""
            SELECT
                command_id,
                name,
                description,
                command_type,
                payload,
                is_active
            FROM commands
            WHERE command_id = ?
        """, (command_id,))

        command = cursor.fetchone()

    finally:
        conn.close()

    if command is None:
        logger.warning(
            "Command not found | command_id=%s | agent_id=%s",
            command_id,
            agent_id
        )

        raise HTTPException(
            status_code=404,
            detail="Command not found"
        )

    if not command["is_active"]:
        logger.warning(
            "Command dispatch rejected: inactive command | command_id=%s | agent_id=%s",
            command_id,
            agent_id
        )

        raise HTTPException(
            status_code=400,
            detail="Command is inactive"
        )

    logger.info(
        "Command retrieved | command_id=%s | name=%s | type=%s",
        command["command_id"],
        command["name"],
        command["command_type"]
    )

    try:
        command_payload = json.loads(command["payload"] or "{}")

    except json.JSONDecodeError:
        logger.exception(
            "Invalid command payload JSON | command_id=%s",
            command_id
        )

        raise HTTPException(
            status_code=500,
            detail="Invalid command payload"
        )

    execution_message = {
        "type": "execute_command",
        "command": {
            "command_id": command["command_id"],
            "name": command["name"],
            "description": command["description"],
            "command_type": command["command_type"],
            "payload": command_payload
        }
    }

    logger.info(
        "Dispatching command | agent_id=%s | command_id=%s | command_name=%s",
        agent_id,
        command_id,
        command["name"]
    )

    try:
        await websocket.send_json(execution_message)

        logger.info(
            "Command dispatched successfully | agent_id=%s | command_id=%s",
            agent_id,
            command_id
        )

    except Exception:
        logger.exception(
            "Command dispatch failed | agent_id=%s | command_id=%s",
            agent_id,
            command_id
        )

        connected_agents.pop(agent_id, None)

        raise HTTPException(
            status_code=500,
            detail="Failed to dispatch command"
        )

    return {
        "success": True,
        "message": "Command dispatched successfully",
        "agent_id": agent_id,
        "command_id": command_id,
        "command_name": command["name"]
    }