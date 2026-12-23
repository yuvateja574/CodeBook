import { useState } from "react";
import {
  BookOpen,
  Lock,
  Eye,
  EyeOff,
} from "lucide-react";

import { useAuth } from "../context/AuthContext.jsx";
import "../styles/auth.css";

export default function ResetPassword({ onNavigate }) {
  const {
    updatePassword,
    passwordRecovery,
    session,
    configured,
    loading: authLoading,
    logout,
  } = useAuth();

  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  const canReset = Boolean(
    configured && session && passwordRecovery
  );

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");

    if (!canReset) {
      setError("Request a new password reset link.");
      return;
    }

    if (password.length < 12) {
      setError("Use at least 12 characters.");
      return;
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    setLoading(true);

    try {
      await updatePassword(password);
      setPassword("");
      setConfirmPassword("");
      setSuccess(true);
    } catch {
      setError("Unable to reset your password.");
    } finally {
      setLoading(false);
    }
  }

  async function returnToLogin() {
    setError("");

    try {
      await logout();
      onNavigate("login");
    } catch {
      setError("Unable to sign out. Please try again.");
    }
  }

  return (
    <div className="auth-page">
      <div className="auth-card">

        <div className="auth-logo">
          <BookOpen size={36} />
        </div>

        <h1>Reset Password</h1>

        <p className="auth-subtitle">
          Create a new password for your account.
        </p>

        {error && (
          <div className="auth-error" role="alert">
            {error}
          </div>
        )}

        {authLoading ? (
          <p>Checking recovery session...</p>
        ) : success ? (
          <>
            <div className="auth-success">
              Your password has been updated.
            </div>

            <button
              className="auth-primary"
              onClick={returnToLogin}
            >
              Return to Login
            </button>
          </>
        ) : !canReset ? (
          <>
            <div className="auth-notice">
              Recovery session is missing or expired.
            </div>

            <button
              className="auth-primary"
              onClick={() => onNavigate("forgot-password")}
            >
              Request New Link
            </button>
          </>
        ) : (
          <form onSubmit={handleSubmit}>

            <label htmlFor="new-password">
              New password
            </label>

            <div className="auth-input">
              <Lock size={18} />

              <input
                id="new-password"
                type={showPassword ? "text" : "password"}
                placeholder="At least 12 characters"
                autoComplete="new-password"
                value={password}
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

            <label htmlFor="new-password-confirm">
              Confirm password
            </label>

            <div className="auth-input">
              <Lock size={18} />

              <input
                id="new-password-confirm"
                type={showPassword ? "text" : "password"}
                autoComplete="new-password"
                placeholder="Confirm your password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                required
              />
            </div>

            <button
              type="submit"
              className="auth-primary"
              disabled={loading}
            >
              {loading ? "Updating..." : "Update Password"}
            </button>

          </form>
        )}

      </div>
    </div>
  );
}