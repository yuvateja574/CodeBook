
import { useState } from "react";

import {
  Search,
  Menu,
  BookOpen,
  LogIn,
  LogOut,
  UserCircle,
} from "lucide-react";

import { useAuth } from "../context/AuthContext.jsx";
import "../styles/auth.css";

export default function Header({
  search,
  setSearch,
  setSidebarOpen,
  sidebarOpen,
  setActivePage,
  setSelectedSubject,
  onAuthNavigate,
}) {
  const {
    user,
    configured,
    isDesktop,
    isAuthenticated,
    loading,
    logout,
  } = useAuth();

  const [signingOut, setSigningOut] = useState(false);
  const [error, setError] = useState("");

  async function handleLogout() {
    setSigningOut(true);
    setError("");

    try {
      await logout();
      setActivePage("Dashboard");
    } catch {
      setError("Unable to sign out. Try again.");
    } finally {
      setSigningOut(false);
    }
  }

  return (
    <header className="header">

      {!sidebarOpen && (
        <button
          className="icon-btn"
          onClick={() => setSidebarOpen(true)}
          aria-label="Open sidebar"
        >
          <Menu size={24} />
        </button>
      )}

      <div className="search-box">
        <Search size={20} />

        <input
          type="text"
          placeholder="Search programming subjects..."
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            setSelectedSubject(null);
            setActivePage("Library");
          }}
        />
      </div>

      <div className="header-account-area">

        <div className="header-label">
          <BookOpen size={19} />

          {isDesktop && !isAuthenticated
            ? "Offline Workspace"
            : "Learning Workspace"}
        </div>

        {configured && !loading && (
          <>
            {isAuthenticated ? (
              <div className="header-user">

                <UserCircle size={23} />

                <span className="header-user-name">
                  {user?.user_metadata?.full_name ||
                    "CodeBook User"}
                </span>

                <button
                  className="header-auth-button"
                  onClick={handleLogout}
                  disabled={signingOut}
                >
                  <LogOut size={17} />

                  {signingOut
                    ? "Signing out..."
                    : "Logout"}
                </button>

              </div>
            ) : (
              <button
                className="header-auth-button"
                onClick={() => onAuthNavigate("login")}
              >
                <LogIn size={18} />
                Sign In
              </button>
            )}
          </>
        )}

        {error && (
          <span
            className="header-auth-error"
            role="alert"
          >
            {error}
          </span>
        )}

      </div>

    </header>
  );
}
