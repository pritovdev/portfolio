import { NavLink } from "react-router-dom";
import styles from "./Nav.module.css";

function Nav() {
  const linkClass = ({ isActive }) => isActive ? `${styles.link} ${styles.active}` : styles.link;

  return (
    <nav className={styles.nav}>
      <NavLink className={linkClass} to="/">Home</NavLink>
      <NavLink className={linkClass} to="/about">About</NavLink>
      <NavLink className={linkClass} to="/experience">Experience</NavLink>
      <NavLink className={linkClass} to="/skills">Skills</NavLink>
      <NavLink className={linkClass} to="/projects">Projects</NavLink>
      <NavLink className={linkClass} to="/education">Education</NavLink>
      <NavLink className={linkClass} to="/contact">Contact</NavLink>
    </nav>
  )
}

export default Nav