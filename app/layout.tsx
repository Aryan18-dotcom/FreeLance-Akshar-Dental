import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Akshar Dental Clinic | Dentist in Ghatlodia, Ahmedabad",
  description: "Connect with Akshar Dental Clinic in Ghatlodia, Ahmedabad for dental consultations and treatment enquiries. Call to check availability and book a visit.",
  metadataBase: new URL("https://example.com"),
  openGraph: {
    title: "Akshar Dental Clinic | Ghatlodia, Ahmedabad",
    description: "Thoughtful dental care, close to home.",
    type: "website"
  }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
