import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import '@aws-amplify/ui-react/styles.css';

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "FlightMetrics - Optimización Aeronáutica",
  description: "Dashboard de eficiencia operativa para flotas aéreas",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body className={inter.className}>{children}</body>
    </html>
  );
}