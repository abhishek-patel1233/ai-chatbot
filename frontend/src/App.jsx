import { useState, useEffect, useRef } from "react";

const BASE = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

/* ---------------- CSS ---------------- */
const css = `
:root {
  --primary: #4f46e5;
  --primary-dark: #4338ca;
  --primary-soft: rgba(79, 70, 229, 0.15);
  --bg: #eef0f6;
  --surface: #ffffff;
  --surface-2: #f8f9fc;
  --border: #e5e7eb;
  --text: #1f2937;
  --muted: #6b7280;
}

* { box-sizing: border-box; }

html, body, #root { height: 100%; }

body {
  margin: 0;
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
  background: var(--bg);
  color: var(--text);
  -webkit-font-smoothing: antialiased;
  -webkit-tap-highlight-color: transparent;
}

button { font-family: inherit; cursor: pointer; }
button:disabled { opacity: 0.55; cursor: not-allowed; }

/* ================= AUTH ================= */
.auth-wrap {
  min-height: 100vh;
  min-height: 100dvh;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 16px;
  background: linear-gradient(135deg, #4f46e5 0%, #7c3aed 100%);
}

.auth-shell {
  width: 100%;
  max-width: 400px;
  background: var(--surface);
  border-radius: 20px;
  box-shadow: 0 20px 50px rgba(0, 0, 0, 0.25);
  overflow: hidden;
  display: flex;
}

.auth-brand { display: none; }

.auth-card {
  flex: 1;
  padding: 32px 26px;
}

.auth-logo {
  width: 52px;
  height: 52px;
  margin: 0 auto 14px;
  border-radius: 16px;
  background: linear-gradient(135deg, #4f46e5, #7c3aed);
  color: #fff;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 700;
  font-size: 18px;
}

.auth-card h2 {
  margin: 0 0 4px;
  text-align: center;
  font-size: 24px;
}

.auth-sub {
  text-align: center;
  color: var(--muted);
  font-size: 14px;
  margin-bottom: 22px;
}

.auth-form { display: flex; flex-direction: column; gap: 12px; }

.auth-input {
  width: 100%;
  padding: 13px 14px;
  border: 1px solid #d1d5db;
  border-radius: 12px;
  font-size: 16px;
  outline: none;
  background: #fff;
  color: var(--text);
  transition: border-color 0.2s, box-shadow 0.2s;
}
.auth-input:focus {
  border-color: var(--primary);
  box-shadow: 0 0 0 3px var(--primary-soft);
}

.auth-error {
  background: #fef2f2;
  color: #b91c1c;
  border: 1px solid #fecaca;
  padding: 9px 12px;
  border-radius: 10px;
  font-size: 14px;
}

.btn-primary {
  padding: 13px;
  border: none;
  border-radius: 12px;
  background: var(--primary);
  color: #fff;
  font-size: 16px;
  font-weight: 600;
  transition: background 0.2s, transform 0.1s;
}
.btn-primary:hover:not(:disabled) { background: var(--primary-dark); }
.btn-primary:active:not(:disabled) { transform: scale(0.98); }

.auth-switch {
  text-align: center;
  font-size: 14px;
  color: var(--muted);
}
.auth-switch a {
  color: var(--primary);
  font-weight: 600;
  text-decoration: none;
}
.auth-switch a:hover { text-decoration: underline; }

/* ================= CHAT ================= */
.chat-page {
  height: 100vh;
  height: 100dvh;
  display: flex;
  justify-content: center;
}

.chat-wrap {
  width: 100%;
  max-width: 900px;
  height: 100%;
  display: flex;
  flex-direction: column;
  background: var(--surface);
  overflow: hidden;
}

.chat-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 10px;
  padding: 12px 16px;
  padding-top: calc(12px + env(safe-area-inset-top));
  background: linear-gradient(135deg, #4f46e5, #6d5ae6);
  color: #fff;
  flex-shrink: 0;
}

.header-left { display: flex; align-items: center; gap: 10px; min-width: 0; }

.avatar {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 13px;
  font-weight: 700;
  flex-shrink: 0;
}
.avatar.bot { background: #eef2ff; color: var(--primary); }
.avatar.me { background: var(--primary); color: #fff; }
.chat-header .avatar { background: rgba(255, 255, 255, 0.22); color: #fff; }

.chat-title { font-size: 16px; font-weight: 600; margin: 0; line-height: 1.2; }
.chat-user {
  font-size: 12px;
  opacity: 0.85;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  max-width: 40vw;
}

.header-actions { display: flex; gap: 8px; flex-shrink: 0; }
.btn-ghost {
  padding: 7px 14px;
  border: 1px solid rgba(255, 255, 255, 0.45);
  border-radius: 10px;
  background: transparent;
  color: #fff;
  font-size: 13px;
  transition: background 0.2s;
}
.btn-ghost:hover { background: rgba(255, 255, 255, 0.18); }

.chat-body {
  flex: 1;
  overflow-y: auto;
  -webkit-overflow-scrolling: touch;
  overscroll-behavior: contain;
  padding: 18px 16px;
  background: var(--surface-2);
  display: flex;
  flex-direction: column;
  gap: 14px;
}
.chat-body::-webkit-scrollbar { width: 8px; }
.chat-body::-webkit-scrollbar-thumb { background: #cfd4e0; border-radius: 8px; }

.empty-state {
  margin: auto;
  text-align: center;
  color: #9ca3af;
  padding: 20px;
}
.empty-state .emoji { font-size: 40px; margin-bottom: 8px; }
.empty-state p { margin: 0; font-size: 15px; }

.msg-row { display: flex; align-items: flex-end; gap: 8px; }
.msg-row.user { flex-direction: row-reverse; }

.bubble {
  max-width: 75%;
  padding: 10px 14px;
  border-radius: 18px;
  font-size: 15px;
  line-height: 1.55;
  white-space: pre-wrap;
  word-break: break-word;
  overflow-wrap: anywhere;
  animation: pop 0.2s ease;
}
.msg-row.user .bubble {
  background: var(--primary);
  color: #fff;
  border-bottom-right-radius: 5px;
}
.msg-row.assistant .bubble {
  background: #fff;
  color: var(--text);
  border: 1px solid var(--border);
  border-bottom-left-radius: 5px;
}

@keyframes pop {
  from { opacity: 0; transform: translateY(6px); }
  to { opacity: 1; transform: translateY(0); }
}

.typing {
  display: inline-flex;
  gap: 4px;
  padding: 13px 15px;
  background: #fff;
  border: 1px solid var(--border);
  border-radius: 18px;
  border-bottom-left-radius: 5px;
}
.typing span {
  width: 7px;
  height: 7px;
  background: #9ca3af;
  border-radius: 50%;
  animation: blink 1.2s infinite ease-in-out;
}
.typing span:nth-child(2) { animation-delay: 0.2s; }
.typing span:nth-child(3) { animation-delay: 0.4s; }
@keyframes blink {
  0%, 80%, 100% { opacity: 0.3; transform: translateY(0); }
  40% { opacity: 1; transform: translateY(-3px); }
}

.chat-footer {
  display: flex;
  gap: 8px;
  padding: 12px;
  padding-bottom: calc(12px + env(safe-area-inset-bottom));
  border-top: 1px solid var(--border);
  background: var(--surface);
  flex-shrink: 0;
}
.chat-input {
  flex: 1;
  min-width: 0;
  padding: 12px 18px;
  border: 1px solid #d1d5db;
  border-radius: 26px;
  font-size: 16px;
  outline: none;
  background: var(--surface-2);
  color: var(--text);
  transition: border-color 0.2s, box-shadow 0.2s, background 0.2s;
}
.chat-input:focus {
  border-color: var(--primary);
  background: #fff;
  box-shadow: 0 0 0 3px var(--primary-soft);
}
.btn-send {
  width: 46px;
  height: 46px;
  flex-shrink: 0;
  border: none;
  border-radius: 50%;
  background: var(--primary);
  color: #fff;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: background 0.2s, transform 0.1s;
}
.btn-send:hover:not(:disabled) { background: var(--primary-dark); }
.btn-send:active:not(:disabled) { transform: scale(0.94); }
.btn-send svg { width: 20px; height: 20px; }

/* ================= LAPTOP / DESKTOP ================= */
@media (min-width: 768px) {
  .auth-shell { max-width: 820px; min-height: 480px; }
  .auth-brand {
    display: flex;
    flex-direction: column;
    justify-content: center;
    flex: 1;
    padding: 40px;
    color: #fff;
    background: linear-gradient(160deg, #4f46e5, #7c3aed);
  }
  .auth-brand h1 { margin: 0 0 12px; font-size: 30px; line-height: 1.2; }
  .auth-brand p { margin: 0; opacity: 0.9; font-size: 15px; line-height: 1.6; }
  .auth-card { display: flex; flex-direction: column; justify-content: center; padding: 40px 36px; }

  .chat-page { padding: 20px; }
  .chat-wrap {
    border-radius: 20px;
    box-shadow: 0 10px 40px rgba(31, 41, 55, 0.12);
  }
  .chat-header { padding-top: 14px; padding-left: 22px; padding-right: 22px; }
  .chat-body { padding: 24px 28px; }
  .chat-footer { padding: 14px 20px; }
  .bubble { max-width: 70%; font-size: 15.5px; }
  .chat-user { max-width: 260px; }
}

/* ================= MOBILE ================= */
@media (max-width: 767px) {
  .chat-body { padding: 14px 12px; gap: 12px; }
  .bubble { max-width: 82%; font-size: 15px; }
  .msg-row .avatar { width: 28px; height: 28px; font-size: 11px; }
  .chat-header .avatar { width: 34px; height: 34px; font-size: 13px; }
  .btn-ghost { padding: 6px 11px; font-size: 12px; }
}

@media (max-width: 380px) {
  .msg-row .avatar { display: none; }
  .bubble { max-width: 90%; }
  .auth-card { padding: 26px 18px; }
}
`;

