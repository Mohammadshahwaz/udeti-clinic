"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Box, Typography, IconButton } from "@mui/material";
import {
  CheckCircle,
  ArrowBackIos,
  ArrowForwardIos,
  Public,
} from "@mui/icons-material";
import { useTheme } from "@mui/material/styles";

const slides = [
  {
    image: "/image/solution-clinic-reach-final-NBngFypH.jpg",
    title: "Improving Clinic Reach",
    points: [
      "Free clinic website",
      "Integrated appointment system",
      "Integrate Google Business with website",
    ],
  },
  {
    image: "/image/solution-patient-throughput-blue-2SQ94VGk.png",
    title: "Maxmizing Patient Throughput",
    points: [
      "Appointment Management",
      "Reminders and fllow-up",
      "Billing and Services Management",
      "Campaigns for camps/ offers",
      "Additional e.g. Teleconsults",
    ],
  },
  {
    image: "/image/solution-digitization-training-phones-DSFakz1i.jpg",
    title: "Simplifying Digitization",
    points: [
      "Easy self-guided installation",
      "Pre-recorded training videos",
      "Readily accessible remote support",
    ],
  },
];

const UdetiSolution = () => {
  const [current, setCurrent] = useState(0);
  const theme = useTheme();

  const nextSlide = () => {
    setCurrent((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrent((prev) => (prev - 1 + slides.length) % slides.length);
  };

  return (
    <Box
      id="solution"
      sx={{
        backgroundColor: theme.palette?.udetiLight?.main || "#d1fae5",  // ✅ safe fallback
        textAlign: "center",
        padding: "60px 20px",
      }}
    >
      {/* Heading */}
      <Typography
        sx={{
          color: theme.palette.customDark?.main || "#222a3a", // ✅ safe fallback
          fontFamily: "Poppins, system-ui, sans-serif",
          fontWeight: "700",
          fontSize: "28px",
          margin: "0 0 16px",
        }}
      >
        The Udeti Solution
      </Typography>

      {/* Subheading */}
      <Typography
        sx={{
          color: theme.palette.customDark?.main || "#222a3a",
          fontFamily: "Inter, system-ui, sans-serif",
          fontSize: "16px",
          marginBottom: "40px",
        }}
      >
        Comprehensive digital transformation for your healthcare practice
      </Typography>

      {/* Slide Container */}
      <Box
        sx={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          backgroundColor: theme.palette.background.paper,
          borderRadius: "20px",
          boxShadow: "0 4px 20px rgba(0,0,0,0.05)",
          padding: "32px",
          maxWidth: "1000px",
          margin: "0 auto",
          flexDirection: { xs: "column", md: "row" },
        }}
      >
        {/* Left - Image */}
        <Box
          sx={{
            flex: 1,
            display: "flex",
            justifyContent: "center",
            marginBottom: { xs: "24px", md: 0 },
          }}
        >
          <Image
            src={slides[current].image}
            alt={slides[current].title}
            width={552}
            height={224}
            style={{
              borderRadius: "12px",
              width: "100%",
              maxWidth: "500px",
              height: "auto",
            }}
          />
        </Box>

        {/* Right - Text */}
        <Box
          sx={{
            flex: 1,
            textAlign: { xs: "center", md: "left" },
            paddingLeft: { xs: 0, md: "40px" },
          }}
        >
          {/* Title with Icon */}
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              justifyContent: { xs: "center", md: "flex-start" },
              marginBottom: "16px",
            }}
          >
            <Public
              sx={{
                fontSize: 32,
                color: theme.palette.udetiDark?.main || "#248f59", // ✅ safe fallback
                marginRight: "12px",
              }}
            />
            <Typography
              sx={{
                color: theme.palette.customDark?.main || "#222a3a",
                fontFamily: "Poppins, system-ui, sans-serif",
                fontWeight: 600,
                fontSize: "20px",
              }}
            >
              {slides[current].title}
            </Typography>
          </Box>

          {/* Points */}
          {slides[current].points.map((point, idx) => (
            <Box
              key={idx}
              sx={{
                display: "flex",
                alignItems: "flex-start",
                justifyContent: { xs: "center", md: "flex-start" },
                marginBottom: "12px",
              }}
            >
              <CheckCircle
                sx={{
                  fontSize: 20,
                  color: theme.palette.udetiDark?.main || "#248f59", // ✅ safe fallback
                  margin: "2px 8px 0 0",
                }}
              />
              <Typography
                sx={{
                  color: theme.palette.customDark?.main || "#222a3a",
                  fontFamily: "Inter, system-ui, sans-serif",
                  fontSize: "14px",
                }}
              >
                {point}
              </Typography>
            </Box>
          ))}
        </Box>
      </Box>

      {/* Navigation */}
      <Box
        sx={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          marginTop: "24px",
        }}
      >
        <IconButton
          onClick={prevSlide}
          sx={{ border: `1px solid ${theme.palette.divider}`, marginRight: "12px" }}
        >
          <ArrowBackIos sx={{ fontSize: 20 }} />
        </IconButton>

        {slides.map((_, idx) => (
          <Box
            key={idx}
            sx={{
              width: 12,
              height: 12,
              borderRadius: "50%",
              backgroundColor:
                current === idx
                  ? theme.palette.udetiDark?.main || "#248f59" // ✅ safe fallback
                  : theme.palette.grey[100],
              margin: "0 8px",
            }}
          />
        ))}

        <IconButton
          onClick={nextSlide}
          sx={{ border: `1px solid ${theme.palette.divider}`, marginLeft: "12px" }}
        >
          <ArrowForwardIos sx={{ fontSize: 20 }} />
        </IconButton>
      </Box>
    </Box>
  );
};

export default UdetiSolution;
