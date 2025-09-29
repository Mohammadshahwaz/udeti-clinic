// src/types/mui.d.ts
import '@mui/material/styles'

declare module '@mui/material/styles' {
  interface Palette {
    udetiLight: Palette['primary']
    udetiDark: Palette['primary']
    customGreen: Palette['primary']
    customGreenLight: Palette['primary']
    customDarkBlue: Palette['primary']
    customGray: Palette['primary']
    customDark: Palette['primary']
    customLightGray: Palette['primary']
    customBlue: Palette['primary']
    customEmerald: Palette['primary']
    customOrange: Palette['primary']
    customPurple: Palette['primary']
    customRed: Palette['primary']
    customTeal: Palette['primary']
    customDarkGreen: Palette['primary']
    customDeepDark: Palette['primary']
    customOrangeDark: Palette['primary']
    customTealDark: Palette['primary']
  }

  interface PaletteOptions {
    udetiLight?: PaletteOptions['primary']
    udetiDark?: PaletteOptions['primary']
    customGreen?: PaletteOptions['primary']
    customGreenLight?: PaletteOptions['primary']
    customDarkBlue?: PaletteOptions['primary']
    customGray?: PaletteOptions['primary']
    customDark?: PaletteOptions['primary']
    customLightGray?: PaletteOptions['primary']
    customBlue?: PaletteOptions['primary']
    customEmerald?: PaletteOptions['primary']
    customOrange?: PaletteOptions['primary']
    customPurple?: PaletteOptions['primary']
    customRed?: PaletteOptions['primary']
    customTeal?: PaletteOptions['primary']
    customDarkGreen?: PaletteOptions['primary']
    customDeepDark?: PaletteOptions['primary']
    customOrangeDark?: PaletteOptions['primary']
    customTealDark?: PaletteOptions['primary']
  }
}
