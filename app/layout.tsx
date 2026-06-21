import type { Metadata } from "next";
import { Inter } from "next/font/google";

import "./globals.css";

import Navbar from "@/components/Navbar";
import WhatsAppButton from "@/components/WhatsAppButton";
import ThemeProvider from "@/components/ThemeProvider";


const inter = Inter({
  subsets: ["latin"],
});


export const metadata: Metadata = {

  title: {
    default: "Odoo Experts | Odoo Development & ERP Solutions",
    template: "%s | Odoo Experts",
  },

  description:
    "Professional Odoo development, customization, integration and ERP solutions for businesses.",

  keywords: [
    "Odoo",
    "Odoo Development",
    "Odoo Customization",
    "ERP",
    "Business Automation",
  ],

  robots: {
    index: true,
    follow: true,
  },

};


export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {


  return (

    <html
      lang="en"
      suppressHydrationWarning
    >

      <body
        className="
          min-h-screen
          bg-white
          text-gray-900
          dark:bg-gray-950
          dark:text-gray-100
          antialiased
        "
      >

        <ThemeProvider>

          <Navbar />

          {children}

          <WhatsAppButton />

        </ThemeProvider>


      </body>


    </html>

  );

}