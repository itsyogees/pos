import "./globals.scss"; 
import Navbar from "./components/Navbar/Navbar";
import Footer from "./components/Footer/Footer";
import { ReactNode } from "react";

export const metadata = {
  title: "POS App Website",
  description: "POS showcase website",
};

interface RootLayoutProps {
  children: ReactNode;
}

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}