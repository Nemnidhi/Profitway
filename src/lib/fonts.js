import { Mukta } from "next/font/google";

// One family for both scripts: Mukta has Latin and Devanagari, so Hindi and English pages look alike.
// next/font downloads it at build time and serves it from this site (no request to Google from visitors).
export const mukta = Mukta({ subsets: ["latin", "devanagari"], weight: ["400", "500", "600", "700", "800"], variable: "--font-mukta", display: "swap" });
