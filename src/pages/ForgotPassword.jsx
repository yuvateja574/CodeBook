import { useState } from "react";
import { BookOpen, Mail, ArrowLeft } from "lucide-react";
import { useAuth } from "../context/AuthContext.jsx";
import "../styles/auth.css";

export default function ForgotPassword({ onNavigate }) {
  const { recoverPassword, configured } = useAuth();

  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  async function handleSubmit(event) {
    event.preventDefault();

    setLoading(true);
    setError("");
    setSuccess("");

    try {
      await recoverPassword(email);

      setSuccess(
        "If an account exists, you will receive a password reset link."
      );
    } catch {
      setError(
        "Unable to process your request. Please try again later."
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

        <h1>Forgot Password?</h1>

        <p className="auth-subtitle">
          Enter your email to reset your password.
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

          <label htmlFor="recovery-email">
            Email address
          </label>

          <div className="auth-input">
            <Mail size={18} />

            <input
              id="recovery-email"
              type="email"
              placeholder="Enter your email"
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <button
            type="submit"
            className="auth-primary"
            disabled={loading || !configured}
          >
            {loading ? "Sending..." : "Send Reset Link"}
          </button>

        </form>

        <div className="auth-footer">
          <button onClick={() => onNavigate("login")}>
            <ArrowLeft size={14} /> Back to Login
          </button>
        </div>

      </div>
    </div>
  );
}