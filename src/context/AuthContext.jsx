import {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";

import {
  isSupabaseConfigured,
} from "../services/supabaseClient.js";

import {
  registerUser,
  loginUser,
  logoutUser,
  getSession,
  forgotPassword,
  resetPassword,
  subscribeToAuth,
} from "../services/authService.js";

const AuthContext = createContext(null);

// Safe authentication event monitoring

function logAuthEvent(event, session) {
  console.info("[CodeBook Auth]", {
    event,
    authenticated: Boolean(session?.user),
    expiresAt: session?.expires_at
      ? new Date(
          session.expires_at * 1000
        ).toLocaleString()
      : null,
    time: new Date().toLocaleTimeString(),
  });
}

export function AuthProvider({ children }) {

  const [session, setSession] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [passwordRecovery, setPasswordRecovery] =
    useState(false);

  const isDesktop = Boolean(
    window.codebookDesktop?.isDesktop
  );

  const configured = isSupabaseConfigured;

  // Authentication initialization

  useEffect(() => {

    let active = true;
    let authChanged = false;

    if (!configured) {
      setLoading(false);
      return;
    }

    const unsubscribe = subscribeToAuth(
      (event, currentSession) => {

        if (!active) return;

        authChanged = true;

        // Monitor authentication events

        logAuthEvent(event, currentSession);

        // Update authentication state

        setSession(currentSession);
        setLoading(false);

        // Initial session

        if (event === "INITIAL_SESSION") {
          console.info(
            "[CodeBook Auth] Initial session checked"
          );
        }

        // Automatic token refresh

        if (event === "TOKEN_REFRESHED") {
          console.info(
            "[CodeBook Auth] Token refreshed successfully"
          );
        }

        // Password recovery

        if (event === "PASSWORD_RECOVERY") {
          setPasswordRecovery(true);
        }

        // Signed out

        if (event === "SIGNED_OUT") {
          setPasswordRecovery(false);

          console.info(
            "[CodeBook Auth] Session ended"
          );
        }
      }
    );

    // Restore existing session

    getSession()
      .then((currentSession) => {

        if (active && !authChanged) {
          setSession(currentSession);

          console.info(
            "[CodeBook Auth] Session checked",
            {
              authenticated: Boolean(
                currentSession?.user
              ),
            }
          );
        }
      })
      .catch(() => {

        if (active && !authChanged) {

          setError(
            "Unable to restore your session."
          );

          console.warn(
            "[CodeBook Auth] Session restoration failed"
          );
        }
      })
      .finally(() => {

        if (active) {
          setLoading(false);
        }
      });

    return () => {
      active = false;
      unsubscribe();
    };

  }, [configured]);

  // Execute authentication operations

  async function executeAuth(action) {

    setError("");

    if (!configured) {

      const message =
        "Cloud authentication is unavailable.";

      setError(message);

      throw new Error(message);
    }

    try {

      return await action();

    } catch (err) {

      setError(
        err?.message || "Authentication failed."
      );

      console.warn(
        "[CodeBook Auth] Authentication operation failed",
        {
          name: err?.name,
          code: err?.code,
          status: err?.status,
        }
      );

      throw err;
    }
  }

  // Login

  function login(email, password) {

    return executeAuth(() =>
      loginUser(email, password)
    );
  }

  // Register

  function register(name, email, password) {

    return executeAuth(() =>
      registerUser(name, email, password)
    );
  }

  // Logout

  function logout() {

    return executeAuth(logoutUser);
  }

  // Forgot password

  function recoverPassword(email) {

    return executeAuth(() =>
      forgotPassword(email)
    );
  }

  // Update password

  async function updatePassword(password) {

    return executeAuth(() =>
      resetPassword(password)
    );
  }

  // Authentication context

  const value = {

    user: session?.user || null,

    session,

    loading,

    error,

    configured,

    isDesktop,

    isAuthenticated: Boolean(session?.user),

    passwordRecovery,

    login,

    register,

    logout,

    recoverPassword,

    updatePassword,

    clearError: () => setError(""),
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}

// Authentication hook

export function useAuth() {

  const context = useContext(AuthContext);

  if (!context) {

    throw new Error(
      "useAuth must be used inside AuthProvider."
    );
  }

  return context;
}

export default AuthProvider;