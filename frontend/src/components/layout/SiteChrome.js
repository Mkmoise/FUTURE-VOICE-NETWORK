"use client";

import { usePathname } from "next/navigation";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import ChristmasReturnBanner from "./ChristmasReturnBanner";
// import FestiveBackground from "./FestiveBackground";

export default function SiteChrome({ children }) {
  const pathname = usePathname();

  const isChristmas =
    pathname === "/" ||
    pathname === "/christmas" ||
    pathname.startsWith("/christmas/");

  if (isChristmas) {
    return <main>{children}</main>;
  }

  return (
    <>
      <Header />
      <ChristmasReturnBanner />

      <main>{children}</main>

      <Footer />

      {/* <FestiveBackground /> */}
    </>
  );
}
