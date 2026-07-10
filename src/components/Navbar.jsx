import { useState } from "react";
import {
  FaBars,
  FaTimes,
  FaPhoneAlt,
  FaEnvelope,
  FaFacebookF,
  FaTwitter,
  FaYoutube,
  FaWhatsapp,
} from "react-icons/fa";
import logo from "../assets/logo.png";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const links = [
    ["Home", "#home"],
    ["About Us", "#about"],
    ["Services", "#services"],
    ["Gallery", "#gallery"],
    ["Contact", "#contact"],
  ];

  return (
    <>
      <style>{`
        * {
          box-sizing: border-box;
        }

        .topbar {
          width: 100%;
          background: #064e3b;
          color: white;
          font-family: Arial, sans-serif;
          font-size: 14px;
          position: relative;
          z-index: 1000;
        }

        .topbar-content {
          max-width: 1200px;
          margin: auto;
          padding: 9px 20px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 15px;
        }

        .topbar-left {
          display: flex;
          gap: 20px;
          flex-wrap: wrap;
        }

        .topbar a {
          color: white;
          text-decoration: none;
          display: flex;
          align-items: center;
          gap: 7px;
        }

        /* ===================== SOCIAL ICONS (shared look) ===================== */
        .social-icons,
        .mobile-social {
          display: flex;
          gap: 14px;
        }

        .mobile-social {
          margin-top: 14px;
        }

        .social-icons a,
        .social-icons a:visited,
        .mobile-social a,
        .mobile-social a:visited {
          width: 34px !important;
          height: 34px !important;
          min-width: 34px;
          min-height: 34px;
          display: flex !important;
          align-items: center;
          justify-content: center;
          background: rgba(4, 78, 59, 0.08) !important;
          color: #047857 !important;
          border-radius: 50% !important;
          text-decoration: none;
          box-shadow: none !important;
          border: none !important;
          padding: 0 !important;
          box-sizing: border-box;
          transition: 0.3s;
        }

        .social-icons a,
        .social-icons a:visited {
          background: rgba(255, 255, 255, 0.15) !important;
          color: white !important;
        }

        .social-icons a svg,
        .mobile-social a svg {
          width: 14px !important;
          height: 14px !important;
          font-size: 14px !important;
        }

        .social-icons a:hover {
          background: rgba(255, 255, 255, 0.3) !important;
          transform: translateY(-2px);
        }

        .mobile-social a:hover {
          background: #047857 !important;
          color: white !important;
          transform: translateY(-2px);
        }

        .navbar {
          width: min(1180px, calc(100% - 32px));
          height: 76px;
          margin: 12px auto 0;
          padding: 0 24px;
          background: rgba(255, 255, 255, 0.96);
          border-radius: 0 0 22px 22px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 20px;
          box-shadow: 0 12px 35px rgba(0,0,0,0.15);
          position: sticky;
          top: 0;
          z-index: 999;
          font-family: Arial, sans-serif;
        }

        .brand {
          display: flex;
          align-items: center;
          gap: 12px;
          text-decoration: none;
          min-width: 230px;
        }

        .brand img {
          width: 78px;
          height: 50px;
          object-fit: contain;
        }

        .brand h2 {
          color: #008236;
          font-size: 22px;
          margin: 0;
          font-weight: 900;
          line-height: 1.1;
        }

        .brand span {
          color: #64748b;
          font-size: 12px;
          font-weight: 700;
        }

        .nav-links {
          list-style: none;
          display: flex;
          align-items: center;
          gap: 32px;
          margin: 0;
          padding: 0;
        }

        .nav-links a {
          color: #0f172a;
          text-decoration: none;
          font-weight: 800;
          font-size: 15px;
          position: relative;
          padding: 8px 0;
        }

        .nav-links a::after {
          content: "";
          position: absolute;
          left: 0;
          bottom: 0;
          width: 0;
          height: 3px;
          background: #16a34a;
          border-radius: 10px;
          transition: 0.3s;
        }

        .nav-links a:hover {
          color: #047857;
        }

        .nav-links a:hover::after {
          width: 100%;
        }

        .book-btn {
          background: linear-gradient(135deg, #16a34a, #047857);
          color: white;
          text-decoration: none;
          padding: 15px 32px;
          border-radius: 999px;
          font-weight: 900;
          box-shadow: 0 10px 24px rgba(22,163,74,0.35);
          transition: 0.3s;
          white-space: nowrap;
        }

        .book-btn:hover {
          transform: translateY(-3px);
          box-shadow: 0 16px 35px rgba(22,163,74,0.48);
        }

        .menu-icon {
          display: none;
          width: 46px;
          height: 46px;
          border: none;
          border-radius: 14px;
          background: #ecfdf5;
          color: #047857;
          font-size: 22px;
          cursor: pointer;
        }

        .mobile-overlay {
          position: fixed;
          inset: 0;
          background: rgba(0, 0, 0, 0.45);
          z-index: 2000;
        }

        .mobile-menu {
          position: fixed;
          top: 0;
          right: 0;
          width: min(82%, 330px);
          height: 100vh;
          background: white;
          z-index: 2001;
          padding: 22px;
          box-shadow: -12px 0 35px rgba(0,0,0,0.25);
          animation: slideMenu 0.3s ease;
          overflow-y: auto;
        }

        @keyframes slideMenu {
          from {
            transform: translateX(100%);
          }
          to {
            transform: translateX(0);
          }
        }

        .mobile-menu-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 25px;
        }

        .mobile-logo {
          width: 72px;
          height: 48px;
          object-fit: contain;
        }

        .close-btn {
          width: 44px;
          height: 44px;
          border: none;
          border-radius: 12px;
          background: #ecfdf5;
          color: #047857;
          font-size: 22px;
          cursor: pointer;
        }

        .mobile-menu a {
          display: block;
          text-decoration: none;
          color: #0f172a;
          font-size: 15px;
          font-weight: 850;
          padding: 16px 4px;
          border-bottom: 1px solid #e5e7eb;
        }

        .mobile-menu a:hover {
          color: #047857;
          padding-left: 10px;
        }

        .mobile-book {
          margin-top: 18px;
          background: linear-gradient(135deg, #16a34a, #047857);
          color: white !important;
          text-align: center;
          border-radius: 14px;
          border-bottom: none !important;
          padding: 15px !important;
          box-shadow: 0 10px 24px rgba(22,163,74,0.3);
        }

        .mobile-contact a {
          border-bottom: 1px solid #e5e7eb;
        }

        @media (max-width: 900px) {
          .topbar {
            display: none;
          }

          .navbar {
            width: calc(100% - 22px);
            height: 68px;
            margin-top: 8px;
            padding: 0 14px;
            border-radius: 0 0 18px 18px;
          }

          .brand {
            min-width: auto;
            gap: 8px;
          }

          .brand img {
            width: 60px;
            height: 42px;
          }

          .brand h2 {
            font-size: 18px;
          }

          .brand span {
            font-size: 11px;
          }

          .nav-links,
          .book-btn {
            display: none;
          }

          .menu-icon {
            display: flex;
            align-items: center;
            justify-content: center;
          }
        }

        @media (max-width: 420px) {
          .navbar {
            width: calc(100% - 16px);
          }

          .brand h2 {
            font-size: 16px;
          }

          .brand span {
            font-size: 10px;
          }

          .brand img {
            width: 54px;
          }

          .mobile-menu {
            width: 78%;
            padding: 18px;
          }
        }
      `}</style>

      <div className="topbar">
        <div className="topbar-content">
          <div className="topbar-left">
            <a href="tel:+919442857056">
              <FaPhoneAlt /> +91 94428 57056
            </a>
            <a href="mailto:info@evergreencabs.co.in">
              <FaEnvelope /> info@evergreencabs.co.in
            </a>
          </div>

          <div className="social-icons">
            <a href="https://www.facebook.com/" target="_blank" rel="noopener noreferrer" aria-label="Facebook">
              <FaFacebookF />
            </a>
            <a href="https://twitter.com/" target="_blank" rel="noopener noreferrer" aria-label="Twitter">
              <FaTwitter />
            </a>
            <a href="https://www.youtube.com/" target="_blank" rel="noopener noreferrer" aria-label="YouTube">
              <FaYoutube />
            </a>
            <a href="https://wa.me/919442857056" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp">
              <FaWhatsapp />
            </a>
          </div>
        </div>
      </div>

      <nav className="navbar">
        <a href="#home" className="brand">
          <img src={logo} alt="Ever Green Cabs" />
          <div>
            <h2>Ever Green Cabs</h2>
            <span>Safe • Clean • On Time</span>
          </div>
        </a>

        <ul className="nav-links">
          {links.map(([label, href]) => (
            <li key={label}>
              <a href={href}>{label}</a>
            </li>
          ))}
        </ul>

        <a href="#contact" className="book-btn">
          Book Now
        </a>

        <button className="menu-icon" onClick={() => setMenuOpen(true)}>
          <FaBars />
        </button>
      </nav>

      {menuOpen && (
        <>
          <div
            className="mobile-overlay"
            onClick={() => setMenuOpen(false)}
          ></div>

          <div className="mobile-menu">
            <div className="mobile-menu-header">
              <img src={logo} alt="Ever Green Cabs" className="mobile-logo" />

              <button
                className="close-btn"
                onClick={() => setMenuOpen(false)}
              >
                <FaTimes />
              </button>
            </div>

            <div className="mobile-company">
              <h3>Ever Green Cabs</h3>
              <p>Safe • Clean • On Time</p>
            </div>

            <div className="mobile-links">
              {links.map(([label, href]) => (
                <a
                  key={label}
                  href={href}
                  onClick={() => setMenuOpen(false)}
                >
                  {label}
                </a>
              ))}
            </div>

            <a
              href="#contact"
              className="mobile-book"
              onClick={() => setMenuOpen(false)}
            >
              Book Now
            </a>

            <div className="mobile-contact">
              <a href="tel:+919442857056">
                <FaPhoneAlt />
                +91 94428 57056
              </a>

              <a href="mailto:info@evergreencabs.co.in">
                <FaEnvelope />
                info@evergreencabs.co.in
              </a>

              <div className="mobile-social">
                <a href="https://www.facebook.com/" target="_blank" rel="noopener noreferrer" aria-label="Facebook">
                  <FaFacebookF />
                </a>
                <a href="https://twitter.com/" target="_blank" rel="noopener noreferrer" aria-label="Twitter">
                  <FaTwitter />
                </a>
                <a href="https://www.youtube.com/" target="_blank" rel="noopener noreferrer" aria-label="YouTube">
                  <FaYoutube />
                </a>
                <a href="https://wa.me/919442857056" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp">
                  <FaWhatsapp />
                </a>
              </div>
            </div>
          </div>
        </>
      )}
    </>
  );
}

export default Navbar;