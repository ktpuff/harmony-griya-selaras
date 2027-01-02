import { NavLink } from "react-router";
import {
  ABOUT_PATH,
  ADDRESS,
  EMAIL,
  INSTAGRAM_LINK,
  NO_HANDPHONE,
  PROJECTS_PATH,
  SERVICES_PATH,
  WHATSAPP_LINK,
  WHITE_HGS_LOGO_PATH,
} from "../utilities/constants";
import { useIsMobile } from "../utilities/utility";
import "./footer.css";
export default function Footer() {
  const isMobile = useIsMobile();
  return (
    <div className="container-fluid px-0 bg-green">
      <div className="row g-0 py-5">
        <div
          className={`col-12 col-md-3 px-5 d-flex align-items-center ${
            isMobile ? "justify-content-start" : "justify-content-center"
          }`}
        >
          <img
            className="footer-logo"
            src={WHITE_HGS_LOGO_PATH}
            alt="footer-logo"
          />
        </div>
        <div className="col-12 col-md-3 py-4 px-5 d-flex align-items-center">
          <ul className="list-unstyled text-right w-100 mb-0">
            <li className="nav-item py-3">
              <NavLink className="footer-link active"to={SERVICES_PATH}>
                SERVICES
              </NavLink>
            </li>
            <li className="nav-item py-3">
              <NavLink className="footer-link" to={PROJECTS_PATH}>
                PROJECTS
              </NavLink>
            </li>
            <li className="nav-item py-3">
              <NavLink className="footer-link" to={ABOUT_PATH}>
                ABOUT
              </NavLink>
            </li>
          </ul>
        </div>
        <div className="col-12 col-md-3 px-5 px-md-0 pb-4 pb-md-0 pt-md-3">
          <div className="d-flex d-md-block justify-content-between align-items-center gap-3">
            <div className="footer-info-wrap text-break">
              <h1 className="footer-heading">Contacts</h1>
              <p className="text-desc text-light">{EMAIL}</p>
              <p className="text-desc text-light">{NO_HANDPHONE}</p>
            </div>

            <div className="footer-icon d-flex flex-column flex-md-row gap-3 gap-md-4 pt-md-3">
              <a
                className="footer-link"
                href={INSTAGRAM_LINK}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
              >
                <i className="bi bi-instagram fs-3" />
              </a>
              <a
                className="footer-link"
                href={WHATSAPP_LINK}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
              >
                <i className="bi bi-whatsapp fs-3" />
              </a>
            </div>
          </div>
        </div>
        <div className={`col-12 col-md-3 ${isMobile ? "px-5" : "pt-3"}`}>
          <div className="footer-info-wrap">
            <h1 className="footer-heading">Location</h1>
            <p className="text-desc text-light">{ADDRESS}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
