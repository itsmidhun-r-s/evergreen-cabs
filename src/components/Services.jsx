import airport from "../assets/airport pickup and drop.png";
import taxi from "../assets/taxi service.png";
import tour from "../assets/tourpackage.png";
import outstation from "../assets/outstation.png";
import marriage from "../assets/marriagecar.png";
import driver from "../assets/professionaldriver.png";

export default function Services() {
  const services = [
    {
      title: "Airport Pickup & Drop",
      image: airport,
      description: "Comfortable airport transfer with timely pickup and drop service.",
    },
    {
      title: "24/7 Taxi Service",
      image: taxi,
      description: "Book your cab anytime for local and emergency travel needs.",
    },
    {
      title: "Tour Packages",
      image: tour,
      description: "Kanyakumari sightseeing and all India tour packages.",
    },
    {
      title: "Outstation Trips",
      image: outstation,
      description: "Affordable long-distance taxi packages for families and groups.",
    },
    {
      title: "Marriage Cars",
      image: marriage,
      description: "Decorated wedding cars for marriages and special occasions.",
    },
    {
      title: "Professional Drivers",
      image: driver,
      description: "Experienced, courteous and well-trained professional drivers.",
    },
  ];

  return (
    <>
      <style>{`
        .services-section {
          width: 100%;
          padding: 80px 7%;
          background: linear-gradient(135deg, #064e3b, #047857);
          font-family: Arial, sans-serif;
        }

        .services-title {
          text-align: center;
          margin-bottom: 45px;
        }

        .services-title span {
          color: #d1fae5;
          font-size: 13px;
          font-weight: 800;
          text-transform: uppercase;
          letter-spacing: 1px;
        }

        .services-title h2 {
          color: #ffffff;
          font-size: 36px;
          margin: 10px 0 0;
        }

        .service-grid {
          max-width: 1180px;
          margin: auto;
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 28px;
        }

        .service-card {
          background: #ffffff;
          border-radius: 22px;
          overflow: hidden;
          box-shadow: 0 15px 35px rgba(0,0,0,0.22);
          transition: 0.3s ease;
        }

        .service-card:hover {
          transform: translateY(-8px);
        }

        .service-img-box {
          width: 100%;
          height: 250px;
          overflow: hidden;
          background: #f8fafc;
        }

        .service-img-box img {
          width: 100%;
          height: 100%;
          display: block;
          object-fit: cover;
          object-position: center;
        }

        .service-content {
          padding: 22px;
        }

        .service-content h3 {
          margin: 0 0 10px;
          font-size: 22px;
          color: #064e3b;
          font-weight: 900;
        }

        .service-content p {
          margin: 0;
          color: #334155;
          font-size: 15px;
          line-height: 1.7;
        }

        @media (max-width: 992px) {
          .service-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (max-width: 600px) {
          .services-section {
            padding: 60px 20px;
          }

          .services-title h2 {
            font-size: 26px;
          }

          .service-grid {
            grid-template-columns: 1fr;
            gap: 26px;
          }

          .service-card {
            border-radius: 22px;
          }

          .service-img-box {
            height: 220px;
          }

          .service-content {
            padding: 20px;
          }

          .service-content h3 {
            font-size: 21px;
          }

          .service-content p {
            font-size: 14px;
          }
        }

        @media (max-width: 380px) {
          .service-img-box {
            height: 200px;
          }
        }
      `}</style>

      <section className="services-section" id="services">
        <div className="services-title">
          <span>Our Services</span>
          <h2>One Name for All Your Cab Needs</h2>
        </div>

        <div className="service-grid">
          {services.map((service, index) => (
            <div className="service-card" key={index}>
              <div className="service-img-box">
                <img src={service.image} alt={service.title} />
              </div>

              <div className="service-content">
                <h3>{service.title}</h3>
                <p>{service.description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}