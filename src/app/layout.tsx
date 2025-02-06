import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Providers } from "./providers";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { PageTransition } from "@/components/PageTransition";
import { CookieConsent } from "@/components/CookieConsent";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Design Agency | Less But Better",
  description:
    "A minimalist design agency inspired by Dieter Rams and Jony Ive",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} font-sans antialiased`}>
        <Providers>
          <Navbar />
          <PageTransition>
            <main className="bg-background-light dark:bg-background-dark">
              <div className="container mx-auto px-8 py-32">
                <div className="max-w-4xl mx-auto">{children}</div>
              </div>
            </main>
          </PageTransition>
          <Footer />
        </Providers>
        <CookieConsent />
      </body>
    </html>
  );
}
