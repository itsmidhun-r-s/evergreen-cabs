import { useState } from "react";
import {
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt,
  FaWhatsapp,
} from "react-icons/fa";

function Contact() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    from: "",
    to: "",
    date: "",
    message: "",
  });

  const [sent, setSent] = useState(false);

  const F = (k, v) => setForm((f) => ({ ...f, [k]: v }));

  const handleSubmit = () => {
    if (!form.name || !form.phone) {
      alert("Please enter your name and phone number.");
      return;
    }

    const text =
      `Hi Ever Green Cabs! I want to book a cab.%0A` +
      `*Name:* ${form.name}%0A` +
      `*Phone:* ${form.phone}%0A` +
      `*From:* ${form.from || "—"}%0A` +
      `*To:* ${form.to || "—"}%0A` +
      `*Date:* ${form.date || "—"}%0A` +
      `*Message:* ${form.message || "—"}`;

    window.open(`https://wa.me/919442857056?text=${text}`, "_blank");

    setSent(true);
    setTimeout(() => setSent(false), 4000);
  };

  const inputStyle = {
    width: "100%",
    padding: "13px 16px",
    border: "1.5px solid #e2e8f0",
    borderRadius: "10px",
    fontSize: "14px",
    outline: "none",
    background: "#fff",
    color: "#0f172a",
    boxSizing: "border-box",
    fontFamily: "inherit",
  };

  const labelStyle = {
    fontSize: "11px",
    fontWeight: "700",
    color: "#64748b",
    textTransform: "uppercase",
    letterSpacing: "0.8px",
    display: "block",
    marginBottom: "5px",
  };

  return (
    <>
      <style>{`
        .contact-section {
          padding: 70px 7%;
          background: #f8fafc;
          font-family: Arial, sans-serif;
        }

        .section-title {
          text-align: center;
          margin-bottom: 35px;
        }

        .section-title span {
          color: #16a34a;
          font-weight: 700;
          text-transform: uppercase;
        }

        .section-title h2 {
          font-size: 34px;
          color: #064e3b;
          margin-top: 8px;
        }

        .contact-box {
          display: grid;
          grid-template-columns: 0.9fr 1.1fr;
          max-width: 1160px;
          margin: auto;
          border-radius: 28px;
          overflow: hidden;
          background: white;
          box-shadow: 0 18px 45px rgba(0,0,0,0.12);
        }

        .contact-info {
          background: linear-gradient(135deg, #047857, #16a34a);
          color: white;
          padding: 45px;
        }

        .contact-info h3 {
          font-size: 28px;
          margin-bottom: 12px;
        }

        .contact-info p {
          line-height: 1.7;
          margin-bottom: 35px;
        }

        .contact-info div {
          display: flex;
          gap: 15px;
          align-items: center;
          margin-bottom: 22px;
          font-weight: 700;
        }

        .booking-form-box {
          background: #fff;
          border-radius: 20px;
          padding: 28px 28px 24px;
          box-shadow: 0 4px 24px rgba(0,0,0,0.08);
        }

        .form-row {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 14px;
          margin-bottom: 14px;
        }

        .map-section {
          position: relative;
          width: 100%;
          height: 330px;
          margin-top: 0;
        }

        .map-section iframe {
          width: 100%;
          height: 100%;
          border: none;
          display: block;
        }

        .map-open-card {
          position: absolute;
          top: 12px;
          left: 12px;
          width: 300px;
          background: white;
          padding: 12px 45px 12px 14px;
          border-radius: 4px;
          text-decoration: none;
          color: #111;
          box-shadow: 0 2px 8px rgba(0,0,0,0.25);
          font-family: Arial, sans-serif;
        }

        .map-open-card h4 {
          font-size: 15px;
          margin: 0 0 6px;
          font-weight: 600;
        }

        .map-open-card p {
          font-size: 13px;
          margin: 0 0 8px;
          color: #555;
        }

        .map-open-card span {
          font-size: 13px;
          color: #333;
        }

        .map-open-card button {
          position: absolute;
          right: 12px;
          top: 18px;
          border: none;
          background: #f1f3f4;
          color: #1a73e8;
          width: 32px;
          height: 32px;
          border-radius: 50%;
          font-size: 17px;
          cursor: pointer;
        }

        @media (max-width: 768px) {
          .contact-section {
            padding: 45px 20px;
          }

          .contact-box {
            grid-template-columns: 1fr;
          }

          .contact-info {
            padding: 30px 22px;
          }

          .form-row {
            grid-template-columns: 1fr;
          }

          .section-title h2 {
            font-size: 26px;
          }

          .map-section {
            height: 280px;
          }

          .map-open-card {
            width: 260px;
            left: 8px;
            top: 8px;
          }
        }
      `}</style>

      <section className="section contact-section" id="contact">
        <div className="section-title">
          <span>Contact Us</span>
          <h2>Book Your Ride Today</h2>
        </div>

        <div className="contact-box">
          <div className="contact-info">
            <h3>Get Best Cab Price</h3>
            <p>Share your travel details. Our team will contact you quickly.</p>

            <div>
              <FaPhoneAlt />
              <span>+91 94428 57056</span>
            </div>

            <div>
              <FaEnvelope />
              <span>info@evergreencabs.co.in</span>
            </div>

            <div>
              <FaMapMarkerAlt />
              <span>503/1, Main Road, Christu Nagar, Nagercoil</span>
            </div>
          </div>

          <div className="booking-form-box">
            <h3
              style={{
                fontSize: "18px",
                fontWeight: "800",
                color: "#064e3b",
                marginBottom: "22px",
              }}
            >
              Quick Booking Form
            </h3>

            <div className="form-row">
              <div>
                <label style={labelStyle}>Your Name *</label>
                <input
                  style={inputStyle}
                  placeholder="e.g. Priya S."
                  value={form.name}
                  onChange={(e) => F("name", e.target.value)}
                />
              </div>

              <div>
                <label style={labelStyle}>Phone *</label>
               <input
                style={inputStyle}
                placeholder="Enter 10 digit phone number"
                value={form.phone}
                inputMode="numeric"
                maxLength={10}
                 onChange={(e) => {
                const onlyNumbers = e.target.value.replace(/\D/g, "").slice(0, 10);
                F("phone", onlyNumbers);
  }}
/>
              </div>
            </div>

            <div className="form-row">
              <div>
                <label style={labelStyle}>From</label>
                <input
                  style={inputStyle}
                  placeholder="Nagercoil"
                  value={form.from}
                  onChange={(e) => F("from", e.target.value)}
                />
              </div>

              <div>
                <label style={labelStyle}>To</label>
                <input
                  style={inputStyle}
                  placeholder="Trivandrum Airport"
                  value={form.to}
                  onChange={(e) => F("to", e.target.value)}
                />
              </div>
            </div>

            <div style={{ marginBottom: "14px" }}>
              <label style={labelStyle}>Travel Date</label>
              <input
                type="date"
                style={inputStyle}
                min={new Date().toISOString().split("T")[0]}
                value={form.date}
                onChange={(e) => F("date", e.target.value)}
              />
            </div>

            <div style={{ marginBottom: "20px" }}>
              <label style={labelStyle}>Message</label>
              <textarea
                style={{
                  ...inputStyle,
                  minHeight: "90px",
                  resize: "vertical",
                  lineHeight: 1.5,
                }}
                placeholder="Any special requirements..."
                value={form.message}
                onChange={(e) => F("message", e.target.value)}
              />
            </div>

            <button
              onClick={handleSubmit}
              style={{
                width: "100%",
                padding: "14px",
                background: sent
                  ? "#16a34a"
                  : "linear-gradient(135deg, #16a34a, #047857)",
                color: "#fff",
                border: "none",
                borderRadius: "12px",
                fontSize: "15px",
                fontWeight: "700",
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: "8px",
                boxShadow: "0 8px 20px rgba(22,163,74,0.3)",
              }}
            >
              {sent ? (
                "✅ Sent! Check WhatsApp"
              ) : (
                <>
                  <FaWhatsapp size={16} /> Send Booking Request
                </>
              )}
            </button>
          </div>
        </div>
      </section>

      <section className="map-section">
        <iframe
          title="Ever Green Cabs"
          src="https://www.google.com/maps?q=Ever+Green+Cabs+Call+taxi+in+Nagercoil&output=embed"
          loading="lazy"
        ></iframe>

        <a
          className="map-open-card"
          href="https://www.google.com/maps/search/?api=1&query=Ever+Green+Cabs+Call+taxi+in+Nagercoil"
          target="_blank"
          rel="noreferrer"
        >
          <h4>Ever Green Cabs | Call taxi...</h4>
          <p>Main Road, 503/1, Christu Nagar...</p>
          <span>⭐ 5.0 (1433)</span>
          <button type="button">↗</button>
        </a>
      </section>
    </>
  );
}

export default Contact;