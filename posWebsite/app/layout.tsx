import "./globals.scss"; 
import Navbar from "./components/Navbar/Navbar";
import Footer from "./components/Footer/Footer";
import { ReactNode } from "react";
import { LanguageProvider } from "./contexts/LanguageContext";
import { ToastProvider } from "./contexts/ToastContext";
import { RegionProvider } from "./contexts/RegionContext";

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
        <RegionProvider>
          <LanguageProvider>
            <ToastProvider>
              <Navbar />
              <main>{children}</main>
              <Footer />
            </ToastProvider>
          </LanguageProvider>
        </RegionProvider>
      </body>
    </html>
  );
}