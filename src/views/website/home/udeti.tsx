"use client";

import React from "react";
import { Box, Typography } from "@mui/material";
import Image from "next/image";
import { useTheme } from "@mui/material/styles";

const WhyUdeti = () => {
  const theme = useTheme();

  return (
    <Box
      id="why-udeti"
      sx={{
        backgroundColor: theme.palette?.udetiLight?.main || "#d1fae5", // ✅ fallback added
        textAlign: "center",
        padding: "60px 20px",
      }}
    >
      {/* Heading */}
      <Typography
        sx={{
          color: theme.palette?.customDark?.main || "#222a34",
          fontFamily: "Poppins, system-ui, sans-serif",
          fontWeight: 700,
          fontSize: "36px",
          margin: "0px 0px 16px",
        }}
      >
        Why Udeti
      </Typography>

      {/* Subheading */}
      <Typography
        sx={{
          color: theme.palette?.customGray?.main || "#65758b",
          fontFamily: "Inter, system-ui, sans-serif",
          fontSize: "18px",
          marginBottom: "40px",
        }}
      >
        Growing a practice in today's digital world comes with unique challenges
      </Typography>

      {/* Circle Image */}
      <Box
        sx={{
          display: "flex",
          justifyContent: "center",
          marginBottom: "40px",
        }}
      >
        <Image
          src="/image/worried-doctor-challenges-DNdiyn5G.jpg"
          alt="Doctor"
          width={192}
          height={192}
          style={{
            borderRadius: "50%",
            objectFit: "cover",
          }}
        />
      </Box>

      {/* Cards Grid */}
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: {
            xs: "1fr", // mobile
            sm: "repeat(2, 248px)", // tablet
            md: "repeat(3, 248px)", // desktop
          },
          gap: "24px",
          justifyContent: "center",
          maxWidth: "1000px",
          margin: "0 auto",
        }}
      >
        {/* Card 1 - Blue */}
        <Box sx={cardStyle(theme.palette?.customBlue?.main || "#3b82f6")}>
          My clinic lacks visibility on the internet, my Google Business profile is incomplete.
        </Box>

        {/* Card 2 - Green */}
        <Box sx={cardStyle(theme.palette?.customEmerald?.main || "#10b981")}>
          I can't miss any calls as I may lose patients
        </Box>

        {/* Card 3 - Orange */}
        <Box sx={cardStyle(theme.palette?.customOrange?.main || "#f97316")}>
          Many patients miss appointments without reminders
        </Box>
        
        {/* Card 4 - Purple */}
        <Box sx={cardStyle(theme.palette?.customPurple?.main || "#a855f7")}>
          Patient follow-up compliance is poor
        </Box>

        {/* Card 5 - Red */}
        <Box sx={cardStyle(theme.palette?.customRed?.main || "#ef4444")}>
          Unable to get a simple solution to engage with all my patients (e.g. camps, offers etc.)
        </Box>

        {/* Card 6 - Teal */}
        <Box sx={cardStyle(theme.palette?.customTeal?.main || "#14b8a6")}>
          Hard to set up a new clinic with digital capabilities as it adds significantly to costs
        </Box>
      </Box>
    </Box>
  );
};

// Card style
const cardStyle = (bgColor: string) => ({
  backgroundColor: bgColor,
  padding: "12px",
  borderRadius: "12px",
  fontFamily: "Inter, system-ui, sans-serif",
  color: "#ffffff",
  fontSize: "14px",
  width: "248px",
  height: "248px",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  textAlign: "center",
});

export default WhyUdeti;
