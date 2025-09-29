"use client";

import Image from "next/image";

const stats = [
  {
    id: 1,
    icon: "/logo/profits.png",
    value: "20%-40%",
    text: "Revenue Growth for Clinics",
  },
  {
    id: 2,
    icon: "/logo/download (3).png",
    value: "500+",
    text: "Udeti Installations",
  },
  {
    id: 3,
    icon: "/logo/page.png",
    value: "1M+",
    text: "Patient Records Digitized",
  },
  {
    id: 4,
    icon: "/logo/star.png",
    value: "4.7",
    text: "User Ratings",
  },
];

export default function Healthcare() {
  return (
    <section
      style={{
        backgroundColor: "#0b5548",
        padding: "60px 20px",
        textAlign: "center",
      }}
    >
      {/* Heading */}
      <h2
        style={{
          color: "#ffffff",
          fontSize: "36px",
          fontFamily: "Poppins, system-ui, sans-serif",
          margin: "0px 0px 16px",
        }}
      >
        Transforming Healthcare by the Numbers
      </h2>

      {/* Cards */}
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          gap: "24px",
          flexWrap: "wrap",
          marginTop: "40px",
        }}
      >
        {stats.map((item) => (
          <div
            key={item.id}
            style={{
              backgroundColor: "#f5fffa",
              width: "282.2px",
              height: "160px",
              borderRadius: "12px",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              padding: "20px",
              boxSizing: "border-box",
            }}
          >
            <Image
              src={item.icon}
              alt={item.text}
              width={26.67}
              height={13.33}
              style={{ marginBottom: "12px" }}
            />
            <h3
              style={{
                color: "#222a3a",
                fontSize: "30px",
                fontWeight: "bold",
                fontFamily: "Inter, system-ui, sans-serif",
                margin: "0px 0px 8px",
              }}
            >
              {item.value}
            </h3>
            <p
              style={{
                color: "#65758b",
                fontSize: "14px",
                fontFamily: "Inter, system-ui, sans-serif",
                margin: 0,
              }}
            >
              {item.text}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
