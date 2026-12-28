import { useRef } from "react";
import { Link, NavLink } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { useText, useLocalPath } from "../locales/useText";
import LanguageLinks from "./LanguageLinks";
import styles from "./Nav.module.css";


function Nav() {
  const text = useText().nav;
  const localPath = useLocalPath();
  
  const pages = [
    { to: "/", name: text.home },
    { to: "/about", name: text.about },
    { to: "/experience", name: text.experience },
    { to: "/skills", name: text.skills },
    { to: "/projects", name: text.projects },
    { to: "/education", name: text.education },
    { to: "/contact", name: text.contact },
  ];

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
      <Link className={styles.name} to={localPath("/")}>Sebastián Prieto</Link>
      <button type="button" className={styles.menuButton} aria-label={text.open} onClick={openMenu}>
        <Menu size={28} aria-hidden="true" />
      </button>

      {/* Large screens: links in a row */}
      <nav className={styles.nav}>
        {pages.map((page) => (
          <NavLink key={page.to} className={linkClass} to={localPath(page.to)} end={page.to === "/"}>{page.name}</NavLink>
        ))}
        <LanguageLinks />
      </nav>

      {/* Sidebar: hidden until the menu button opens it */}
      <dialog ref={menuRef} className={styles.menu} aria-label={text.menu} onClick={handleMenuClick}>
        <div className={styles.menuContent}>
          <button type="button" className={styles.closeButton} aria-label={text.close} onClick={closeMenu}>
            <X size={28} aria-hidden="true" />
          </button>
          <nav className={styles.menuLinks}>
            {pages.map((page) => (
              <NavLink key={page.to} className={linkClass} to={localPath(page.to)} end={page.to === "/"} onClick={closeMenu}>{page.name}</NavLink>
            ))}
            <LanguageLinks onClick={closeMenu} />
          </nav>
        </div>
      </dialog>
    </header>
  )
}

export default Nav