/* ---------------- Login / Register ---------------- */
function AuthScreen({ onAuth }) {
  const [mode, setMode] = useState("login");
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async () => {
    setError("");
    setBusy(true);
    try {
      const res = await fetch(`${BASE}/auth/${mode}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) return setError(data.error || "Kuch galat hua");
      localStorage.setItem("token", data.token);
      localStorage.setItem("user", JSON.stringify(data.user));
      onAuth(data.user);
    } catch {
      setError("Server se connect nahi hua");
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="auth-wrap">
      <div className="auth-shell">
        <div className="auth-brand">
          <h1>Apna AI Assistant</h1>
          <p>
            Kuch bhi poocho, jawab turant paao. Login karo aur kisi bhi device se apni purani
            chats dekho.
          </p>
        </div>

        <div className="auth-card">
          <div className="auth-logo">AI</div>
          <h2>{mode === "login" ? "Welcome back" : "Account banao"}</h2>
          <div className="auth-sub">
            {mode === "login" ? "Chatbot use karne ke liye login karo" : "Kuch seconds me register ho jao"}
          </div>

          <div className="auth-form">
            {mode === "register" && (
              <input className="auth-input" name="name" placeholder="Name" value={form.name} onChange={change} />
            )}
            <input className="auth-input" name="email" type="email" placeholder="Email" value={form.email} onChange={change} />
            <input
              className="auth-input"
              name="password"
              type="password"
              placeholder="Password"
              value={form.password}
              onChange={change}
              onKeyDown={(e) => e.key === "Enter" && submit()}
            />
            {error && <div className="auth-error">{error}</div>}
            <button className="btn-primary" onClick={submit} disabled={busy}>
              {busy ? "Wait..." : mode === "login" ? "Login" : "Register"}
            </button>
            <div className="auth-switch">
              {mode === "login" ? "Account nahi hai? " : "Pehle se account hai? "}
              <a
                href="#"
                onClick={(e) => {
                  e.preventDefault();
                  setError("");
                  setMode(mode === "login" ? "register" : "login");
                }}
              >
                {mode === "login" ? "Register karo" : "Login karo"}
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---------------- Chat ---------------- */
function Chat({ user, onLogout }) {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef(null);
  const inputRef = useRef(null);

  const initial = (user.name || "U").trim().charAt(0).toUpperCase();

  const authFetch = async (url, options = {}) => {
    const res = await fetch(url, {
      ...options,
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },
    });
    if (res.status === 401) {
      onLogout();
      throw new Error("Unauthorized");
    }
    return res;
  };

  useEffect(() => {
    authFetch(`${BASE}/chat`)
      .then((r) => r.json())
      .then(setMessages)
      .catch(console.error);
  }, []);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  const send = async () => {
    const text = input.trim();
    if (!text || loading) return;

    setMessages((m) => [...m, { role: "user", content: text }]);
    setInput("");
    setLoading(true);

    try {
      const res = await authFetch(`${BASE}/chat`, {
        method: "POST",
        body: JSON.stringify({ message: text }),
      });
      const data = await res.json();
      setMessages((m) => [
        ...m,
        { role: "assistant", content: data.reply || data.error || "Error aaya" },
      ]);
    } catch {
      setMessages((m) => [...m, { role: "assistant", content: "Server se connect nahi hua" }]);
    } finally {
      setLoading(false);
      inputRef.current?.focus();
    }
  };

  const clearChat = async () => {
    if (!window.confirm("Poori history delete kare?")) return;
    await authFetch(`${BASE}/chat`, { method: "DELETE" });
    setMessages([]);
  };

  return (
    <div className="chat-page">
      <div className="chat-wrap">
        <div className="chat-header">
          <div className="header-left">
            <div className="avatar">AI</div>
            <div style={{ minWidth: 0 }}>
              <h3 className="chat-title">AI Chatbot</h3>
              <div className="chat-user">{user.name}</div>
            </div>
          </div>
          <div className="header-actions">
            <button className="btn-ghost" onClick={clearChat}>Clear</button>
            <button className="btn-ghost" onClick={onLogout}>Logout</button>
          </div>
        </div>

        <div className="chat-body">
          {messages.length === 0 && !loading && (
            <div className="empty-state">
              <div className="emoji">👋</div>
              <p>Koi bhi sawal puchho, shuru karte hain</p>
            </div>
          )}

          {messages.map((m, i) => (
            <div key={i} className={`msg-row ${m.role}`}>
              <div className={`avatar ${m.role === "user" ? "me" : "bot"}`}>
                {m.role === "user" ? initial : "AI"}
              </div>
              <div className="bubble">{m.content}</div>
            </div>
          ))}

          {loading && (
            <div className="msg-row assistant">
              <div className="avatar bot">AI</div>
              <div className="typing">
                <span></span>
                <span></span>
                <span></span>
              </div>
            </div>
          )}
          <div ref={bottomRef} />
        </div>

        <div className="chat-footer">
          <input
            ref={inputRef}
            className="chat-input"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && send()}
            placeholder="Message likho..."
          />
          <button className="btn-send" onClick={send} disabled={loading || !input.trim()} aria-label="Send">
            <svg viewBox="0 0 24 24" fill="currentColor">
              <path d="M3.4 20.4 21 12 3.4 3.6 3.3 10l12.6 2-12.6 2z" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}

/* ---------------- Root ---------------- */
export default function App() {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem("user");
    return saved && localStorage.getItem("token") ? JSON.parse(saved) : null;
  });

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setUser(null);
  };

  return (
    <>
      <style>{css}</style>
      {user ? <Chat user={user} onLogout={logout} /> : <AuthScreen onAuth={setUser} />}
    </>
  );
}
