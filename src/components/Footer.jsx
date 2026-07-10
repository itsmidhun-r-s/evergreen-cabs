import {
  FaFacebookF,
  FaTwitter,
  FaYoutube,
  FaWhatsapp,
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt,
} from "react-icons/fa";

import logo from "../assets/logo.png";

function Footer() {
  return (
    <>
      <style>{`
        .footer {
          background: linear-gradient(135deg, #022c22, #064e3b);
          color: white;
          padding: 60px 8% 20px;
          font-family: Arial, sans-serif;
        }

        .footer-grid {
          display: grid;
          grid-template-columns: 1.4fr 1fr 1.2fr;
          gap: 60px;
          max-width: 1200px;
          margin: auto;
        }

        .footer-brand {
          display: flex;
          align-items: center;
          gap: 14px;
          margin-bottom: 18px;
        }

        .footer-logo {
          width: 58px;
          height: 58px;
          background: white;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 8px;
          box-shadow: 0 0 20px rgba(22,163,74,.5);
        }

        .footer-logo img {
          width: 100%;
          height: 100%;
          object-fit: contain;
        }

        .footer h2 {
          font-size: 25px;
          margin: 0;
        }

        .footer h3 {
          font-size: 20px;
          margin: 0 0 28px;
          position: relative;
          display: inline-block;
          width: fit-content;
          text-align: left;
        }

        .footer h3::after {
          content: "";
          width: 50px;
          height: 3px;
          background: #22c55e;
          position: absolute;
          left: 0;
          bottom: -10px;
          border-radius: 10px;
        }

        .footer p {
          color: #d1fae5;
          line-height: 1.8;
          font-size: 15px;
        }

        .footer-social {
          display: flex;
          gap: 12px;
          margin-top: 22px;
        }

        .footer-social a {
          width: 40px;
          height: 40px;
          background: rgba(255,255,255,.12);
          color: white;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          text-decoration: none;
          transition: .3s;
        }

        .footer-social a:hover {
          background: #22c55e;
          transform: translateY(-5px);
        }

        .footer-links a {
          display: block;
          color: #d1fae5;
          text-decoration: none;
          margin-bottom: 13px;
          transition: .3s;
        }

        .footer-links a:hover {
          color: #22c55e;
          padding-left: 8px;
        }

        .footer-contact p {
          display: flex;
          align-items: flex-start;
          gap: 12px;
          margin-bottom: 12px;
        }

        .footer-contact svg {
          color: #22c55e;
          margin-top: 5px;
          flex-shrink: 0;
        }

        .footer-book {
          margin-top: 20px;
          display: inline-block;
          background: #22c55e;
          color: white;
          text-decoration: none;
          padding: 12px 22px;
          border-radius: 30px;
          font-weight: 700;
        }

        .footer-bottom {
          max-width: 1200px;
          margin: 45px auto 0;
          padding-top: 20px;
          border-top: 1px solid rgba(255,255,255,.15);
          text-align: center;
          color: #bbf7d0;
          font-size: 14px;
        }

        @media (max-width: 900px) {
          .footer {
            padding: 45px 25px 20px;
          }

          .footer-grid {
            grid-template-columns: 1fr;
            gap: 35px;
          }

          .footer-links,
          .footer-contact {
            text-align: left;
          }

          .footer h3 {
            display: inline-block;
            margin-left: 0;
          }

          .footer h3::after {
            left: 0;
            transform: none;
          }

          .footer-links a {
            margin-left: 0;
            padding-left: 0;
          }

          .footer-contact p {
            justify-content: flex-start;
            text-align: left;
          }
        }
      `}</style>

      <footer className="footer">
        <div className="footer-grid">
          <div>
            <div className="footer-brand">
              <div className="footer-logo">
                <img src={logo} alt="Ever Green Cabs Logo" />
              </div>

              <h2>Ever Green Cabs</h2>
            </div>

            <p>
              Professional taxi service for local trips, airport drops, tour
              packages and outstation travel. Safe, reliable and affordable cab
              service anytime.
            </p>

            <div className="footer-social">
              <a
                href="https://www.facebook.com/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
              >
                <FaFacebookF />
              </a>
              <a
                href="https://twitter.com/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Twitter"
              >
                <FaTwitter />
              </a>
              <a
                href="https://www.youtube.com/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="YouTube"
              >
                <FaYoutube />
              </a>
              <a
                href="https://wa.me/919442857056"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
              >
                <FaWhatsapp />
              </a>
            </div>
          </div>

          <div className="footer-links">
            <h3>Quick Links</h3>
            <a href="#home">Home</a>
            <a href="#about">About Us</a>
            <a href="#services">Services</a>
            <a href="#gallery">Gallery</a>
            <a href="#contact">Contact</a>
          </div>

          <div className="footer-contact">
            <h3>Contact Info</h3>

            <p><FaPhoneAlt /> <span>+91 94428 57056</span></p>
            <p><FaEnvelope /> <span>info@evergreencabs.co.in</span></p>
            <p><FaMapMarkerAlt /> <span>503/1, Main Road, Christu Nagar, Nagercoil</span></p>
 <a href="#contact" className="hero-btn green">
              Book on WhatsApp
            </a>
          </div>
        </div>
        <div className="footer-bottom">
  <p>© 2022 Ever Green Cabs. All Rights Reserved.</p>

  <div className="footer-bottom-links">
    <a href="/terms-conditions">Terms</a>
    <a href="/privacy-policy">Privacy</a>
    <a href="/security-policy">Security</a>
    <a href="/cookies-policy">Manage Cookies</a>
  </div>
</div>

      </footer>
    </>
  );
}

export default Footer;