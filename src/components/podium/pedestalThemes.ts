import type { YearKey } from "@/types/profile";

export interface PedestalPalette {
  year: YearKey;
  elementName: string;
  rockLit: string;
  rockMid: string;
  rockShadow: string;
  rockDeep: string;
  slabTop: string;
  rimLight: string;
  inkOutline: string;
  emissiveDeep: string;
  emissiveMid: string;
  emissiveBright: string;
  emissiveCore: string;
  mistColor: string;
  auraColor: string;
  shadowTint: string;
}

export const PEDESTAL_THEMES: Record<YearKey, PedestalPalette> = {
  "1st": {
    year: "1st",
    elementName: "Fire",
    rockLit: "#3a3345",
    rockMid: "#2c2636",
    rockShadow: "#221e2b",
    rockDeep: "#1c1a22",
    slabTop: "#463d54",
    rimLight: "#6e5f80",
    inkOutline: "#110e16",
    emissiveDeep: "#e63b1a",
    emissiveMid: "#ff7a1a",
    emissiveBright: "#ffc933",
    emissiveCore: "#fff1a8",
    mistColor: "rgba(255, 122, 26, 0.26)",
    auraColor: "rgba(230, 59, 26, 0.22)",
    shadowTint: "rgba(28, 26, 34, 0.38)",
  },
  "2nd": {
    year: "2nd",
    elementName: "Water",
    rockLit: "#2c6ea5",
    rockMid: "#215585",
    rockShadow: "#173d66",
    rockDeep: "#0f2a4a",
    slabTop: "#3681bd",
    rimLight: "#9fd8ff",
    inkOutline: "#09182c",
    emissiveDeep: "#199ec4",
    emissiveMid: "#3bd3e6",
    emissiveBright: "#7ff0f2",
    emissiveCore: "#eafcff",
    mistColor: "rgba(127, 240, 242, 0.28)",
    auraColor: "rgba(59, 211, 230, 0.22)",
    shadowTint: "rgba(15, 42, 74, 0.36)",
  },
  "3rd": {
    year: "3rd",
    elementName: "Black Lightning",
    rockLit: "#27273a",
    rockMid: "#1d1d2a",
    rockShadow: "#12121b",
    rockDeep: "#07070b",
    slabTop: "#2f2f46",
    rimLight: "#4a4a6a",
    inkOutline: "#040407",
    emissiveDeep: "#7452e6",
    emissiveMid: "#b9a8ff",
    emissiveBright: "#efeaff",
    emissiveCore: "#ffffff",
    mistColor: "rgba(185, 168, 255, 0.26)",
    auraColor: "rgba(116, 82, 230, 0.22)",
    shadowTint: "rgba(7, 7, 11, 0.42)",
  },
};
