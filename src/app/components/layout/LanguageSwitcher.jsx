"use client";

import React from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { locales } from "@/i18n/config";

export default function LanguageSwitcher({ locale, dict }) {
  const pathname = usePathname() || "/";
  // Strip the current locale prefix so we can rebuild the path for each locale
  const rest = pathname.replace(/^\/(en|th)/, "") || "";

  return (
    <div
      className="flex items-center gap-1 rounded-full bg-white/10 p-1 backdrop-blur-sm border border-white/15"
      role="group"
      aria-label={dict.language.label}
    >
      {locales.map((l) => (
        <Link
          key={l}
          href={`/${l}${rest}`}
          aria-current={l === locale ? "true" : undefined}
          className={`px-3 py-1 text-xs font-medium rounded-full transition-colors ${
            l === locale
              ? "bg-white text-indigo-700 shadow-sm"
              : "text-white/70 hover:text-white"
          }`}
        >
          {l.toUpperCase()}
        </Link>
      ))}
    </div>
  );
}
