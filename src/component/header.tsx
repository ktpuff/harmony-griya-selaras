import { useEffect, useState } from "react";
import "./header.css";
import { useIsMobile } from "../utilities/utility";
import { ABOUT_PATH, COLORED_HGS_LOGO_PATH, CONTACT_PATH, PROJECTS_PATH, SERVICES_PATH, WHITE_HGS_LOGO_PATH } from "../utilities/constants";
import { Link, NavLink } from "react-router";

export default function Header({ scrolledDisabled = true }) {
  const isMobile = useIsMobile();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false); // NEW

  useEffect(() => {
    const handleScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const raw = max > 0 ? window.scrollY / max : 0;
      const progress = Math.min(raw * 8, 1);

      document.documentElement.style.setProperty(
        "--progress",
        progress.toString(),
      );

      setScrolled(progress >= 1);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    <nav
      className={`navbar-header navbar fixed-top navbar-expand-sm ${
        scrolled || scrolledDisabled ? "navbar-scrolled" : ""
      }`}
    >
      <div className="container-fluid">
        <div
          className={`collapse navbar-collapse header-center ${menuOpen ? "show" : ""}`}
          id="navbarNav"
        >
          {isMobile && (
            <div className="container pt-2">
              <div className="row justify-content-between">
                <div className="col-4">
                  <img
                    className="header-logo" 
                    width="60px"
                    src={WHITE_HGS_LOGO_PATH}
                    alt="header-logo"
                    onClick={() => setMenuOpen(false)}
                    aria-label="Close mobile navigation"
                  />
                </div>
              </div>
            </div>
          )}
          <div className="menu-wrap">
            <ul className="navbar-nav" onClick={() => setMenuOpen(false)}>
              <li className="nav-item header-item">
                <NavLink className="nav-link mt-2" to={SERVICES_PATH}>
                  SERVICES
                </NavLink>
              </li>
              <li className="nav-item header-item">
                <NavLink className="nav-link mt-2" to={PROJECTS_PATH}>
                  PROJECTS
                </NavLink>
              </li>
              {!isMobile && (
                <li className="nav-item nav-logo">
                  <Link className="m-0" to="/">
                    <img
                      className={`w-100 ${scrolledDisabled ? "header-logo" : "header-logo-responsive" }`}
                      src={
                        scrolled || scrolledDisabled ? COLORED_HGS_LOGO_PATH : WHITE_HGS_LOGO_PATH
                      }
                      alt="header-logo"
                    />
                  </Link>
                </li>
              )}
              <li className="nav-item header-item">
                <NavLink className="nav-link mt-2" to={CONTACT_PATH}>
                  CONTACT
                </NavLink>
              </li>
              <li className="nav-item header-item"> 
                <NavLink className="nav-link mt-2" to={ABOUT_PATH}>ABOUT</NavLink>
              </li>
            </ul>
          </div>
        </div>
        {isMobile && (
          <>
            <div className="col">
              <img
                className="header-logo" 
                width="60px"
                src={scrolled ? COLORED_HGS_LOGO_PATH : WHITE_HGS_LOGO_PATH}
                alt="header-logo"
                onClick={() => setMenuOpen(false)}
                aria-label="Toggle navigation"
              />
            </div>
            <div
              className={`burger ms-auto ${menuOpen ? "is-open" : ""} ${scrolled ? "navbar-scrolled" : ""}`}
              role="button"
              tabIndex={0}
              onClick={() => setMenuOpen((open) => !open)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  setMenuOpen((open) => !open);
                }
              }}
              aria-controls="navbarNav"
              aria-expanded={menuOpen}
              aria-label="Toggle navigation"
            >
              <span />
              <span />
              <span />
            </div>
          </>
        )}
      </div>
    </nav>
  );
} 
