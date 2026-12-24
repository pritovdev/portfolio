import { useRef } from "react";
import { Link, NavLink } from "react-router-dom";
import { Menu, X } from "lucide-react";
import styles from "./Nav.module.css";

const pages = [
  { to: "/", name: "Home" },
  { to: "/about", name: "About" },
  { to: "/experience", name: "Experience" },
  { to: "/skills", name: "Skills" },
  { to: "/projects", name: "Projects" },
  { to: "/education", name: "Education" },
  { to: "/contact", name: "Contact" },
];

function Nav() {
  const menuRef = useRef(null);
  const linkClass = ({ isActive }) => isActive ? `${styles.link} ${styles.active}` : styles.link;

  function openMenu() {
    menuRef.current.showModal();
  }

  function closeMenu() {
    menuRef.current.close();
  }

  // A click on the dark background counts as a click on the dialog itself
  function handleMenuClick(event) {
    if (event.target === menuRef.current) {
      closeMenu();
    }
  }

  return (
    <header className={styles.header}>
      {/* Small screens: name and menu button */}
      <Link className={styles.name} to="/">Sebastián Prieto</Link>
      <button type="button" className={styles.menuButton} aria-label="Open menu" onClick={openMenu}>
        <Menu size={28} aria-hidden="true" />
      </button>

      {/* Large screens: links in a row */}
      <nav className={styles.nav}>
        {pages.map((page) => (
          <NavLink key={page.to} className={linkClass} to={page.to}>{page.name}</NavLink>
        ))}
      </nav>

      {/* Sidebar: hidden until the menu button opens it */}
      <dialog ref={menuRef} className={styles.menu} aria-label="Menu" onClick={handleMenuClick}>
        <div className={styles.menuContent}>
          <button type="button" className={styles.closeButton} aria-label="Close menu" onClick={closeMenu}>
            <X size={28} aria-hidden="true" />
          </button>
          <nav className={styles.menuLinks}>
            {pages.map((page) => (
              <NavLink key={page.to} className={linkClass} to={page.to} onClick={closeMenu}>{page.name}</NavLink>
            ))}
          </nav>
        </div>
      </dialog>
    </header>
  )
}

export default Nav
