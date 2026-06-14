import type { Metadata } from "next";
import { LanguageProvider } from "@/components/LanguageProvider";
import "./globals.css";

export const metadata: Metadata = {
  title: "PAURAK | Smart Card Materials & Card Production Solutions Manufacturer",
  description:
    "PAURAK supplies PVC core, rPVC core, PETG core, rPETG core, PC core, coated overlay, laserable overlay, inlay sheets, prelam sheets and card lamination equipment for global card manufacturers.",
  keywords: [
    "PVC core sheet for card making",
    "coated overlay for smart cards",
    "PETG core sheet supplier",
    "PC core sheet for ID cards",
    "magnetic stripe overlay",
    "prelam inlay sheet supplier",
    "card lamination machine supplier"
  ],
  openGraph: {
    title: "PAURAK Smart Card Materials",
    description:
      "Source manufacturer and OEM/ODM solution provider for smart card materials and card production equipment.",
    images: ["/assets/paurak-logo.png"],
    type: "website"
  }
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}
