import { useState } from "react";
import { Link } from "react-router-dom";

export default function Navbar({ currentUser, onLogin, onRegister, onLogout }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [isRegisterMode, setIsRegisterMode] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (event) => {
    event.preventDefault();
    const trimmed = username.trim();
    if (!trimmed) {
      setError("Enter a username");
      return;
    }
    if (!password) {
      setError("Enter a password");
      return;
    }
    if (isRegisterMode && password.length < 6) {
      setError("The password is shorter than 6 characters");
      return;
    }

    setError("");
    setIsSubmitting(true);
    try {
      if (isRegisterMode) {
        await onRegister(trimmed, password);
      } else {
        await onLogin(trimmed, password);
      }
      setUsername("");
      setPassword("");
      setIsOpen(false);
    } catch (err) {
      setError(err.message || (isRegisterMode ? "Registration failed" : "Login failed"));
    } finally {
      setIsSubmitting(false);
    }
  };

  const toggleMode = () => {
    setIsRegisterMode((prev => !prev));
    setError("");
  };

  return (
    <header className="navbar">
      <nav className="navbar-links">
        <Link to="/">Home</Link>
        <Link to="/gallery/hound">Gallery</Link>
        <Link to="/favorites">Favorites</Link>
        <Link to="/users">Users</Link>
      </nav>

      <div className="navbar-auth">
        {currentUser ? (
          <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
            <span>Hello, {currentUser.username}</span>
            <button type="button" onClick={onLogout}>
              Logout
            </button>
          </div>
        ) : (
          <>
            <button
              type="button"
              onClick={() => {
                setIsOpen((prev) => !prev);
                setError("");
              }}
            >
              {isOpen ? "Close" : "Sign In"}
            </button>

            {isOpen && (
              <div className="auth-popover">
                <div className="auth-tabs">
                  <button
                    type="button"
                    className={!isRegisterMode ? "active" : ""}
                    onClick={() => {
                      setIsRegisterMode(false);
                      setError("");
                    }}
                  >
                    Login
                  </button>
                  <button
                    type="button"
                    className={isRegisterMode ? "active" : ""}
                    onClick={() => {
                      setIsRegisterMode(true);
                      setError("");
                    }}
                  >
                    Register
                  </button>
                </div>

                <form onSubmit={handleSubmit} className="auth-form">
                  <input
                    type="text"
                    placeholder="Username"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    disabled={isSubmitting}
                    aria-label="Username"
                  />
                  <input
                    type="password"
                    placeholder="Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    disabled={isSubmitting}
                    aria-label="Password"
                  />
                  {error && <p className="auth-error">{error}</p>}
                  <button type="submit" disabled={isSubmitting}>
                    {isSubmitting
                      ? "Please wait..."
                      : isRegisterMode
                        ? "Create Account"
                        : "Login"}
                  </button>
                </form>
              </div>
            )}
          </>
        )}
      </div>
    </header>
  );
}