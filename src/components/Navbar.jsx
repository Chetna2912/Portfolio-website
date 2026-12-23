import { useEffect, useState } from "react";
import { Menu, Moon, Sun, X } from "lucide-react";

const links = [
  { href: "#about", label: "about" },
  { href: "#skills", label: "skills" },
  { href: "#projects", label: "projects" },
  { href: "#experience", label: "experience" },
  { href: "#education", label: "education" },
  { href: "#credentials", label: "credentials" },
  // { href: "#writing", label: "writing" },
  { href: "#contact", label: "contact" },
];

export default function Navbar({ theme, onThemeToggle }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const closeOnEscape = (event) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, []);

  return (
    <header className={`navbar ${scrolled ? "navbar--scrolled" : ""}`}>
      <div className="container navbar__inner">
        <a href="#top" className="navbar__brand mono">
          <span className="navbar__bracket">&lt;</span>
          Chetna<span className="navbar__dot">.</span>Nagar
          <span className="navbar__bracket">/&gt;</span>
        </a>

        <nav className="navbar__links" aria-label="Main navigation">
          {links.map((l, i) => (
            <a key={l.href} href={l.href} className="navbar__link">
              <span className="navbar__index mono">{String(i + 1).padStart(2, "0")}</span>
              {l.label}
            </a>
          ))}
        </nav>

        <a href="#contact" className="navbar__cta">
          Let's talk
        </a>

        <button
          type="button"
          className="navbar__theme-toggle"
          onClick={onThemeToggle}
          aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
          title={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
        >
          {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
        </button>

        <button
          type="button"
          className="navbar__toggle"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="navbar-mobile"
          onClick={() => setOpen((o) => !o)}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {open && (
        <nav className="navbar__mobile" id="navbar-mobile" aria-label="Mobile navigation">
          {links.map((l) => (
            <a key={l.href} href={l.href} onClick={() => setOpen(false)} className="navbar__mobile-link">
              {l.label}
            </a>
          ))}
          <a href="#contact" onClick={() => setOpen(false)} className="navbar__mobile-cta">
            Let's talk
          </a>
        </nav>
      )}

      <style>{`
        .navbar {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          z-index: 100;
          background: transparent;
          border-bottom: 1px solid transparent;
          transition: background 0.25s ease, border-color 0.25s ease;
        }
        .navbar--scrolled {
          background: var(--nav-bg);
          backdrop-filter: blur(10px);
          border-bottom: 1px solid var(--line);
        }
        .navbar__inner {
          display: flex;
          align-items: center;
          justify-content: space-between;
          height: 68px;
        }
        .navbar__brand {
          font-size: 15px;
          font-weight: 600;
          letter-spacing: -0.01em;
          color: var(--text);
          display: flex;
          align-items: center;
          gap: 2px;
        }
        .navbar__bracket { color: var(--text-faint); }
        .navbar__dot { color: var(--amber); }
        .navbar__links {
          display: flex;
          gap: clamp(14px, 1.8vw, 22px);
        }
        .navbar__link {
          font-size: 14px;
          color: var(--text-dim);
          display: flex;
          align-items: center;
          gap: 6px;
          transition: color 0.15s ease;
        }
        .navbar__link:hover { color: var(--text); }
        .navbar__index {
          font-size: 11px;
          color: var(--teal);
          opacity: 0.7;
        }
        .navbar__cta {
          font-size: 13px;
          font-family: var(--font-body);
          border: 1px solid var(--line);
          padding: 8px 16px;
          border-radius: 6px;
          transition: border-color 0.15s ease, color 0.15s ease;
        }
        .navbar__cta:hover {
          border-color: var(--amber);
          color: var(--amber);
        }
        .navbar__toggle {
          display: none;
          background: none;
          border: none;
          color: var(--text);
        }
        .navbar__theme-toggle {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          width: 36px;
          height: 36px;
          border: 1px solid var(--line);
          border-radius: 7px;
          background: transparent;
          color: var(--text-dim);
          transition: color 0.15s ease, border-color 0.15s ease, background-color 0.25s ease;
        }
        .navbar__theme-toggle:hover {
          color: var(--amber);
          border-color: var(--amber);
        }
        .navbar__mobile {
          display: none;
        }
        @media (max-width: 860px) {
          .navbar__links, .navbar__cta { display: none; }
          .navbar__toggle { display: block; }
          .navbar--scrolled, .navbar { background: var(--nav-bg); border-bottom: 1px solid var(--line); }
          .navbar__mobile {
            display: flex;
            flex-direction: column;
            padding: 12px 24px 24px;
            gap: 4px;
            background: var(--nav-bg);
            border-bottom: 1px solid var(--line);
          }
          .navbar__mobile-link {
            padding: 12px 0;
            border-bottom: 1px solid var(--line-soft);
            color: var(--text-dim);
            font-size: 15px;
          }
          .navbar__mobile-cta {
            margin-top: 14px;
            text-align: center;
            padding: 12px;
            border: 1px solid var(--amber);
            color: var(--amber);
            border-radius: 6px;
            font-family: var(--font-body);
            font-size: 14px;
          }
        }
      `}</style>
    </header>
  );
}
