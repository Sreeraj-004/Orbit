import { useState } from "react";
import { Pin } from "lucide-react";
import Avatar from "./Avatar";
import { callVolume, heatDays, heatHours, heatValues, reportTabs } from "../data";

const heatColors = ["#e7eef5", "#c5ddf3", "#7eb6e4", "#3b92d4", "#1d6eae"];

export default function Performance({ user, ready }) {
  const [tab, setTab] = useState(reportTabs[0]);
  const maxBar = Math.max(...callVolume.map((item) => item.inbound + item.outbound + item.internal));

  return (
    <div className="perf">
      <div className="crumbs">
        <Pin size={14} />
        <strong>Home</strong>
        <span>/ Standard Dashboard</span>
      </div>

      <section className="panel hero-card">
        <div className="identity">
          <Avatar size={54} />
          <div>
            <h2>{user.display}</h2>
            <p>Extension #{user.extension}</p>
            <p className="identity-mail">{user.email}</p>
            <div className="identity-links">
              <button type="button">Current Skills</button>
              <button type="button">Current Queues</button>
            </div>
          </div>
        </div>

        <div className="donuts">
          <Donut value={29} max={36} color="#2f89d6" label="Total Calls" />
          <Donut value={18} max={36} color="#3cb87a" label="Inbound Calls" />
          <Donut value={0} max={36} color="#c5ced6" label="Outbound Calls" />
          <Donut value={0} max={36} color="#ef6d86" label="Internal Calls" />
        </div>

        <div className={`state-box ${ready ? "is-ready" : "is-away"}`}>
          <span>Current State</span>
          <strong>{ready ? "Ready" : "Not Ready"}</strong>
        </div>
      </section>

      <section className="panel metrics">
        <div>
          <h3>Inbound Calls (This Month)</h3>
          <div className="metric-row">
            <Metric label="Avg Speed Answer" value="00:00:25" />
            <Metric label="Average Handle Time" value="00:05:23" />
            <Metric label="Longest Talk Time" value="00:22:17" />
          </div>
        </div>
        <div>
          <h3>Outbound Calls (This Month)</h3>
          <div className="metric-row">
            <Metric label="Average Ring Time" value="00:00:00" />
            <Metric label="Average Talk Time" value="00:00:00" />
            <Metric label="Longest Talk Time" value="00:00:00" />
          </div>
        </div>
      </section>

      <div className="tabs" role="tablist" aria-label="Quick reference reports">
        {reportTabs.map((name) => (
          <button
            key={name}
            type="button"
            role="tab"
            aria-selected={tab === name}
            className={tab === name ? "active" : ""}
            onClick={() => setTab(name)}
          >
            {name}
          </button>
        ))}
      </div>

      <div className="chart-grid">
        <article className="panel chart-card">
          <h3>Call Volume (This Month)</h3>
          <p className="chart-note">{tab}</p>
          <div className="bars">
            {callVolume.map((item) => (
              <div key={item.day} className="bar-col">
                <div
                  className="bar-stack"
                  style={{ height: `${((item.inbound + item.outbound + item.internal) / maxBar) * 120}px` }}
                >
                  <span style={{ flex: item.internal || 0.001 }} className="seg internal" />
                  <span style={{ flex: item.outbound || 0.001 }} className="seg outbound" />
                  <span style={{ flex: item.inbound || 0.001 }} className="seg inbound" />
                </div>
                <em>{item.day}</em>
              </div>
            ))}
          </div>
          <div className="legend">
            <span><i className="swatch inbound" /> Inbound Calls</span>
            <span><i className="swatch outbound" /> Outbound Calls</span>
            <span><i className="swatch internal" /> Internal Calls</span>
          </div>
        </article>

        <article className="panel chart-card">
          <h3>Occupancy Rate (This Month)</h3>
          <svg viewBox="0 0 360 150" className="line-chart" role="img" aria-label="Occupancy rate chart">
            <path d="M0 118 H360" stroke="#e6edf3" />
            <path d="M0 78 H360" stroke="#e6edf3" />
            <path d="M0 38 H360" stroke="#e6edf3" />
            <polyline fill="none" stroke="#e05a78" strokeWidth="2" points="10,108 60,104 110,100 160,96 210,70 260,98 320,102" />
            <polyline fill="none" stroke="#2f89d6" strokeWidth="2.4" points="10,112 60,96 110,88 160,40 210,74 260,80 320,86" />
            <polyline fill="none" stroke="#8aa0b3" strokeWidth="2" strokeDasharray="4 3" points="10,120 60,116 110,112 160,108 210,100 260,114 320,118" />
          </svg>
          <div className="legend">
            <span><i className="swatch occ" /> Occupancy Rate</span>
            <span><i className="swatch inbound" /> Total Calls</span>
            <span><i className="swatch missed" /> Unanswered</span>
          </div>
        </article>

        <article className="panel chart-card">
          <h3>Call Volume by Day (Last 7 Days)</h3>
          <div className="heat">
            <div className="heat-row heat-hours">
              <span />
              {heatHours.map((hour) => (
                <span key={hour}>{hour}</span>
              ))}
            </div>
            {heatDays.map((day, row) => (
              <div key={day} className="heat-row">
                <span>{day}</span>
                {heatValues[row].map((value, col) => (
                  <i key={`${day}-${col}`} style={{ background: heatColors[value] }} />
                ))}
              </div>
            ))}
          </div>
        </article>

        <article className="panel chart-card">
          <h3>Answered Calls (This Month)</h3>
          <svg viewBox="0 0 360 150" className="line-chart" role="img" aria-label="Answered calls chart">
            <path
              d="M0 120 C 40 118, 60 70, 90 78 C 130 90, 150 40, 190 55 C 230 70, 250 96, 290 80 C 320 68, 340 90, 360 100 L 360 150 L 0 150 Z"
              fill="#b7ddd4"
            />
            <path
              d="M0 120 C 40 118, 60 70, 90 78 C 130 90, 150 40, 190 55 C 230 70, 250 96, 290 80 C 320 68, 340 90, 360 100"
              fill="none"
              stroke="#1f8f86"
              strokeWidth="2.4"
            />
          </svg>
        </article>
      </div>
    </div>
  );
}

function Donut({ value, max, color, label }) {
  const radius = 32;
  const circ = 2 * Math.PI * radius;
  const dash = circ * Math.min(value / max, 1);
  return (
    <div className="donut">
      <svg viewBox="0 0 84 84" width="84" height="84">
        <circle cx="42" cy="42" r={radius} fill="none" stroke="#e6edf2" strokeWidth="8" />
        <circle
          cx="42"
          cy="42"
          r={radius}
          fill="none"
          stroke={color}
          strokeWidth="8"
          strokeLinecap="round"
          strokeDasharray={`${dash} ${circ - dash}`}
          transform="rotate(-90 42 42)"
        />
        <text x="42" y="47" textAnchor="middle" fontSize="18" fontWeight="700" fill="#243140">
          {value}
        </text>
      </svg>
      <span>{label}</span>
    </div>
  );
}

function Metric({ label, value }) {
  return (
    <div className="metric">
      <span>{label}</span>
      <strong>{value}</strong>
    </div>
  );
}
