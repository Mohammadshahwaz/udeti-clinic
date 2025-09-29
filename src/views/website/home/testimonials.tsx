import React from "react";

const Testimonials: React.FC = () => {
  return (
    <div
      className="container"
      id="testimonials" // ✅ nav link "Testimonials" ke liye scroll target
    >
      <h2 className="heading">Testimonials from our Doctors</h2>

      <div className="cards">
        {/* Card 1 */}
        <div className="card">
          <div>
            <div className="stars">
              <div className="star"></div>
              <div className="star"></div>
              <div className="star"></div>
              <div className="star"></div>
              <div className="star"></div>
            </div>
            <p className="text">
              "With Udeti, patients are now able to book appointment directly
              from my website, making life easier. Also, now that I have a
              website link in my google business account, it improves user
              engagement and reviews over time."
            </p>
          </div>
          <div>
            <p className="name">Dr. Manasa Madhuri</p>
            <p className="subtext">
              Senior Physician
              <br />
              Hyderabad, Telangana
            </p>
          </div>
        </div>

        {/* Card 2 */}
        <div className="card">
          <div>
            <div className="stars">
              <div className="star"></div>
              <div className="star"></div>
              <div className="star"></div>
              <div className="star"></div>
              <div className="star"></div>
            </div>
            <p className="text">
              "The system automatically sends reminders to patients ahead of
              appointments and also for follow-ups improving clinic utilization
              by 10%-20%. Additionally I am able to broadcast to my patients
              about any camps in my clinic"
            </p>
          </div>
          <div>
            <p className="name">Dr. Rajesh Kumar</p>
            <p className="subtext">
              General Practitioner
              <br />
              Bangalore, Karnataka
            </p>
          </div>
        </div>

        {/* Card 3 */}
        <div className="card">
          <div>
            <div className="stars">
              <div className="star"></div>
              <div className="star"></div>
              <div className="star"></div>
              <div className="star"></div>
              <div className="star"></div>
            </div>
            <p className="text">
              "Finally, a solution that understands the Indian healthcare
              ecosystem. Simple, cost effective and easy to use. Onboarding old/
              new staff on their own mobile phones has never been this easy."
            </p>
          </div>
          <div>
            <p className="name">Dr. Priya Mehta</p>
            <p className="subtext">
              Family Medicine
              <br />
              Delhi, India
            </p>
          </div>
        </div>
      </div>

      <style jsx>{`
        .container {
          max-width: 1200px;
          margin: 0 auto;
          padding: 40px 20px;
          background-color: #ecfdf5;
        }

        .heading {
          text-align: center;
          color: #222a3a;
          font-size: 36px;
          font-family: "Poppins", system-ui, sans-serif;
          padding: 0px 0px 16px;
          font-weight: 600;
        }

        .cards {
          display: flex;
          justify-content: center;
          gap: 24px;
          flex-wrap: nowrap; /* 👈 desktop: 3 cards ek row me */
        }

        .card {
          background: #fff;
          width: 386.93px;
          height: 324.8px;
          padding: 24px;
          border-radius: 12px;
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
          display: flex;
          flex-direction: column;
          justify-content: space-between;
        }

        .stars {
          display: flex;
          margin-bottom: 16px;
        }

        .star {
          width: 16.67px;
          height: 15.89px;
          margin-right: 4px;
          background: #fbbf24;
          clip-path: polygon(
            50% 0%,
            61% 35%,
            98% 35%,
            68% 57%,
            79% 91%,
            50% 70%,
            21% 91%,
            32% 57%,
            2% 35%,
            39% 35%
          );
        }

        .text {
          color: #222a3a;
          font-size: 16px;
          font-family: "Inter", system-ui, sans-serif;
          margin: 0 0 16px 0;
          line-height: 1.5;
        }

        .name {
          color: #222a3a;
          font-size: 16px;
          font-weight: bold;
          font-family: "Inter", system-ui, sans-serif;
          margin-bottom: 4px;
        }

        .subtext {
          color: #65758b;
          font-size: 14px;
          font-family: "Inter", system-ui, sans-serif;
          line-height: 1.4;
        }

        /* ✅ Mobile responsive fix */
        @media (max-width: 768px) {
          .cards {
            flex-direction: column; /* 👈 vertical stack */
            align-items: center;
          }

          .card {
            width: 100%; /* pura width mobile me */
            max-width: 350px;
            height: auto; /* height auto ho jaye */
          }

          .heading {
            font-size: 28px; /* thoda chhota heading */
          }
        }
      `}</style>
    </div>
  );
};

export default Testimonials;
