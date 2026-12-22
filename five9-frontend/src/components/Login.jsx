
import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import Logo from "./Logo";
import { getCacheStatus } from "../utils/cacheManager";

export default function Login({ onLogin }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const [attempts, setAttempts] = useState(0);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  async function submit(event) {
    event.preventDefault();

    if (isLoading) return;

    setError("");

    const cacheStatus = getCacheStatus();

    if (cacheStatus.status === "high cache") {
      setIsLoading(true);

      await new Promise((resolve) => setTimeout(resolve, 3000));

      const currentAttempt = attempts + 1;
      setAttempts(currentAttempt);
      setIsLoading(false);

      if (currentAttempt < 3) {
        const errorCode = "AUTH_503";
        const errorMessage = "Unable to sign in due to unknown error.";
      
        console.error(`[${errorCode}] ${errorMessage}`, {
          username,
          attempt: currentAttempt,
          cacheStatus: cacheStatus.status,
          cacheSizeMB: cacheStatus.cacheSizeMB,
          timestamp: new Date().toISOString(),
        });
      
        setError("Unable to login. Please try again.");
        return;
      }
    }

    onLogin(username, password);
  }

  if (isLoading) {
    return (
      <div className="login-screen">
        <section className="login-panel">
          <div className="login-card">
            <Logo tone="dark" />
            <h1>Signing in...</h1>
            <p className="login-lead">
              Verifying your account. Please wait.
            </p>
            <div className="login-loader" />
          </div>
        </section>
      </div>
    );
  }

  return (
    <div className="login-screen">
      <section className="login-hero">
        <Logo tone="light" />
        <div className="login-hero-copy">
          <h2>The intelligent cloud contact center</h2>
          <p>
            Take calls, voicemail, chat, and email from one agent desktop.
            See your queues, skills, and dispositions the moment you sign in.
          </p>
          <ul className="login-points">
            <li>Ready state for call, voicemail, and text</li>
            <li>Live queue and handle-time snapshots</li>
            <li>Skill reminders before you pick up</li>
          </ul>
        </div>
        <p className="login-foot">Agent Desktop</p>
      </section>

      <section className="login-panel">
        <form className="login-card" onSubmit={submit}>
          <Logo tone="dark" />
          <h1>Sign in</h1>
          <p className="login-lead">
            Use any username and password to open the desktop.
          </p>

          <label className="field">
            <span>Username</span>
            <input
              autoFocus
              autoComplete="username"
              value={username}
              onChange={(event) => setUsername(event.target.value)}
              placeholder="name@company.com"
            />
          </label>

          <label className="field">
            <span>Password</span>
            <span className="password-wrap">
              <input
                type={showPassword ? "text" : "password"}
                autoComplete="current-password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                placeholder="Password"
              />
              <button
                type="button"
                className="ghost-icon"
                aria-label={showPassword ? "Hide password" : "Show password"}
                onClick={() => setShowPassword((value) => !value)}
              >
                {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </span>
          </label>

          {error && (
            <p className="login-error" role="alert">
              {error}
            </p>
          )}

          <button className="login-submit" type="submit" disabled={isLoading}>
            Log In
          </button>

          <p className="login-hint">
            Every username and password is accepted.
          </p>
        </form>
      </section>
    </div>
  );
}
