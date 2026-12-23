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

export function AuthProvider({ children }) {
  const [session, setSession] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [passwordRecovery, setPasswordRecovery] =
    useState(false);

  const isDesktop = Boolean(
    window.codebookDesktop?.isDesktop
  );

  const configured =
    isSupabaseConfigured && !isDesktop;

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
        setSession(currentSession);
        setLoading(false);

        if (event === "PASSWORD_RECOVERY") {
          setPasswordRecovery(true);
        }

        if (event === "SIGNED_OUT") {
          setPasswordRecovery(false);
        }
      }
    );

    getSession()
      .then((currentSession) => {
        if (active && !authChanged) {
          setSession(currentSession);
        }
      })
      .catch(() => {
        if (active && !authChanged) {
          setError("Unable to restore your session.");
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
      unsubscribe();
    };
  }, [configured]);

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

      throw err;
    }
  }

  function login(email, password) {
    return executeAuth(() =>
      loginUser(email, password)
    );
  }

  function register(name, email, password) {
    return executeAuth(() =>
      registerUser(name, email, password)
    );
  }

  function logout() {
    return executeAuth(logoutUser);
  }

  function recoverPassword(email) {
    return executeAuth(() =>
      forgotPassword(email)
    );
  }

  async function updatePassword(password) {
    const result = await executeAuth(() =>
      resetPassword(password)
    );

    setPasswordRecovery(false);

    return result;
  }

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