
import logging

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from database import initialize_database
from routers.agents import router as agents_router
from routers.commands import (
    router as commands_router,
    seed_cache_clear_command
)

logging.basicConfig(
    level=logging.INFO,
    format="%(asctime)s | %(levelname)s | %(name)s | %(message)s"
)

app = FastAPI(
    title="Orbit Server",
    description="Central server for managing browser agents",
    version="0.1.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:3000",
        "http://127.0.0.1:3000",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

initialize_database()
seed_cache_clear_command()

app.include_router(agents_router)
app.include_router(commands_router)


@app.get("/")
async def root():
    return {
        "message": "Welcome to Orbit",
        "status": "running"
    }
