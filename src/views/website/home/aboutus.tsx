import React from "react";
import { useTheme } from "@mui/material/styles";

type Props = { imageSrc?: string };

const UdetiClinicHero: React.FC<Props> = ({
  imageSrc = "/image/hero-clinic-mobile-tablet-CvcvWPz9.jpg",
}) => {
  const theme = useTheme();

  return (
    <section
      id="about-us" // ✅ nav link "About Us" ke liye scroll target
      style={{
        width: "100%",
        minHeight: "100vh",
        backgroundColor: "#0a5345", // 🔥 schema se (dark bg)
        display: "flex",
        justifyContent: "center",
        padding: "48px 0",
        boxSizing: "border-box",
      }}
    >
      {/* Inner container (centered and max width) */}
      <div className="hero-container">
        {/* Left: Text block */}
        <div className="hero-text">
          <h1
            style={{
              margin: "0 0 24px 0",
              color: theme.palette?.common?.white, // 🔥 heading -> #ffffff (schema se)
              fontSize: 36,
              lineHeight: 1.1,
              fontFamily: "Poppins, system-ui, sans-serif",
              fontWeight: 600,
            }}
          >
            Transform Your Clinic with Udeti
          </h1>

          <p
            style={{
              margin: "0 0 24px 0",
              color: theme.palette?.udetiLight?.main, // 🔥 paragraph -> #d1fae5 (schema se)
              fontSize: 18,
              lineHeight: 1.6,
              fontFamily: "Inter, system-ui, sans-serif",
            }}
          >
            Udeti is a comprehensive clinic management solution designed to
            digitize standalone and small-scale clinics with ease. It seamlessly
            integrates with the Udeti developed clinic website, ensuring improved
            patient visibility and engagement. With low or no infrastructure
            requirements, Udeti delivers the lowest-cost digital solution while
            providing the optionality of integrating with the ABDM ecosystem.
          </p>

          <p
            style={{
              margin: 0,
              color: theme.palette?.udetiLight?.main, // 🔥 paragraph -> #d1fae5 (schema se)
              fontSize: 18,
              lineHeight: 1.6,
              fontFamily: "Inter, system-ui, sans-serif",
            }}
          >
            The solution has also been selected by the National Health Authority
            (NHA) and the Governments of Tamil Nadu and Rajasthan, reaffirming
            its reliability, scalability, and alignment with India's digital
            health mission.
          </p>
        </div>

        {/* Right: Image */}
        <div className="hero-image">
          <img
            src={imageSrc}
            alt="Udeti dashboard"
            style={{
              width: "100%",
              maxWidth: 512,
              height: "auto",
              objectFit: "cover",
              borderRadius: 12,
              boxShadow: "0 6px 20px rgba(0,0,0,0.25)",
            }}
          />
        </div>
      </div>

      {/* Responsive styles */}
      <style jsx>{`
        .hero-container {
          width: 100%;
          max-width: 1200px;
          display: flex;
          gap: 32px;
          align-items: center;
          justify-content: space-between;
          padding: 0 48px;
        }
        .hero-text {
          flex: 1;
          color: ${theme.palette.common.white}; /* 🔥 heading color */
          text-align: left;
        }
        .hero-image {
          width: 512px;
          flex-shrink: 0;
          display: flex;
          justify-content: center;
        }

        /* Mobile Responsive */
        @media (max-width: 767px) {
          .hero-container {
            flex-direction: column;
            padding: 0 24px;
          }
          .hero-image {
            width: 100%;
            margin-bottom: 24px;
          }
          .hero-text {
            width: 100%;
            text-align: left;
          }
        }
      `}</style>
    </section>
  );
};

export default UdetiClinicHero;
