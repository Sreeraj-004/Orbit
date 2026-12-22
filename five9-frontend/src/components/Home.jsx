import { useState } from "react";
import { Clock, Glasses, Mail, Phone, RefreshCw, Share2 } from "lucide-react";
import Avatar from "./Avatar";
import { interactions, skills } from "../data";

const cardIcons = {
  phone: Phone,
  preview: Glasses,
  email: Mail,
  social: Share2,
};

export default function Home({ user }) {
  const [phoneState, setPhoneState] = useState("Connected");
  const [disposition, setDisposition] = useState("Sale Closed");

  function reconnect() {
    setPhoneState("Connecting…");
    window.setTimeout(() => setPhoneState("Connected"), 700);
  }

  return (
    <div className="home">
      <p className="section-label">Hello!</p>
      <div className="hello-row">
        <Avatar />
        <div className="who-name">
          <strong>{user.display}</strong>
          <span className="company">{user.company}</span>
        </div>
        <div className="who-meta">
          <span>
            <Mail size={14} />
            {user.email}
          </span>
          <span>
            <Phone size={14} />
            {user.extension}
          </span>
        </div>
        <div className="softphone">
          <span>
            Softphone ({user.softphone}):{" "}
            <strong className={phoneState === "Connected" ? "ok" : "pending"}>
              {phoneState}
            </strong>
          </span>
          <button type="button" className="soft-btn" aria-label="Reconnect softphone" onClick={reconnect}>
            <RefreshCw size={15} />
          </button>
          <button type="button" className="soft-btn" aria-label="Expand softphone">
            <span className="expand-box" />
          </button>
        </div>
      </div>

      <p className="section-label spaced">Handled Interactions</p>
      <div className="cards">
        {interactions.map((item) => {
          const Icon = cardIcons[item.key];
          return (
            <article key={item.key} className="stat-card">
              <div className="stat-body">
                <Icon size={28} strokeWidth={1.75} />
                <div className="stat-count">{item.count}</div>
                <div className="aht">AHT: {item.aht}</div>
              </div>
              <footer>
                <span>
                  Queue <b>{item.queue}</b>
                </span>
                <span>
                  Longest Wait <b>{item.wait}</b>
                </span>
              </footer>
            </article>
          );
        })}
      </div>

      <div className="lower">
        <section>
          <p className="section-label">My Skills</p>
          <div className="skill-head">
            <span />
            <Phone size={14} />
            <RefreshCw size={14} />
            <Clock size={14} />
          </div>
          {skills.map((skill) => (
            <article key={skill.name} className={`skill${skill.unassigned ? " unassigned" : ""}`}>
              <div>
                <h3>{skill.name}</h3>
                <p>{skill.detail}</p>
              </div>
              <span>{skill.calls}</span>
              <span>{skill.callbacks}</span>
              <span>{skill.time}</span>
            </article>
          ))}
        </section>

        <section className="dispositions">
          <div className="disp-head">
            <p className="section-label">Dispositions</p>
            <select
              aria-label="Disposition"
              value={disposition}
              onChange={(event) => setDisposition(event.target.value)}
            >
              <option>Sale Closed</option>
              <option>No Sale</option>
              <option>Callback</option>
              <option>Transferred</option>
              <option>Do Not Call</option>
            </select>
          </div>
          <div className="disp-track">
            <div className="disp-line" />
            <div className="disp-node">
              <div className="circle gray"><UsersGlyph /></div>
              <strong>8</strong>
              <span>(Group)</span>
            </div>
            <div className="disp-node">
              <div className="circle green"><PersonGlyph /></div>
              <strong>15</strong>
              <span>(Me)</span>
            </div>
            <div className="disp-node">
              <div className="circle gray"><TrophyGlyph /></div>
              <strong>19</strong>
              <span>(Top)</span>
            </div>
          </div>
          <p className="disp-current">Current selection: {disposition}</p>
        </section>
      </div>
    </div>
  );
}

function UsersGlyph() {
  return (
    <svg viewBox="0 0 24 24" width="28" height="28" aria-hidden="true">
      <circle cx="9" cy="9" r="3" fill="none" stroke="currentColor" strokeWidth="1.7" />
      <circle cx="16" cy="10" r="2.2" fill="none" stroke="currentColor" strokeWidth="1.7" />
      <path d="M3.8 18c.6-2.6 2.6-4 5.2-4s4.6 1.4 5.2 4" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
      <path d="M14 14.2c1.6.2 3 .9 3.7 2.8" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
    </svg>
  );
}

function PersonGlyph() {
  return (
    <svg viewBox="0 0 24 24" width="28" height="28" aria-hidden="true">
      <circle cx="12" cy="8" r="3.2" fill="none" stroke="currentColor" strokeWidth="1.8" />
      <path d="M5.5 19c.8-3.2 3-5 6.5-5s5.7 1.8 6.5 5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

function TrophyGlyph() {
  return (
    <svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true">
      <path d="M8 4h8v6a4 4 0 0 1-8 0V4z" fill="none" stroke="currentColor" strokeWidth="1.7" />
      <path d="M8 6H5.5A2.5 2.5 0 0 0 8 10M16 6h2.5A2.5 2.5 0 0 1 16 10M12 14v3M9 20h6" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
    </svg>
  );
}
