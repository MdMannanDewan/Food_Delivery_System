import type { Metadata } from "next";
import { Manrope } from "next/font/google";
import "./globals.css";
import ResponsiveNav from "@/component/Home/navber/ResponsiveNav";
import FooterSection from "@/component/Home/Footer/FooterSection"
import Provider from "../component/HOC/Provider"
import ScrollToTop from "@/component/Helper/ScroolToTop"

const font = Manrope({
 weight: ["200", "300", "400", "500", "600","700", "800"],
 subsets:["latin"]
});


export const metadata: Metadata = {
  title: "food Landing Page",
  description: "A simple food landing page build with next.js and tailwind css",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressContentEditableWarning={true} >
      <body
        className={`${font.className} antialiased`}
      >
        <Provider>

        <ResponsiveNav/>
        {children}
        <FooterSection/>
        <ScrollToTop/>
        </Provider>
      </body>
    </html>
  );
}
