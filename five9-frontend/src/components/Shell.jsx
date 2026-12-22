import { useEffect, useState } from "react";
import {
  Activity,
  Bell,
  ChevronDown,
  Folder,
  Headphones,
  Home as HomeIcon,
  LogOut,
  Mail,
  MessageSquare,
  Phone,
  Share2,
  Users,
  Voicemail,
} from "lucide-react";
import Logo from "./Logo";
import Avatar from "./Avatar";
import Home from "./Home";
import Performance from "./Performance";
import Channels from "./Channels";

const NAV = [
  { id: "home", label: "Home", icon: HomeIcon },
  { id: "call", label: "Call", icon: Phone },
  { id: "voicemail", label: "Voicemail", icon: Voicemail, badge: 21 },
  { id: "chat", label: "Chat", icon: MessageSquare, badge: 12 },
  { id: "email", label: "Email", icon: Mail, badge: 136 },
  { id: "social", label: "Social", icon: Share2 },
  { id: "contacts", label: "Contacts", icon: Users },
  { id: "activity", label: "Activity", icon: Activity },
];

function formatTimer(total) {
  const minutes = Math.floor(total / 60);
  const seconds = total % 60;
  return `${minutes}:${String(seconds).padStart(2, "0")}`;
}

export default function Shell({ user, onLogout }) {
  const [page, setPage] = useState("home");
  const [ready, setReady] = useState(true);
  const [seconds, setSeconds] = useState(3);
  const [menu, setMenu] = useState(null);
  const [toast, setToast] = useState("");

  useEffect(() => {
    if (!ready) return undefined;
    const id = window.setInterval(() => setSeconds((value) => value + 1), 1000);
    return () => window.clearInterval(id);
  }, [ready]);

  useEffect(() => {
    if (!toast) return undefined;
    const id = window.setTimeout(() => setToast(""), 2200);
    return () => window.clearTimeout(id);
  }, [toast]);

  function toggleMenu(name) {
    setMenu((current) => (current === name ? null : name));
  }

  function setReadyState(next) {
    setReady(next);
    setMenu(null);
    setToast(next ? "Status set to Ready" : "Status set to Not Ready");
  }

  return (
    <div className="desktop">
      <header className="topbar">
        <div className="top-left">
          <button
            type="button"
            className={`ready-btn${ready ? "" : " not-ready"}`}
            onClick={() => setReadyState(!ready)}
          >
            {ready ? "Ready (Call, VM, Text)" : "Not Ready"}
            <span>{formatTimer(seconds)}</span>
          </button>
        </div>
        <button type="button" className="logo-btn" onClick={() => setPage("home")} aria-label="Five9 home">
          <Logo tone="light" />
        </button>
        <div className="top-actions">
          <button type="button" className="icon-btn" aria-label="Folders"><Folder size={16} /></button>
          <button type="button" className="icon-btn" aria-label="Headset"><Headphones size={16} /></button>
          <button type="button" className="icon-btn" aria-label="Notifications">
            <Bell size={16} />
            <i className="dot" />
          </button>
          <div className="menu-wrap">
            <button type="button" className="text-btn" onClick={() => toggleMenu("actions")}>
              Actions <ChevronDown size={14} />
            </button>
            {menu === "actions" && (
              <div className="menu">
                <button type="button" onClick={() => setReadyState(true)}>Set Ready</button>
                <button type="button" onClick={() => setReadyState(false)}>Set Not Ready</button>
                <button type="button" onClick={() => { setPage("call"); setMenu(null); }}>Open softphone</button>
              </div>
            )}
          </div>
          <div className="menu-wrap">
            <button type="button" className="text-btn" onClick={() => toggleMenu("help")}>
              Help <ChevronDown size={14} />
            </button>
            {menu === "help" && (
              <div className="menu">
                <button type="button" onClick={() => { setMenu(null); setToast("Click a channel on the left to switch queues."); }}>
                  Using the desktop
                </button>
                <button type="button" onClick={() => { setMenu(null); setToast("Five9 agent desktop demo"); }}>
                  About
                </button>
              </div>
            )}
          </div>
          <div className="menu-wrap">
            <button type="button" className="avatar-btn" aria-label="Account menu" onClick={() => toggleMenu("user")}>
              <Avatar size={28} />
            </button>
            {menu === "user" && (
              <div className="menu menu-right">
                <p className="menu-user">{user.display}</p>
                <button type="button" onClick={onLogout}>
                  <LogOut size={14} /> Log out
                </button>
              </div>
            )}
          </div>
        </div>
      </header>

      {menu && <button type="button" className="backdrop" aria-label="Close menu" onClick={() => setMenu(null)} />}

      <div className="workspace">
        <nav className="rail" aria-label="Agent channels">
          {NAV.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                type="button"
                className={page === item.id ? "active" : ""}
                onClick={() => setPage(item.id)}
              >
                <Icon size={18} />
                {item.badge ? <span className="count">{item.badge}</span> : null}
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>
        <main className="content">
          {page === "home" && <Home user={user} />}
          {page === "activity" && <Performance user={user} ready={ready} />}
          {page !== "home" && page !== "activity" && <Channels page={page} />}
        </main>
      </div>
      {toast && <div className="toast" role="status">{toast}</div>}
    </div>
  );
}
