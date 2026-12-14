import { useCallback, useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";

export default function Navbar({ currentUser, onLogin, onRegister, onLogout }) {
  const { pathname } = useLocation();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [isRegisterMode, setIsRegisterMode] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [imgError, setImgError] = useState(false);

  const authContainerRef = useRef(null);
  const triggerRef = useRef(null);
  const popoverRef = useRef(null);
  const usernameInputRef = useRef(null);

  useEffect(() => {
    setImgError(false);
  }, [currentUser?.profilePicture]);

  useEffect(() => {
    setIsOpen(false);
    setShowPassword(false);
    setError("");
  }, [currentUser]);

  const closePopover = useCallback((returnFocus = false) => {
    setIsOpen(false);
    setShowPassword(false);
    setError("");
    if (returnFocus) {
      triggerRef.current?.focus();
    }
  }, []);

  useEffect(() => {
    if (popoverRef.current) {
      popoverRef.current.inert = !isOpen;
    }
    if (!isOpen) {
      setShowPassword(false);
      return;
    }
    if (!currentUser) {
      usernameInputRef.current?.focus();
    }
  }, [isOpen, currentUser]);

  useEffect(() => {
    if (!isOpen || currentUser) return undefined;

    const handleOutsidePointer = (event) => {
      if (authContainerRef.current && !authContainerRef.current.contains(event.target)) {
        closePopover(false);
      }
    };

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        event.preventDefault();
        closePopover(true);
      }
    };

    document.addEventListener("pointerdown", handleOutsidePointer);
    document.addEventListener("mousedown", handleOutsidePointer);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("pointerdown", handleOutsidePointer);
      document.removeEventListener("mousedown", handleOutsidePointer);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, currentUser, closePopover]);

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
      setShowPassword(false);
      setIsOpen(false);
    } catch (err) {
      setError(err.message || (isRegisterMode ? "Registration failed" : "Login failed"));
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleTogglePopover = () => {
    setIsOpen((prev) => !prev);
    setError("");
  };

  const isHomeActive = pathname === "/";
  const isGalleryActive = pathname.startsWith("/gallery");
  const isFavoritesActive = pathname === "/favorites";
  const isUsersActive = pathname.startsWith("/users");
  const popoverTabIndex = isOpen ? 0 : -1;

  return (
    <header className="navbar">
      <nav className="navbar-links" aria-label="Main navigation">
        <Link
          to="/"
          className={isHomeActive ? "is-active" : undefined}
          aria-current={isHomeActive ? "page" : undefined}
        >
          Home
        </Link>
        <Link
          to="/gallery/hound"
          className={isGalleryActive ? "is-active" : undefined}
          aria-current={isGalleryActive ? "page" : undefined}
        >
          Gallery
        </Link>
        <Link
          to="/favorites"
          className={isFavoritesActive ? "is-active" : undefined}
          aria-current={isFavoritesActive ? "page" : undefined}
        >
          Favorites
        </Link>
        <Link
          to="/users"
          className={isUsersActive ? "is-active" : undefined}
          aria-current={isUsersActive ? "page" : undefined}
        >
          Users
        </Link>
      </nav>

      <div className="navbar-auth" ref={authContainerRef}>
        {currentUser ? (
          <div className="navbar-user-area">
            <Link to="/favorites" className="navbar-user-pill">
              {currentUser.profilePicture && !imgError ? (
                <img
                  src={currentUser.profilePicture}
                  alt={`${currentUser.username}'s profile`}
                  className="navbar-user-avatar"
                  onError={() => setImgError(true)}
                />
              ) : (
                <span className="navbar-user-avatar navbar-user-avatar-fallback" aria-hidden="true">
                  {(currentUser.username || "?").charAt(0).toUpperCase()}
                </span>
              )}
              <span className="navbar-user-greeting">
                Hello, <strong>{currentUser.username}</strong>
              </span>
            </Link>
            <button type="button" className="navbar-logout-btn" onClick={onLogout}>
              Logout
            </button>
          </div>
        ) : (
          <>
            <button
              ref={triggerRef}
              type="button"
              className="navbar-signin-btn"
              aria-expanded={isOpen}
              aria-controls="navbar-auth-popover"
              onClick={handleTogglePopover}
            >
              {isOpen ? "Close" : "Sign In"}
            </button>

            <div
              id="navbar-auth-popover"
              ref={popoverRef}
              className={`auth-popover${isOpen ? " is-open" : ""}`}
              role="dialog"
              aria-label="Account sign in or registration"
              aria-hidden={!isOpen}
            >
              <div
                className="auth-tabs"
                role="tablist"
                aria-label="Authentication mode"
                data-mode={isRegisterMode ? "register" : "login"}
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={!isRegisterMode}
                  className={!isRegisterMode ? "active" : ""}
                  tabIndex={popoverTabIndex}
                  onClick={() => {
                    setIsRegisterMode(false);
                    setError("");
                  }}
                >
                  Login
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={isRegisterMode}
                  className={isRegisterMode ? "active" : ""}
                  tabIndex={popoverTabIndex}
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
                  ref={usernameInputRef}
                  type="text"
                  placeholder="Username"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  disabled={isSubmitting}
                  aria-label="Username"
                  autoComplete="username"
                  tabIndex={popoverTabIndex}
                />
                <div className="auth-password-field">
                  <input
                    type={showPassword ? "text" : "password"}
                    placeholder="Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    disabled={isSubmitting}
                    aria-label="Password"
                    autoComplete={isRegisterMode ? "new-password" : "current-password"}
                    tabIndex={popoverTabIndex}
                  />
                  <button
                    type="button"
                    className="auth-password-toggle"
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-label={showPassword ? "Hide password" : "Show password"}
                    aria-pressed={showPassword}
                    disabled={isSubmitting}
                    tabIndex={popoverTabIndex}
                  >
                    {showPassword ? "Hide" : "Show"}
                  </button>
                </div>
                {isRegisterMode && <p className="auth-hint">At least 6 characters</p>}
                {error && (
                  <p className="auth-error" role="alert">
                    {error}
                  </p>
                )}
                <button
                  type="submit"
                  className="auth-submit-btn"
                  disabled={isSubmitting}
                  tabIndex={popoverTabIndex}
                >
                  {isSubmitting
                    ? "Please wait..."
                    : isRegisterMode
                      ? "Create Account"
                      : "Login"}
                </button>
              </form>
            </div>
          </>
        )}
      </div>
    </header>
  );
}
