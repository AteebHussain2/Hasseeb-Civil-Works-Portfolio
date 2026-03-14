import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ScrollToTop from "@/components/ScrollToTop";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.hasseebcivilworks.com"),
  title: {
    default: "Sufi Construction Services | Premier Construction & Civil Engineering Company",
    template: "%s | Sufi Construction Services",
  },
  description:
    "Sufi Construction Services is Pakistan's trusted construction and civil engineering company. 50+ years delivering luxury residences, commercial buildings, infrastructure projects, and renovations across Islamabad, Rawalpindi, Lahore & more.",
  keywords: [
    "construction company Islamabad",
    "civil engineering Pakistan",
    "building contractor Islamabad",
    "residential construction Pakistan",
    "commercial construction Islamabad",
    "renovation company Pakistan",
    "Sufi Construction Services",
    "best construction company Islamabad",
    "infrastructure contractor Pakistan",
    "interior design Islamabad",
    "project management construction",
    "building contractor Rawalpindi",
  ],
  authors: [{ name: "Sufi Construction Services" }],
  creator: "Sufi Construction Services",
  publisher: "Sufi Construction Services",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_PK",
    url: "https://www.hasseebcivilworks.com",
    siteName: "Sufi Construction Services",
    title: "Sufi Construction Services | Premier Construction & Civil Engineering",
    description:
      "50+ years of construction excellence in Pakistan. Luxury homes, commercial towers, infrastructure, and renovations. Islamabad | Rawalpindi | Lahore.",
    images: [
      {
        url: "/images/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Sufi Construction Services - Premier Construction Company in Pakistan",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Sufi Construction Services | Construction & Civil Engineering",
    description:
      "Pakistan's trusted construction company — luxury homes, commercial buildings, and infrastructure. 50+ years, 100000+ projects.",
    images: ["/images/og-image.jpg"],
  },
  alternates: {
    canonical: "https://www.hasseebcivilworks.com",
  },
  verification: {
    google: "your-google-site-verification-token",
  },
};

const localBusinessSchema = {
  "@context": "https://schema.org",
  "@type": "GeneralContractor",
  name: "Sufi Construction Services",
  description:
    "Premier construction and civil engineering company in Pakistan, delivering luxury residences, commercial buildings, infrastructure, and renovation projects.",
  url: "https://www.hasseebcivilworks.com",
  logo: "https://www.hasseebcivilworks.com/images/logo.png",
  image: "https://www.hasseebcivilworks.com/images/hero-bg.jpg",
  telephone: "+92-300-1234567",
  email: "student2ateeb.hussain@gmail.com",
  foundingDate: "2009",
  numberOfEmployees: {
    "@type": "QuantitativeValue",
    value: 50,
  },
  address: {
    "@type": "PostalAddress",
    streetAddress: "123 Construction Avenue, Blue Area",
    addressLocality: "Islamabad",
    addressRegion: "Islamabad Capital Territory",
    postalCode: "44000",
    addressCountry: "PK",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: 33.7294,
    longitude: 73.0931,
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [
        "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday",
      ],
      opens: "08:00",
      closes: "18:00",
    },
  ],
  priceRange: "PKR 500K – 1B+",
  areaServed: [
    "Islamabad", "Rawalpindi", "Lahore", "Karachi", "Peshawar",
  ],
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Construction Services",
    itemListElement: [
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Residential Construction" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Commercial Building" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Renovation & Remodeling" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Civil Engineering" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Interior Design & Fit-Out" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Project Management" } },
    ],
  },
  sameAs: [
    "https://facebook.com/hasseebcivilworks",
    "https://instagram.com/hasseebcivilworks",
    "https://linkedin.com/company/hasseebcivilworks",
  ],
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "5.0",
    reviewCount: "200",
    bestRating: "5",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(localBusinessSchema),
          }}
        />
        <meta name="geo.region" content="PK-IS" />
        <meta name="geo.placename" content="Islamabad, Pakistan" />
        <meta name="geo.position" content="33.7294;73.0931" />
        <meta name="ICBM" content="33.7294, 73.0931" />
        <meta name="theme-color" content="#0a0f1e" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body style={{ overflowX: "hidden" }}>
        <Navbar />
        <main>{children}</main>
        <Footer />
        <ScrollToTop />
      </body>
    </html>
  );
}
