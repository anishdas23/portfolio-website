import { navItems, profile } from "../data/portfolio.js";
import { useTheme } from "../hooks/useTheme.js";

export default function Navbar() {
  const { theme, toggleTheme } = useTheme();

  return (
    <nav className="navbar container" aria-label="Main">
      <a href="#top" className="brand"><span>AD</span>{profile.name}</a>
      <div className="nav-links">
        {navItems.map((item) => (
          <a key={item.id} href={`#${item.id}`}>{item.label}</a>
        ))}
        <button className="theme-toggle" type="button" onClick={toggleTheme} aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}>
          <span aria-hidden="true">{theme === "dark" ? "☀" : "◐"}</span>
        </button>
      </div>
    </nav>
  );
}