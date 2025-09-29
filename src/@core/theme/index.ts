// Next Imports
import { Public_Sans } from "next/font/google";

// MUI Imports
import { createTheme } from "@mui/material/styles";
import type { Theme } from "@mui/material/styles";

// Type Imports
import type { Settings } from "@core/contexts/settingsContext";
import type { SystemMode, Skin } from "@core/types";

// Theme Options Imports
import overrides from "./overrides";
import colorSchemes from "./colorSchemes";
import spacing from "./spacing";
import shadows from "./shadows";
import customShadows from "./customShadows";
import typography from "./typography";

// ✅ Google Font
const public_sans = Public_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800", "900"],
});

// ✅ Extend Palette Types
declare module "@mui/material/styles" {
  interface Palette {
    customDarkGreen: { main: string };
    customDark: { main: string };
    customDeepDark: { main: string };
    customOrange: { main: string };
    customOrangeDark: { main: string };
    customGreenDark: { main: string };
    brandColors: {
      green: string;
      blue: string;
      orange: string;
      purple: string;
      red: string;
      teal: string;
    };
    udetiLight: { main: string };
    customTealDark: { main: string };
    customColors: {
      subText: string;
    };
  }

  interface PaletteOptions {
    customDarkGreen?: { main: string };
    customDark?: { main: string };
    customDeepDark?: { main: string };
    customOrange?: { main: string };
    customOrangeDark?: { main: string };
    customGreenDark?: { main: string };
    brandColors?: {
      green: string;
      blue: string;
      orange: string;
      purple: string;
      red: string;
      teal: string;
    };
    udetiLight?: { main: string };
    customTealDark?: { main: string };
    customColors?: {
      subText: string;
    };
  }
}

const theme = (
  settings: Settings,
  mode: SystemMode,
  direction: Theme["direction"]
): Theme => {
  return createTheme({
    direction,
    components: overrides(settings.skin as Skin),
    ...spacing,
    shape: {
      borderRadius: 6,
      customBorderRadius: {
        xs: 2,
        sm: 4,
        md: 6,
        lg: 8,
        xl: 10,
      },
    },
    shadows: shadows(mode),
    typography: typography(public_sans.style.fontFamily),
    customShadows: customShadows(mode),
    palette: {
      mode: mode === "light" ? "light" : "dark",
      customDarkGreen: { main: "#085142" },
      customDark: { main: "#222a3a" },
      customDeepDark: { main: "#222131" },
      customOrange: { main: "#f97316" },
      customOrangeDark: { main: "#ea6512" },
      customGreenDark: { main: "#0ea176" },
      brandColors: {
        green: "#10b981",
        blue: "#3b82f6",
        orange: "#f97316",
        purple: "#a855f7",
        red: "#ef4444",
        teal: "#14b8a6",
      },
      udetiLight: { main: "#eafaf4" }, // ✅ fixed (same as design)
      customTealDark: { main: "#047857" },
      customColors: {
        subText: "#65758b",
      },
    },
  });
};

export default theme;
