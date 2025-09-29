"use client";

import React from "react";
import Image from "next/image";
import { Box, Typography, Link, Divider } from "@mui/material";
import { LinkedIn, Instagram, LocationOn, Phone, Email } from "@mui/icons-material";

const Footer = () => {
  return (
    <Box
      component="footer"
      sx={{
        backgroundColor: "#107f5f",
        color: "#fff",
        padding: "40px 60px 20px",
        width: "100%", // full width
      }}
    >
      {/* Top Section */}
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          flexWrap: "wrap",
          marginBottom: "32px",
        }}
      >
        {/* Left Side */}
        <Box sx={{ maxWidth: "360px", marginBottom: "24px" }}>
          <Image
            src="/logo/letsdoc-logo-new-CDCPyc8A.png"
            alt="LetsDoc Logo"
            width={128}
            height={32}
          />

          <Typography
            sx={{
              color: "#ffffffb3",
              fontFamily: "Inter, system-ui, sans-serif",
              margin: "16px 0",
              fontSize: "14px",
              lineHeight: 1.6,
            }}
          >
            Digitizing Healthcare in India since 2015. Empowering healthcare providers with
            cutting-edge digital solutions.
          </Typography>

          <Typography
            sx={{
              color: "#ffffffb3",
              fontFamily: "Inter, system-ui, sans-serif",
              marginBottom: "16px",
              fontSize: "14px",
            }}
          >
            Please support us in this journey by following us on social media
          </Typography>

          <Box sx={{ display: "flex", gap: "16px" }}>
            <Link href="#" sx={{ color: "#fff" }}>
              <LinkedIn sx={{ fontSize: 24 }} />
            </Link>
            <Link href="#" sx={{ color: "#fff" }}>
              <Instagram sx={{ fontSize: 24 }} />
            </Link>
          </Box>
        </Box>

        {/* Middle - Navigation */}
        <Box sx={{ marginBottom: "24px" }}>
          <Typography
            sx={{
              color: "#ffffff",
              fontFamily: "Inter, system-ui, sans-serif",
              fontWeight: 600,
              marginBottom: "16px",
            }}
          >
            Navigation
          </Typography>
          {["About Udeti", "Features", "Pricing", "Request Demo"].map((item, index) => (
            <Typography
              key={index}
              sx={{
                color: "#ffffff",
                fontFamily: "Inter, system-ui, sans-serif",
                marginBottom: "16px",
                fontSize: "14px",
              }}
            >
              {item}
            </Typography>
          ))}
        </Box>

        {/* Right - Contact */}
        <Box>
          <Typography
            sx={{
              color: "#ffffff",
              fontFamily: "Inter, system-ui, sans-serif",
              fontWeight: 600,
              marginBottom: "16px",
            }}
          >
            Contact
          </Typography>

          <Box sx={{ display: "flex", alignItems: "flex-start", marginBottom: "16px" }}>
            <LocationOn sx={{ fontSize: 16, marginRight: "8px" }} />
            <Typography
              sx={{ color: "#ffffffb3", fontFamily: "Inter, system-ui, sans-serif", fontSize: "14px" }}
            >
              LetsDoc Healthcare Technologies Pvt. Ltd <br />
              WeWork IWF Campus, Survey No. 192, Whitefield Main Road, B-Narayapura,
              Mahadevapura, Bengaluru, India <br />
              Pin: 560016
            </Typography>
          </Box>

          <Box sx={{ display: "flex", alignItems: "center", marginBottom: "16px" }}>
            <Phone sx={{ fontSize: 16, marginRight: "8px" }} />
            <Typography
              sx={{ color: "#ffffffb3", fontFamily: "Inter, system-ui, sans-serif", fontSize: "14px" }}
            >
              +91 88844 81055
            </Typography>
          </Box>

          <Box sx={{ display: "flex", alignItems: "center" }}>
            <Email sx={{ fontSize: 16, marginRight: "8px" }} />
            <Typography
              sx={{ color: "#ffffffb3", fontFamily: "Inter, system-ui, sans-serif", fontSize: "14px" }}
            >
              bd@letsdoc.in
            </Typography>
          </Box>
        </Box>
      </Box>

      {/* Bottom Footer */}
      <Divider sx={{ borderColor: "rgba(255,255,255,0.2)", marginBottom: "16px" }} />

      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          flexWrap: "wrap",
          width: "100%", // full width bottom
        }}
      >
        <Typography sx={{ color: "#ffffffb3", fontSize: "14px" }}>
          © {new Date().getFullYear()} LetsDoc Healthcare Technologies Pvt. Ltd. All rights reserved.
        </Typography>
        <Typography sx={{ color: "#ffffffb3", fontSize: "14px" }}>
          Privacy Policy and Terms of Service
        </Typography>
      </Box>
    </Box>
  );
};

export default Footer;
