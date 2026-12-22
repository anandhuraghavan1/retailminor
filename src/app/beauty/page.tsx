import type { Metadata } from "next";
import { Italiana, Poppins } from "next/font/google";
import { BeautyStore } from "@/components/beauty/BeautyStore";

const italiana = Italiana({ subsets: ["latin"], weight: "400", variable: "--font-italiana" });
const poppins = Poppins({ subsets: ["latin"], weight: ["300", "400", "500", "600"], variable: "--font-poppins" });

export const metadata: Metadata = {
  title: "ELISA — Organic Beauty Collection",
  description: "Clean, cruelty-free skincare and makeup.",
};

export default function BeautyPage() {
  return (
    <div className={`${italiana.variable} ${poppins.variable}`}>
      <BeautyStore />
    </div>
  );
}
