import { useEffect, useState } from "react";
import "./header.css";
import { useIsMobile } from "../utilities/utility";

function Header() {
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
        scrolled ? "navbar-scrolled" : ""
      }`}
    >
      <div className="container-fluid">
        <div
          className={`collapse navbar-collapse header-center ${
            menuOpen ? "show" : ""
          }`} // CHANGED
          id="navbarNav"
        >
          {isMobile && (
                <div className="container pt-4 px-4">
            <div className="row justify-content-between">
              <div className="col-4">
                <img
                      className="header-logo" width="100px"
                      src="images/logo5.png"
                      alt="Logo"
                    />
              </div>
              <div className="col-4">
                <button
                  className="menu-close"
                  type="button"
                  onClick={() => setMenuOpen(false)}
                  aria-label="Close navigation"
                >
                  &times;
                </button>
              </div>
            </div>
          </div>
              )} 
          <div className="menu-wrap">
            <ul className="navbar-nav" onClick={() => setMenuOpen(false)}>
              <li className="nav-item header-item">
                <a className="nav-link mt-2" href="#">
                  SERVICES
                </a>
              </li>
              <li className="nav-item header-item">
                <a className="nav-link mt-2" href="#">
                  PROJECTS
                </a>
              </li>
              {!isMobile && (
                <li className="nav-item nav-logo">
                  <a className="m-0" href="#">
                    <img
                      className="header-logo w-100"
                      src={scrolled ? "images/logo.png" : "images/logo5.png"}
                      alt="Logo"
                    />
                  </a>
                </li>
              )}
              <li className="nav-item header-item">
                <a className="nav-link mt-2" href="#">
                  CONTACT
                </a>
              </li>
              <li className="nav-item header-item">
                <a className="nav-link mt-2" href="#">
                  ABOUT
                </a>
              </li>
            </ul>
          </div>
        </div>
        <button
          className={`navbar-toggler ms-auto menu-toggle ${menuOpen ? "is-open" : ""}`}
          type="button"
          onClick={() => setMenuOpen((open) => !open)} // CHANGED
          aria-controls="navbarNav"
          aria-expanded={menuOpen} // CHANGED
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>
      </div>
    </nav>
  );
}

export default Header;
