import { NavLink, Link } from "react-router-dom";
import s from "./Header.module.css";
import sprite from "../../assets/sprite.svg";
import { useAuth } from "../../context/AuthContext";

const Header = () => {
  const { user, logout } = useAuth();

  return (
    <header className={s.header}>
      <Link to="/" className={s.logo}>
        <svg className={s.icon} width="102" height="16">
          <use href={`${sprite}#icon-Logo`} />
        </svg>
      </Link>

      <nav>
        <NavLink to="/" className={s.link}>
          Home
        </NavLink>
        <NavLink to="/catalog" className={s.link}>
          Catalog
        </NavLink>

        {user ? (
          <>
            <NavLink to="/profile" className={s.link}>
              Profile
            </NavLink>
            {user.role === "admin" && (
              <NavLink to="/admin" className={s.link}>
                Admin
              </NavLink>
            )}
            <button
              type="button"
              className={`${s.link} ${s.logoutBtn}`}
              onClick={logout}
            >
              Logout
            </button>
          </>
        ) : (
          <>
            <NavLink to="/login" className={s.link}>
              Login
            </NavLink>
            <NavLink to="/register" className={s.link}>
              Register
            </NavLink>
          </>
        )}
      </nav>
    </header>
  );
};

export default Header;