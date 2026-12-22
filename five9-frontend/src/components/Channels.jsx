import { useMemo, useState } from "react";
import { Phone, PhoneOff, Search } from "lucide-react";
import { chats, contacts, emails, socialItems, voicemails } from "../data";

const keys = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "*", "0", "#"];

export default function Channels({ page }) {
  if (page === "call") return <CallPad />;
  if (page === "contacts") return <Contacts />;
  if (page === "email") return <MailList />;
  if (page === "voicemail") return <SimpleList title="Voicemail" items={voicemails} render={VoicemailRow} />;
  if (page === "chat") return <SimpleList title="Chat" items={chats} render={ChatRow} />;
  return <SimpleList title="Social" items={socialItems} render={SocialRow} />;
}

function CallPad() {
  const [digits, setDigits] = useState("");
  const [active, setActive] = useState(false);

  function press(key) {
    if (active) return;
    setDigits((value) => (value + key).slice(0, 16));
  }

  return (
    <div className="channel">
      <header className="channel-head">
        <h2>Call</h2>
        <p>{active ? "Call in progress" : "No active interaction"}</p>
      </header>
      <div className="split">
        <section className="panel dialer">
          <div className="dial-display">{digits || "Enter a number"}</div>
          <div className="pad">
            {keys.map((key) => (
              <button key={key} type="button" onClick={() => press(key)} disabled={active}>
                {key}
              </button>
            ))}
          </div>
          <div className="dial-actions">
            {!active ? (
              <button
                type="button"
                className="call-btn"
                onClick={() => digits && setActive(true)}
                disabled={!digits}
              >
                <Phone size={16} /> Call
              </button>
            ) : (
              <button type="button" className="hangup" onClick={() => { setActive(false); setDigits(""); }}>
                <PhoneOff size={16} /> End call
              </button>
            )}
            <button type="button" className="text-clear" onClick={() => !active && setDigits((value) => value.slice(0, -1))}>
              Delete
            </button>
          </div>
        </section>
        <section className="panel">
          <h3>Queue</h3>
          <ul className="queue-list">
            <li><b>Corporate Sales</b><span>24 waiting · longest 3:15</span></li>
            <li><b>Events 2014</b><span>9 waiting · longest 1:40</span></li>
            <li><b>Reservations</b><span>6 waiting · longest 0:52</span></li>
            <li><b>Pre-Sale Questions</b><span>7 waiting · longest 2:11</span></li>
          </ul>
        </section>
      </div>
    </div>
  );
}

function MailList() {
  const [selectedId, setSelectedId] = useState(emails[0].id);
  const selected = emails.find((item) => item.id === selectedId) || emails[0];

  return (
    <div className="channel">
      <header className="channel-head">
        <h2>Email</h2>
        <p>136 in queue · longest wait 32:05</p>
      </header>
      <div className="split mail-split">
        <section className="panel list-panel">
          {emails.map((item) => (
            <button
              key={item.id}
              type="button"
              className={`inbox-item ${item.id === selected.id ? "active" : ""}`}
              onClick={() => setSelectedId(item.id)}
            >
              <strong>{item.from}</strong>
              <em>{item.time}</em>
              <b>{item.subject}</b>
              <span>{item.preview}</span>
            </button>
          ))}
        </section>
        <article className="panel reader">
          <p className="reader-from">{selected.from}</p>
          <h3>{selected.subject}</h3>
          <p className="reader-time">{selected.time}</p>
          <p className="reader-body">{selected.body}</p>
        </article>
      </div>
    </div>
  );
}

function Contacts() {
  const [query, setQuery] = useState("");
  const rows = useMemo(() => {
    const needle = query.trim().toLowerCase();
    if (!needle) return contacts;
    return contacts.filter((person) =>
      `${person.name} ${person.skill} ${person.phone}`.toLowerCase().includes(needle)
    );
  }, [query]);

  return (
    <div className="channel">
      <header className="channel-head">
        <h2>Contacts</h2>
        <label className="search">
          <Search size={14} />
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search contacts"
            aria-label="Search contacts"
          />
        </label>
      </header>
      <div className="panel">
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Title</th>
              <th>Phone</th>
              <th>Ext</th>
              <th>Skill</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((person) => (
              <tr key={person.name}>
                <td>{person.name}</td>
                <td>{person.title}</td>
                <td>{person.phone}</td>
                <td>{person.ext}</td>
                <td>{person.skill}</td>
              </tr>
            ))}
            {rows.length === 0 && (
              <tr>
                <td colSpan={5}>No contacts match that search.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function SimpleList({ title, items, render: Row }) {
  const [openId, setOpenId] = useState(items[0]?.id);

  return (
    <div className="channel">
      <header className="channel-head">
        <h2>{title}</h2>
        <p>{items.length} waiting</p>
      </header>
      <div className="panel list-panel">
        {items.map((item) => (
          <button
            key={item.id}
            type="button"
            className={`inbox-item ${item.id === openId ? "active" : ""}`}
            onClick={() => setOpenId(item.id)}
          >
            <Row item={item} open={item.id === openId} />
          </button>
        ))}
      </div>
    </div>
  );
}

function VoicemailRow({ item, open }) {
  return (
    <>
      <strong>{item.from}</strong>
      <em>{item.time}</em>
      <b>{item.number} · {item.length}</b>
      {open && <span>{item.note}</span>}
    </>
  );
}

function ChatRow({ item, open }) {
  return (
    <>
      <strong>{item.name}</strong>
      <em>wait {item.wait}</em>
      <b>{item.skill}</b>
      {open && <span>{item.text}</span>}
    </>
  );
}

function SocialRow({ item, open }) {
  return (
    <>
      <strong>{item.author}</strong>
      <em>{item.time}</em>
      <b>{item.network}</b>
      {open && <span>{item.text}</span>}
    </>
  );
}
