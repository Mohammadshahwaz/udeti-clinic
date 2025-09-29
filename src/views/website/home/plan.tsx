"use client";

import React from "react";
import { Box, Typography, Button } from "@mui/material";
import { useTheme } from "@mui/material/styles";

const PricingSection = () => {
  const theme = useTheme();

  return (
    <Box
      id="pricing"
      sx={{
        backgroundColor:
          theme.colorSchemes.light.palette.customDarkGreen?.main || "#085142",
        padding: "60px 20px",
        textAlign: "center",
        width: "100%",
        minHeight: "100vh",
      }}
    >
      {/* Heading */}
      <Typography
        sx={{
          color: theme.palette.common.white, // safe hai
          fontSize: "36px",
          fontFamily: "Poppins, system-ui, sans-serif",
          margin: "0px 0px 16px",
        }}
      >
        Choose Your Plan
      </Typography>

      {/* Subheading */}
      <Typography
        sx={{
          color:
            theme.colorSchemes.light.palette.udetiLight?.main || "#d1fae5",
          fontSize: "18px",
          fontFamily: "Inter, system-ui, sans-serif",
          marginBottom: "40px",
        }}
      >
        Flexible pricing options to suit your clinic's needs
      </Typography>

      {/* Cards Container */}
      <Box
        sx={{
          display: "flex",
          justifyContent: "center",
          gap: "40px",
          flexWrap: "wrap",
        }}
      >
        {/* Monthly Plan Card */}
        <Box
          sx={{
            backgroundColor: theme.palette.common.white,
            borderRadius: "12px",
            width: "432px",
            textAlign: "center",
            overflow: "hidden",
            position: "relative",
          }}
        >
          {/* Orange Top Line */}
          <Box
            sx={{
              height: "8px",
              width: "100%",
              backgroundColor:
                theme.colorSchemes.light.palette.customOrange?.main ||
                "#f97316",
            }}
          />

          {/* Content */}
          <Box sx={{ padding: "24px" }}>
            {/* Title */}
            <Typography
              sx={{
                color:
                  theme.colorSchemes.light.palette.customDark?.main || "#222a3a",
                fontSize: "24px",
                fontWeight: 600,
                fontFamily: "Poppins, system-ui, sans-serif",
                margin: "0px 0px 8px",
              }}
            >
              Udeti Monthly
            </Typography>

            {/* Subtitle */}
            <Typography
              sx={{
                color:
                  theme.colorSchemes.light.palette.customGray?.main || "#65758b",
                fontSize: "14px",
                fontFamily: "Inter, system-ui, sans-serif",
                margin: "6px 0px 0px",
              }}
            >
              Perfect for getting started
            </Typography>

            {/* Price */}
            <Box sx={{ mt: 2 }}>
              <Typography
                sx={{
                  color:
                    theme.colorSchemes.light.palette.customDark?.main ||
                    "#222a3a",
                  fontSize: "36px",
                  fontWeight: 700,
                  fontFamily: "Inter, system-ui, sans-serif",
                }}
              >
                ₹300
              </Typography>
              <Typography
                sx={{
                  color:
                    theme.colorSchemes.light.palette.customGray?.main ||
                    "#65758b",
                  fontSize: "14px",
                  fontFamily: "Inter, system-ui, sans-serif",
                }}
              >
                /month
              </Typography>
            </Box>
            <Typography
              sx={{
                color:
                  theme.colorSchemes.light.palette.customGray?.main || "#65758b",
                fontSize: "14px",
                fontFamily: "Inter, system-ui, sans-serif",
                mt: "4px",
              }}
            >
              Billed monthly
            </Typography>

            {/* Features */}
            <Box
              sx={{
                mt: 3,
                display: "flex",
                flexDirection: "column",
                gap: "12px",
                textAlign: "left",
              }}
            >
              {[
                { text: "No clinic website", type: "cross" },
                { text: "Full-featured clinic software", type: "check" },
                { text: "500 SMS included monthly", type: "check" },
                { text: "Business Hours Support", type: "check" },
                { text: "ABDM Compliance included", type: "check" },
              ].map((item, index) => (
                <Box key={index} sx={{ display: "flex", alignItems: "center" }}>
                  <Box
                    sx={{
                      width: "16.67px",
                      height: "16.67px",
                      borderRadius: "50%",
                      backgroundColor:
                        item.type === "check"
                          ? theme.colorSchemes.light.palette.customEmerald
                              ?.main || "#10b981"
                          : theme.palette.error.main,
                      marginRight: "12px",
                    }}
                  />
                  <Typography
                    sx={{
                      color:
                        theme.colorSchemes.light.palette.customDeepDark?.main ||
                        "#222131",
                      fontSize: "16px",
                      fontFamily: "Inter, system-ui, sans-serif",
                    }}
                  >
                    {item.text}
                  </Typography>
                </Box>
              ))}
            </Box>

            {/* Button */}
            <Button
              variant="contained"
              sx={{
                backgroundColor:
                  theme.colorSchemes.light.palette.customOrange?.main ||
                  "#f97316",
                color: theme.palette.common.white,
                fontSize: "14px",
                fontFamily: "Inter, system-ui, sans-serif",
                width: "384px",
                height: "44px",
                textTransform: "none",
                borderRadius: "8px",
                mt: 4,
                padding: "0px 32px",
                "&:hover": {
                  backgroundColor:
                    theme.colorSchemes.light.palette.customOrangeDark?.main ||
                    "#ea6512",
                },
              }}
            >
              Start Monthly Plan
            </Button>
          </Box>
        </Box>

        {/* Annual Plan Card */}
        <Box
          sx={{
            backgroundColor: theme.palette.common.white,
            borderRadius: "12px",
            width: "432px",
            textAlign: "center",
            overflow: "hidden",
            position: "relative",
          }}
        >
          {/* Green Top Line */}
          <Box
            sx={{
              height: "8px",
              width: "100%",
              backgroundColor:
                theme.colorSchemes.light.palette.customEmerald?.main ||
                "#10b981",
            }}
          />

          {/* Most Popular Badge */}
          <Box
            sx={{
              position: "absolute",
              top: "12px",
              right: "12px",
              backgroundColor:
                theme.colorSchemes.light.palette.customEmerald?.main ||
                "#10b981",
              color: theme.palette.common.white,
              fontSize: "12px",
              fontFamily: "Inter, system-ui, sans-serif",
              padding: "4px 12px",
              borderRadius: "20px",
              fontWeight: 600,
            }}
          >
            ★ Most Popular
          </Box>

          {/* Content */}
          <Box sx={{ padding: "24px" }}>
            {/* Title */}
            <Typography
              sx={{
                color:
                  theme.colorSchemes.light.palette.customDark?.main || "#222a3a",
                fontSize: "24px",
                fontWeight: 600,
                fontFamily: "Poppins, system-ui, sans-serif",
                margin: "0px 0px 8px",
              }}
            >
              Udeti Annual
            </Typography>

            {/* Subtitle */}
            <Typography
              sx={{
                color:
                  theme.colorSchemes.light.palette.customGray?.main || "#65758b",
                fontSize: "14px",
                fontFamily: "Inter, system-ui, sans-serif",
                margin: "6px 0px 0px",
              }}
            >
              All set for the year
            </Typography>

            {/* Price */}
            <Box sx={{ mt: 2 }}>
              <Typography
                sx={{
                  color:
                    theme.colorSchemes.light.palette.customDark?.main ||
                    "#222a3a",
                  fontSize: "36px",
                  fontWeight: 700,
                  fontFamily: "Inter, system-ui, sans-serif",
                }}
              >
                ₹2,400
              </Typography>
              <Typography
                sx={{
                  color:
                    theme.colorSchemes.light.palette.customGray?.main ||
                    "#65758b",
                  fontSize: "14px",
                  fontFamily: "Inter, system-ui, sans-serif",
                }}
              >
                /year
              </Typography>
            </Box>

            {/* Striked price & Discount */}
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                gap: "10px",
                mt: 1,
                justifyContent: "center",
              }}
            >
              <Typography
                sx={{
                  textDecoration: "line-through",
                  color:
                    theme.colorSchemes.light.palette.customGray?.main ||
                    "#65758b",
                  fontSize: "14px",
                  fontFamily: "Inter, system-ui, sans-serif",
                }}
              >
                ₹3,600/year
              </Typography>
              <Box
                sx={{
                  backgroundColor:
                    theme.colorSchemes.light.palette.udetiLight?.main ||
                    "#d1fae5",
                  color:
                    theme.colorSchemes.light.palette.customTealDark?.main ||
                    "#047857",
                  fontSize: "12px",
                  fontFamily: "Inter, system-ui, sans-serif",
                  padding: "2px 10px",
                  borderRadius: "20px",
                  fontWeight: 600,
                }}
              >
                Save ₹1,200
              </Box>
            </Box>

            {/* Features */}
            <Box
              sx={{
                mt: 3,
                display: "flex",
                flexDirection: "column",
                gap: "12px",
                textAlign: "left",
              }}
            >
              {[
                "Free Premium clinic website",
                "Full-featured clinic software",
                "500 SMS included monthly",
                "Business Hours Support",
                "ABDM Compliance included",
              ].map((text, index) => (
                <Box key={index} sx={{ display: "flex", alignItems: "center" }}>
                  <Box
                    sx={{
                      width: "16.67px",
                      height: "16.67px",
                      borderRadius: "50%",
                      backgroundColor:
                        theme.colorSchemes.light.palette.customEmerald?.main ||
                        "#10b981",
                      marginRight: "12px",
                    }}
                  />
                  <Typography
                    sx={{
                      color:
                        theme.colorSchemes.light.palette.customDeepDark?.main ||
                        "#222131",
                      fontSize: "16px",
                      fontFamily: "Inter, system-ui, sans-serif",
                    }}
                  >
                    {text}
                  </Typography>
                </Box>
              ))}
            </Box>

            {/* Button */}
            <Button
              variant="contained"
              sx={{
                backgroundColor:
                  theme.colorSchemes.light.palette.customEmerald?.main ||
                  "#10b981",
                color: theme.palette.common.white,
                fontSize: "14px",
                fontFamily: "Inter, system-ui, sans-serif",
                width: "384px",
                height: "44px",
                textTransform: "none",
                borderRadius: "8px",
                mt: 4,
                padding: "0px 32px",
                "&:hover": {
                  backgroundColor:
                    theme.colorSchemes.light.palette.customGreen?.main ||
                    "#0ea176",
                },
              }}
            >
              Start Annual Plan
            </Button>
          </Box>
        </Box>
      </Box>

      {/* Footer Note */}
      <Typography
        sx={{
          color: theme.palette.common.white,
          fontSize: "12px",
          fontFamily: "Inter, system-ui, sans-serif",
          marginTop: "24px",
        }}
      >
        * Website Domain name charges apply separately and to be paid to third party
      </Typography>
    </Box>
  );
};

export default PricingSection;
