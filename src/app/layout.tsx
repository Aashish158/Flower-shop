import type { Metadata } from "next";
import "./globals.css";
import LoginModal from "@/components/LoginModal";
import { ShopProvider } from "@/context/ShopContext";
import SideDrawer from "@/components/SideDrawer";

export const metadata: Metadata = {
  title: "Blush & Blooms — Flowers That Speak the Language of Love",
  description:
    "Blush & Blooms flower shop in Tokha. Thoughtfully curated floral arrangements, seasonal bouquets, occasion gifts, and festival garlands handcrafted with love.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Caveat:wght@400;600&family=Crimson+Text:wght@400;600&family=DM+Sans:wght@400;500&family=Roboto:wght@400;500&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <ShopProvider>
          {children}
          <SideDrawer />
          <LoginModal />
        </ShopProvider>
      </body>
    </html>
  );
}
