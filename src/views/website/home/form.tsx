"use client";

import React from "react";
import { Box, Typography, TextField, Button, Grid } from "@mui/material";
import { useTheme } from "@mui/material/styles";

const RequestCallbackForm = () => {
  const theme = useTheme();

  return (
    <Box
      id="contact-us" // ✅ nav link "Contact Us" ke liye scroll target
      sx={{
        backgroundColor: theme.palette?.udetiLight?.main, // #ecfdf5
        padding: "60px 20px",
        display: "flex",
        justifyContent: "center",
      }}
    >
      <Box
        sx={{
          backgroundColor: theme.palette.common.white,
          borderRadius: "12px",
          padding: "40px",
          boxShadow: "0px 4px 20px rgba(0, 0, 0, 0.05)",
          maxWidth: "640px",
          width: "100%",
        }}
      >
        {/* Heading */}
        <Typography
          sx={{
            color:  "#222a3a",
            fontSize: "24px",
            fontFamily: "Poppins, system-ui, sans-serif",
            fontWeight: 600,
            margin: "0px 0px 8px",
            textAlign: "center",
          }}
        >
          Ready to Transform Your Clinic?
        </Typography>

        {/* Subheading */}
        <Typography
          sx={{
            color: theme.palette.grey[600], // #65758b
            fontSize: "14px",
            fontFamily: "Inter, system-ui, sans-serif",
            margin: "6px 0px 24px",
            textAlign: "center",
          }}
        >
          Get a personalized demo and see how Udeti can revolutionize your practice
        </Typography>

        {/* Form */}
        <Grid container spacing={2}>
          {/* Full Name */}
          <Grid item xs={12} sm={6}>
            <Typography
              sx={{
                color: theme.palette?.udetiDark?.main,
                fontSize: "14px",
                fontFamily: "Inter, system-ui, sans-serif",
              }}
            >
              Full Name
            </Typography>
            <TextField
              fullWidth
              placeholder="Dr. Your Name"
              variant="outlined"
              sx={{
                backgroundColor: theme.palette.common.white,
                margin: "4px 0px 0px",
                padding: "0",
                input: {
                  padding: "6px 12px",
                  height: "36px",
                  fontSize: "14px",
                  fontFamily: "Inter, system-ui, sans-serif",
                },
              }}
            />
          </Grid>

          {/* Contact Number */}
          <Grid item xs={12} sm={6}>
            <Typography
              sx={{
                color: theme.palette?.udetiDark?.main,
                fontSize: "14px",
                fontFamily: "Inter, system-ui, sans-serif",
              }}
            >
              Contact Number
            </Typography>
            <TextField
              fullWidth
              placeholder="+91"
              variant="outlined"
              sx={{
                backgroundColor: theme.palette.common.white,
                margin: "4px 0px 0px",
                padding: "0",
                input: {
                  padding: "6px 12px",
                  height: "36px",
                  fontSize: "14px",
                  fontFamily: "Inter, system-ui, sans-serif",
                },
              }}
            />
          </Grid>

          {/* Email Address */}
          <Grid item xs={12} sm={6}>
            <Typography
              sx={{
                color: theme.palette?.udetiDark?.main,
                fontSize: "14px",
                fontFamily: "Inter, system-ui, sans-serif",
              }}
            >
              Email Address
            </Typography>
            <TextField
              fullWidth
              placeholder="doctor@clinic.com"
              variant="outlined"
              sx={{
                backgroundColor: theme.palette.common.white,
                margin: "4px 0px 0px",
                padding: "0",
                input: {
                  padding: "6px 12px",
                  height: "36px",
                  fontSize: "14px",
                  fontFamily: "Inter, system-ui, sans-serif",
                },
              }}
            />
          </Grid>

          {/* City */}
          <Grid item xs={12} sm={6}>
            <Typography
              sx={{
                color: theme.palette?.udetiDark?.main,
                fontSize: "14px",
                fontFamily: "Inter, system-ui, sans-serif",
              }}
            >
              City
            </Typography>
            <TextField
              fullWidth
              placeholder="Mumbai"
              variant="outlined"
              sx={{
                backgroundColor: theme.palette.common.white,
                margin: "4px 0px 0px",
                padding: "0",
                input: {
                  padding: "6px 12px",
                  height: "36px",
                  fontSize: "14px",
                  fontFamily: "Inter, system-ui, sans-serif",
                },
              }}
            />
          </Grid>
        </Grid>

        {/* Request Callback Button */}
        <Box
          sx={{
            margin: "24px 0px 0px",
            textAlign: "center",
          }}
        >
          <Button
            variant="contained"
            fullWidth
            sx={{
              background: `linear-gradient(90deg, ${theme.palette.success.dark}, ${theme.palette.teal?.dark || "#00695c"}, ${theme.palette.primary.main})`,
              color: theme.palette?.common?.white,
              fontSize: "16px",
              fontWeight: 600,
              fontFamily: "Inter, system-ui, sans-serif",
              height: "56px",
              textTransform: "none",
              borderRadius: "8px",
              "&:hover": {
                background: `linear-gradient(90deg, ${theme.palette.success.dark}, ${theme.palette.teal?.dark || "#00695c"}, ${theme.palette.primary.main})`,
              },
            }}
          >
            Request Callback
          </Button>
        </Box>
      </Box>
    </Box>
  );
};

export default RequestCallbackForm;
