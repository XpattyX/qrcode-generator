import { defaultLocale } from "./config";

const dictionaries = {
  en: () => import("./dictionaries/en.json").then((m) => m.default),
  th: () => import("./dictionaries/th.json").then((m) => m.default),
};

export async function getDictionary(locale) {
  const loader = dictionaries[locale] ?? dictionaries[defaultLocale];
  return loader();
}

/**
 * Tiny {token} interpolation helper, e.g. t("Enter your {type}", { type: "URL" })
 */
export function t(str, vars = {}) {
  if (!str) return "";
  return str.replace(/\{(\w+)\}/g, (match, key) =>
    key in vars ? String(vars[key]) : match
  );
}
