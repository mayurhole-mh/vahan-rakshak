import type { Metadata } from "next";
import { Poppins, Inter } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { WhatsAppFloat } from "@/components/whatsapp-float";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-poppins-family",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://vahanrakshak.in"),
  title: {
    default: "Vahan Rakshak — One Stop Solution For Commercial Vehicles in Pune | Insurance, GPS, Fastag, Passing, Fitness & Permit",
    template: "%s | Vahan Rakshak — Commercial Vehicle Services Pune",
  },
  description:
    "Vahan Rakshak provides complete commercial vehicle services in Pune & Maharashtra — Insurance, GPS Installation, Fastag, Vehicle Passing, Fitness Certificate, Permit Renewal, RC Transfer & NOC Services. Fast, reliable & affordable.",
  keywords: [
    "commercial vehicle insurance pune",
    "vehicle passing pune",
    "fitness certificate pune",
    "school bus GPS installation",
    "fastag services pune",
    "permit renewal pune",
    "RC transfer pune",
    "NOC services pune",
    "vahan rakshak",
    "commercial vehicle services maharashtra",
    "truck insurance pune",
    "tempo insurance pune",
    "RTO services pune",
  ],
  authors: [{ name: "Vahan Rakshak" }],
  creator: "Vahan Rakshak",
  publisher: "Vahan Rakshak",
  robots: {
    index: false,
    follow: false,
    googleBot: { index: false, follow: false, "max-video-preview": -1, "max-image-preview": "large", "max-snippet": -1 },
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://vahanrakshak.in",
    siteName: "Vahan Rakshak",
    title: "Vahan Rakshak — One Stop Solution For Commercial Vehicles in Pune",
    description: "Insurance, GPS, Fastag, Passing, Fitness, Permit & more commercial vehicle services across Pune district.",
    images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: "Vahan Rakshak — Commercial Vehicle Services" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Vahan Rakshak — Commercial Vehicle Services Pune",
    description: "Complete commercial vehicle services: Insurance, GPS, Fastag, Passing, Fitness & Permit.",
    images: ["/og-image.jpg"],
  },
  alternates: { canonical: "https://vahanrakshak.in" },
  verification: { google: "your-google-verification-code" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <meta name="theme-color" content="#059669" />
        {/* Google Analytics */}
        <script async src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX" />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', 'G-XXXXXXXXXX');
            `,
          }}
        />
        {/* Meta Pixel */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
              !function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?
              n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;
              n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;
              t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,
              document,'script','https://connect.facebook.net/en_US/fbevents.js');
              fbq('init', 'YOUR_PIXEL_ID');
              fbq('track', 'PageView');
            `,
          }}
        />
        <noscript>
          <img height="1" width="1" style={{ display: "none" }} src="https://www.facebook.com/tr?id=YOUR_PIXEL_ID&ev=PageView&noscript=1" alt="" />
        </noscript>
      </head>
      <body className={`${poppins.variable} ${inter.variable} antialiased bg-background text-foreground`}>
        <Navbar />
        <main className="min-h-screen flex flex-col">{children}</main>
        <Footer />
        <WhatsAppFloat />
        <Toaster />
      </body>
    </html>
  );
}