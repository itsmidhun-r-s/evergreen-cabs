import { FaCheckCircle } from "react-icons/fa";
import aboutCar from "../assets/about.png";
import aboutWhy from "../assets/about1 (1).png";

function About() {
  return (
    <>
      <style>{`
        .about-section {
          padding: 70px 8%;
          background: #f8fafc;
          font-family: Arial, sans-serif;
        }

        .section-title {
          text-align: center;
          margin-bottom: 35px;
        }

        .section-title span {
          color: #078b22;
          font-size: 12px;
          font-weight: 800;
          text-transform: uppercase;
          letter-spacing: 1px;
        }

        .section-title h2 {
          font-size: 30px;
          color: #064e3b;
          margin: 8px 0;
        }

        .section-title p {
          color: #64748b;
          font-size: 15px;
        }

        .about-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 40px;
          align-items: center;
          max-width: 1100px;
          margin: auto;
        }

        .about-image-card {
          position: relative;
          border-radius: 18px;
          overflow: hidden;
        }

        .about-image-card img {
          width: 100%;
          height: 330px;
          object-fit: cover;
          display: block;
        }

        .experience-box {
          position: absolute;
          right: 20px;
          bottom: 20px;
          background: linear-gradient(135deg, #16a34a, #047857);
          color: white;
          padding: 18px 22px;
          border-radius: 14px;
          box-shadow: 0 10px 25px rgba(0,0,0,0.25);
        }

        .experience-box strong {
          display: block;
          font-size: 30px;
        }

        .experience-box span {
          font-size: 13px;
          font-weight: 700;
        }

        .about-content h3 {
          font-size: 28px;
          color: #064e3b;
          margin-bottom: 15px;
        }

        .about-content p {
          color: #475569;
          line-height: 1.7;
          margin-bottom: 18px;
        }

        .check-list p {
          color: #111827;
          font-weight: 600;
          display: flex;
          align-items: center;
          gap: 10px;
          margin-bottom: 12px;
        }

        .check-list svg {
          color: #16a34a;
        }

        .stats {
          max-width: 900px;
          margin: 45px auto 0;
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 22px;
        }

        .stats div {
          background: white;
          text-align: center;
          padding: 24px;
          border-radius: 15px;
          box-shadow: 0 5px 22px rgba(0,0,0,0.08);
        }

        .stats h3 {
          color: #16a34a;
          font-size: 30px;
          margin: 0;
        }

        .stats p {
          margin: 6px 0 0;
          color: #475569;
          font-weight: 600;
        }

        .about-why-image {
          width: 100%;
          padding: 50px 0;
          background: #fff;
          display: flex;
          justify-content: center;
          align-items: center;
        }

        .about-why-image img {
          width: 100%;
          max-width: 1400px;
          object-fit: cover;
          display: block;
        }

        @media (max-width: 900px) {
          .about-grid {
            grid-template-columns: 1fr;
          }

          .stats {
            grid-template-columns: 1fr;
          }

          .section-title h2 {
            font-size: 24px;
          }

          .about-content h3 {
            font-size: 23px;
          }

          .about-why-image {
            padding: 30px 10px;
          }
        }
      `}</style>

      <section className="about-section" id="about">
        <div className="section-title">
          <span>About Us</span>
          <h2>Welcome to Ever Green Cabs</h2>
          <p>
            Reliable cab service for families, tourists and business travellers.
          </p>
        </div>

        <div className="about-grid">
          <div className="about-image-card">
           <img
              src={aboutCar}
               alt="Ever Green Cabs"
           />

            <div className="experience-box">
              <strong>15+</strong>
              <span>Years Experience</span>
            </div>
          </div>

          <div className="about-content">
            <h3>Your trusted travel partner in Nagercoil and Kanyakumari</h3>

            <p>
              Ever Green Cabs offers comfortable, affordable and on-time taxi
              services for airport pickup, railway station drop, tour packages,
              long distance trips and special family functions.
            </p>

            <div className="check-list">
              <p>
                <FaCheckCircle /> Sanitized and well-maintained vehicles
              </p>
              <p>
                <FaCheckCircle /> Friendly and experienced drivers
              </p>
              <p>
                <FaCheckCircle /> Transparent pricing with no hidden charges
              </p>
              <p>
                <FaCheckCircle /> Easy booking support by phone and online
              </p>
            </div>
          </div>
        </div>

        <div className="stats">
          <div>
            <h3>12+</h3>
            <p>Cars Available</p>
          </div>

          <div>
            <h3>350+</h3>
            <p>Happy Customers</p>
          </div>

          <div>
            <h3>24/7</h3>
            <p>Booking Support</p>
          </div>
        </div>
      </section>

      <section className="about-why-image">
        <img src={aboutWhy} alt="Why Ever Green Cabs" />
      </section>
    </>
  );
}

export default About;