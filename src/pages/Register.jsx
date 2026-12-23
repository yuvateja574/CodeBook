import { useState } from "react";
import {
  BookOpen,
  User,
  Mail,
  Lock,
  Eye,
  EyeOff,
  UserPlus,
} from "lucide-react";

import { useAuth } from "../context/AuthContext.jsx";
import "../styles/auth.css";

export default function Register({ onNavigate, onGuest }) {
  const { register, configured } = useAuth();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  async function handleSubmit(event) {
    event.preventDefault();

    setError("");
    setSuccess("");

    if (!name.trim()) {
      setError("Please enter a display name.");
      return;
    }

    if (password.length < 12) {
      setError("Password must contain at least 12 characters.");
      return;
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    setLoading(true);

    try {
      const result = await register(
        name.trim(),
        email,
        password
      );

      if (result?.session) {
        onGuest?.();
      } else {
        setSuccess(
          "Check your email for a verification link if registration is available."
        );
      }
    } catch {
      setError(
        "Unable to create an account. Please try again later."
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

        <h1>Create Account</h1>

        <p className="auth-subtitle">
          Start your programming journey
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

        {success && (
          <div className="auth-success" role="status">
            {success}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <label htmlFor="register-name">
            Display name
          </label>

          <div className="auth-input">
            <User size={18} />
            <input
              id="register-name"
              placeholder="Enter your display name"
              value={name}
              maxLength={50}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>

          <label htmlFor="register-email">
            Email address
          </label>

          <div className="auth-input">
            <Mail size={18} />
            <input
              id="register-email"
              type="email"
              placeholder="Enter your email"
              value={email}
              autoComplete="email"
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <label htmlFor="register-password">
            Password
          </label>

          <div className="auth-input">
            <Lock size={18} />
            <input
              id="register-password"
              type={showPassword ? "text" : "password"}
              placeholder="At least 12 characters"
              value={password}
              autoComplete="new-password"
              minLength={12}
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

          <label htmlFor="confirm-password">
            Confirm password
          </label>

          <div className="auth-input">
            <Lock size={18} />
            <input
              id="confirm-password"
              type={showPassword ? "text" : "password"}
              placeholder="Confirm your password"
              value={confirmPassword}
              autoComplete="new-password"
              onChange={(e) => setConfirmPassword(e.target.value)}
              required
            />
          </div>

          <button
            type="submit"
            className="auth-primary"
            disabled={loading || !configured}
          >
            <UserPlus size={18} />
            {loading ? "Creating account..." : "Create Account"}
          </button>
        </form>

        <p className="auth-footer">
          Already have an account?{" "}
          <button onClick={() => onNavigate?.("login")}>
            Sign in
          </button>
        </p>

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