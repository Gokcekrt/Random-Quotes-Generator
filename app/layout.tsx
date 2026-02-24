import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { QuotesProvider } from "./QuotesProvider";
import { Navbar } from "../components/Navbar";
import { UserProvider } from "./UserProvider";
import { MenuBar } from "../components/TopNav";
import { Footer } from "../components/Footer";
import { JSX } from "react";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

interface RootLayoutProps {
  children: React.ReactNode;
}

export const metadata = {
  title: "Random Quotes App",
  description: "Motivational quotes for every day.",
};

export default function RootLayout({ children }: RootLayoutProps): JSX.Element {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <UserProvider>
          <Navbar />
          <MenuBar />
          <QuotesProvider>{children}</QuotesProvider>
          <Footer></Footer>
        </UserProvider>
      </body>
    </html>
  );
}
