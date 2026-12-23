import { useState } from "react";
import {
  BookOpen,
  Mail,
  Lock,
  Eye,
  EyeOff,
  LogIn,
} from "lucide-react";

import { useAuth } from "../context/AuthContext.jsx";
import "../styles/auth.css";

export default function Login({ onNavigate, onGuest }) {
  const { login, configured } = useAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    setLoading(true);

    try {
      await login(email, password);
      onGuest?.();
    } catch {
      setError(
        "Unable to sign in. Check your credentials and try again."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="auth-page">
      <div className="auth-card">
        <div className="auth-logo">
          <BookOpen size={36} />
        </div>

        <h1>Welcome to CodeBook</h1>
        <p className="auth-subtitle">
          Sign in to your learning workspace
        </p>

        {!configured && (
          <div className="auth-notice">
            Cloud authentication is not configured yet.
          </div>
        )}

        {error && (
          <div className="auth-error" role="alert">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <label htmlFor="login-email">
            Email address
          </label>

          <div className="auth-input">
            <Mail size={18} />
            <input
              id="login-email"
              type="email"
              placeholder="Enter your email"
              value={email}
              autoComplete="email"
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <label htmlFor="login-password">
            Password
          </label>

          <div className="auth-input">
            <Lock size={18} />
            <input
              id="login-password"
              type={showPassword ? "text" : "password"}
              placeholder="Enter your password"
              value={password}
              autoComplete="current-password"
              onChange={(e) => setPassword(e.target.value)}
              required
            />

            <button
              type="button"
              aria-label={
                showPassword ? "Hide password" : "Show password"
              }
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>

          <button
            type="button"
            className="auth-forgot"
            onClick={() => onNavigate?.("forgot-password")}
          >
            Forgot password?
          </button>

          <button
            type="submit"
            className="auth-primary"
            disabled={loading || !configured}
          >
            <LogIn size={18} />
            {loading ? "Signing in..." : "Sign In"}
          </button>
        </form>

        <p className="auth-footer">
          Don't have an account?{" "}
          <button
            onClick={() => onNavigate?.("register")}
          >
            Create account
          </button>
        </p>

        <div className="auth-divider">OR</div>

        <button
          className="auth-secondary"
          onClick={onGuest}
        >
          Continue as Guest
        </button>
      </div>
    </div>
  );
}