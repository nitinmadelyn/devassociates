import type { Metadata, Viewport } from "next";
import "./globals.css";
import StructuredData from "@/components/StructuredData";

const SITE_URL = "https://devassociatesinteriorandarchitecture.com";
const TITLE =
  "DEV ASSOCIATES | Luxury Interior & Architecture Studio in Ahmedabad";
const DESCRIPTION =
  "DEV ASSOCIATES is Ahmedabad's premium interior design and architecture studio, crafting high-end residential and commercial spaces across Ahmedabad, Gandhinagar, Motera, SG Highway, Bopal and Satellite. 5.0 rated with 16+ Google reviews.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: TITLE,
  description: DESCRIPTION,
  applicationName: "DEV ASSOCIATES",
  keywords: [
    "interior designer Ahmedabad",
    "luxury interior design Ahmedabad",
    "architect Ahmedabad",
    "civil contractor Ahmedabad",
    "interior design company Gujarat",
    "Dev Associates Motera",
    "home interior design Ahmedabad",
    "office interior design Ahmedabad",
    "best interior designer Gujarat",
  ],
  authors: [{ name: "DEV ASSOCIATES" }],
  creator: "DEV ASSOCIATES",
  publisher: "DEV ASSOCIATES",
  category: "Interior Design & Architecture",
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  openGraph: {
    title: TITLE,
    description:
      "Premium interior design, architecture and civil execution across Ahmedabad & nearby Gujarat. 5.0 rated, 16+ Google reviews.",
    url: SITE_URL,
    siteName: "DEV ASSOCIATES",
    type: "website",
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description:
      "Premium interior design, architecture and civil execution across Ahmedabad & nearby Gujarat.",
  },
  icons: {
    icon: "/icon.png",
    apple: "/apple-icon.png",
  },
  manifest: "/manifest.webmanifest",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0b0b0b",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="font-sans antialiased">
        <StructuredData />
        {children}
      </body>
    </html>
  );
}
