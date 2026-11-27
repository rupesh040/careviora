import type { Metadata } from "next";
import { Merriweather, Poppins } from "next/font/google";
import FooterSection from "@/components/FooterSection";
import Navbar from "@/components/Navbar";
import "./globals.css";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const merriweather = Merriweather({
  variable: "--font-merriweather",
  subsets: ["latin"],
  weight: ["400", "700", "900"],
});

export const metadata: Metadata = {
  title: "CareViora - Together for a Better Tomorrow",
  description:
    "CareViora is a non-profit organization working for education, health, and the overall well-being of underprivileged communities.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${poppins.variable} ${merriweather.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-white text-[#18181b]">
        <Navbar />
        {children}
        <FooterSection />
      </body>
    </html>
  );
}
