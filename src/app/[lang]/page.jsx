import { locales, defaultLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import QrGeneratorApp from "../components/create/QrGeneratorApp";

export async function generateMetadata({ params }) {
  const { lang } = await params;
  const locale = locales.includes(lang) ? lang : defaultLocale;
  const dict = await getDictionary(locale);

  return {
    title: dict.meta.title,
    description: dict.meta.description,
  };
}

export default async function LocaleHome({ params }) {
  const { lang } = await params;
  const locale = locales.includes(lang) ? lang : defaultLocale;
  const dict = await getDictionary(locale);

  return <QrGeneratorApp dict={dict} locale={locale} />;
}
