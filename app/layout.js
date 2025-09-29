import { ClerkProvider } from "@clerk/nextjs";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Header from "./_components/Header";
import Footer from "./_components/Footer";
import { Toaster } from "sonner";
import ServerWakeup from "./_components/ServerWakeup";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "PM Internship Scheme | India",
  description:
    "The PM Internship Scheme is a government initiative providing internships to Indian youth in top companies, enabling practical industry experience, skill development, and enhanced employability.",
};

export default function RootLayout({ children }) {
  return (
    <ClerkProvider>
      <html lang="en" className="scroll-smooth scroll-pt-13">
        <body
          className={`${geistSans.variable} ${geistMono.variable} antialiased`}
        >
          <ServerWakeup />
          <Header />
          <main>{children}</main>
          <Footer />
          <Toaster position="top-center" richColors />
        </body>
      </html>
    </ClerkProvider>
  );
}
