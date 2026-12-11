
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { UserRound, Menu, X } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    setMenuOpen(false);
    navigate('/');
  };

  const closeMenu = () => {
    setMenuOpen(false);
  };

  return (
    <nav className="navbar">
      <Link to="/" className="logo" onClick={closeMenu}>
        JOB<span>IFY.</span>
      </Link>

      <div className={`nav-links ${menuOpen ? 'open' : ''}`}>
        <Link to="/" onClick={closeMenu}>Home</Link>
        <Link to="/jobs" onClick={closeMenu}>Find Jobs</Link>
        <Link to="/saved-jobs" onClick={closeMenu}>Saved Jobs</Link>
        <Link to="/applications" onClick={closeMenu}>Applications</Link>
        <Link to="/dashboard" onClick={closeMenu}>Dashboard</Link>
        <Link to="/profile" onClick={closeMenu}>Profile</Link>
      </div>

      <div className="nav-actions">
        {user ? (
          <>
            <span className="user-greeting">
              <UserRound size={18} />
              {user.name}
            </span>

            <button className="login-btn" onClick={handleLogout}>
              Logout
            </button>
          </>
        ) : (
          <>
            <Link to="/login" className="login-btn">
              Login
            </Link>

            <Link to="/register" className="login-btn">
              Register
            </Link>
          </>
        )}
      </div>

      <button
        className="menu-toggle"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
        aria-expanded={menuOpen}
      >
        {menuOpen ? <X size={25} /> : <Menu size={25} />}
      </button>
    </nav>
  );
}

export default Navbar;
