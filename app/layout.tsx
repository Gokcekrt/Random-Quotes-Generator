import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { QuotesProvider } from "./QuotesProvider";
import { Navbar } from "../components/Navbar";
import { Footer } from "../components/Footer";
import { MenuBar } from "../components/TopNav";
import { JSX } from "react";
import { Auth0Provider } from "@auth0/nextjs-auth0/client";
import { UserProvider } from "./UserProvider";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Random Quotes App",
  description: "Motivational quotes for every day.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}): JSX.Element {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <Auth0Provider>
          <UserProvider>
            <Navbar />
            <MenuBar />
            <QuotesProvider>{children}</QuotesProvider>
            <Footer />
          </UserProvider>
        </Auth0Provider>
      </body>
    </html>
  );
}
