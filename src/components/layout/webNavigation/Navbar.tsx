"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  AppBar,
  Toolbar,
  Button,
  Box,
  IconButton,
  Drawer,
  List,
  ListItem,
  ListItemText,
} from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import CloseIcon from "@mui/icons-material/Close";

const navItems = [
  "Solution",
  "Why Udeti",
  "Pricing",
  "Contact Us",
  "About Us",
  "Testimonials",
];

const Navbar = () => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen);
  };

  return (
    <>
      <AppBar
        position="fixed"
        sx={{
          backgroundColor: "#107f5f", // Navbar bg color
          boxShadow: "none",
          padding: "0 24px",
        }}
      >
        <Toolbar sx={{ display: "flex", justifyContent: "space-between" }}>
          {/* Left Logo */}
          <Box sx={{ display: "flex", alignItems: "center" }}>
            <Image
              src="/logo/letsdoc-logo-new-CDCPyc8A.png"
              alt="LetsDoc Logo"
              width={128}
              height={32}
            />
          </Box>

          {/* Desktop Menu */}
          <Box
            sx={{
              display: { xs: "none", md: "flex" },
              alignItems: "center",
            }}
          >
            {navItems.map((item, index) => (
              <Link
                key={index}
                href={`#${item.toLowerCase().replace(/\s+/g, "-")}`}
                passHref
              >
                <Button
                  sx={{
                    color: "#ffffff",
                    fontFamily: "Inter, system-ui, sans-serif",
                    fontSize: "14px",
                    fontWeight: 500,
                    textTransform: "none",
                    marginLeft: index === 0 ? "32px" : "24px",
                  }}
                >
                  {item}
                </Button>
              </Link>
            ))}

            {/* Login Button */}
            <Button
              sx={{
                marginLeft: "24px",
                padding: "8px 16px",
                color: "#ffffff",
                fontFamily: "Inter, system-ui, sans-serif",
                backgroundColor: "#035e7c",
                textTransform: "none",
                borderRadius: "8px",
                "&:hover": { backgroundColor: "#02485e" },
              }}
            >
              Login
            </Button>

            {/* Request Demo Button */}
            <Button
              sx={{
                marginLeft: "24px",
                padding: "8px 16px",
                color: "#ffffff",
                fontFamily: "Inter, system-ui, sans-serif",
                backgroundColor: "#10b981",
                textTransform: "none",
                borderRadius: "8px",
                "&:hover": { backgroundColor: "#0e9f73" },
              }}
            >
              Request Demo
            </Button>
          </Box>

          {/* Mobile Hamburger */}
          <IconButton
            sx={{ display: { xs: "flex", md: "none" }, color: "#fff" }}
            onClick={handleDrawerToggle}
          >
            <MenuIcon />
          </IconButton>
        </Toolbar>
      </AppBar>

      {/* Mobile Drawer */}
      <Drawer
        anchor="right"
        open={mobileOpen}
        onClose={handleDrawerToggle}
        PaperProps={{
          sx: {
            width: 280,
            backgroundColor: "rgba(16,127,95,0.95)", // green overlay like screenshot
            color: "#fff",
            padding: "20px",
          },
        }}
      >
        {/* Close button */}
        <Box sx={{ display: "flex", justifyContent: "flex-end" }}>
          <IconButton onClick={handleDrawerToggle} sx={{ color: "#fff" }}>
            <CloseIcon />
          </IconButton>
        </Box>

        {/* Nav Items */}
        <List>
          {navItems.map((text, index) => (
            <Link
              key={index}
              href={`#${text.toLowerCase().replace(/\s+/g, "-")}`}
              passHref
            >
              <ListItem button onClick={handleDrawerToggle}>
                <ListItemText
                  primary={text}
                  primaryTypographyProps={{
                    fontFamily: "Inter, system-ui, sans-serif",
                    fontSize: "16px",
                    fontWeight: 500,
                  }}
                />
              </ListItem>
            </Link>
          ))}
        </List>

        {/* Buttons */}
        <Box sx={{ marginTop: "20px" }}>
          <Button
            fullWidth
            sx={{
              backgroundColor: "#035e7c",
              color: "#fff",
              borderRadius: "8px",
              textTransform: "none",
              fontFamily: "Inter, system-ui, sans-serif",
              marginBottom: "12px",
              "&:hover": { backgroundColor: "#02485e" },
            }}
          >
            Login
          </Button>
          <Button
            fullWidth
            sx={{
              backgroundColor: "#fff",
              color: "#107f5f",
              borderRadius: "8px",
              textTransform: "none",
              fontFamily: "Inter, system-ui, sans-serif",
              "&:hover": { backgroundColor: "#e6e6e6" },
            }}
          >
            Request Demo
          </Button>
        </Box>
      </Drawer>
    </>
  );
};

export default Navbar;
