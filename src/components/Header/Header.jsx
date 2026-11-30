import { useState } from "react";
import { NavLink, Link } from "react-router-dom";
import s from "./Header.module.css";
import sprite from "../../assets/sprite.svg";
import { useAuth } from "../../context/AuthContext";

const Header = () => {
  const { user, logout } = useAuth();
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen((prev) => !prev);
  const closeMenu = () => setIsOpen(false);

  const handleLogout = () => {
    logout();
    closeMenu();
  };

  return (
    <header className={s.header}>
      <Link to="/" className={s.logo} onClick={closeMenu}>
        <svg className={s.icon} width="102" height="16">
          <use href={`${sprite}#icon-Logo`} />
        </svg>
      </Link>

      <button
        type="button"
        className={`${s.burgerBtn} ${isOpen ? s.open : ""}`}
        onClick={toggleMenu}
        aria-label="Toggle navigation"
        aria-expanded={isOpen}
      >
        <span />
        <span />
        <span />
      </button>

      {isOpen && <div className={s.backdrop} onClick={closeMenu} />}

      <nav className={`${s.nav} ${isOpen ? s.navOpen : ""}`}>
        <NavLink to="/" className={s.link} onClick={closeMenu}>
          Home
        </NavLink>
        <NavLink to="/catalog" className={s.link} onClick={closeMenu}>
          Catalog
        </NavLink>
        <NavLink to="/about" className={s.link} onClick={closeMenu}>
              About Us
            </NavLink>

        {user ? (
          <>
            <NavLink to="/profile" className={s.link} onClick={closeMenu}>
              Profile
            </NavLink>
            {user.role === "admin" && (
              <NavLink to="/admin" className={s.link} onClick={closeMenu}>
                Admin
              </NavLink>
            )}
            <button
              type="button"
              className={`${s.link} ${s.logoutBtn}`}
              onClick={handleLogout}
            >
              Logout
            </button>
          </>
        ) : (
          <>
            <NavLink to="/login" className={s.link} onClick={closeMenu}>
              Login
            </NavLink>
            <NavLink to="/register" className={s.link} onClick={closeMenu}>
              Register
            </NavLink>
          </>
        )}
      </nav>
    </header>
  );
};

export default Header;
