import { Geist, Geist_Mono } from "next/font/google";
import "../globals.css";
import { locales, defaultLocale, localeMeta } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { SITE_URL } from "@/lib/site-config";
import Header from "../components/layout/Header";
import Footer from "../components/layout/Footer";
import CookieConsent from "../components/layout/CookieConsent";
import GoogleAnalytics from "../components/layout/GoogleAnalytics";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }) {
  const { lang } = await params;
  const locale = locales.includes(lang) ? lang : defaultLocale;
  const dict = await getDictionary(locale);
  const meta = localeMeta[locale];

  const languages = Object.fromEntries(
    locales.map((l) => [localeMeta[l].htmlLang, `${SITE_URL}/${l}`]),
  );
  languages["x-default"] = `${SITE_URL}/${defaultLocale}`;

  return {
    metadataBase: new URL(SITE_URL),
    title: {
      default: dict.meta.title,
      template: `%s | ${dict.brand.name}`,
    },
    description: dict.meta.description,
    keywords:
      locale === "th"
        ? "สร้าง qr code, qr code ฟรี, เครื่องมือสร้างคิวอาร์โค้ด, qr code generator ภาษาไทย, สร้าง qr code ออนไลน์"
        : "qr code generator, free qr code, create qr code, qr code maker, online qr generator, qr code creator",
    alternates: {
      canonical: `${SITE_URL}/${locale}`,
      languages,
    },
    openGraph: {
      title: dict.meta.title,
      description: dict.meta.description,
      type: "website",
      locale: meta.ogLocale,
      url: `${SITE_URL}/${locale}`,
      siteName: dict.brand.name,
      images: [
        {
          url: "/og-image.png",
          width: 1200,
          height: 630,
          alt: dict.meta.ogAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: dict.meta.title,
      description: dict.meta.description,
      images: ["/og-image.png"],
    },
    robots: {
      index: true,
      follow: true,
    },
  };
}

export const viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  viewportFit: "cover",
  themeColor: "#4f46e5",
};

export default async function LangLayout({ children, params }) {
  const { lang } = await params;
  const locale = locales.includes(lang) ? lang : defaultLocale;
  const dict = await getDictionary(locale);
  const meta = localeMeta[locale];

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: dict.brand.name,
    applicationCategory: "UtilityApplication",
    operatingSystem: "Any",
    url: `${SITE_URL}/${locale}`,
    description: dict.meta.description,
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD",
    },
    inLanguage: meta.htmlLang,
  };

  return (
    <html lang={meta.htmlLang}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <script
          async
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-4003202903244366"
          crossOrigin="anonymous"
        ></script>
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} font-sans antialiased h-dvh w-full overflow-hidden flex flex-col bg-app-gradient text-slate-900`}
      >
        {/* Google Analytics only loads once the visitor grants cookie consent */}
        <GoogleAnalytics />
        <Header dict={dict} locale={locale} />
        <main className="flex-1 min-h-0 overflow-hidden">{children}</main>
        <Footer dict={dict} />
        <CookieConsent dict={dict} />
      </body>
    </html>
  );
}
