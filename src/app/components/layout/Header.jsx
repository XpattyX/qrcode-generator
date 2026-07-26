import Image from "next/image";
import Link from "next/link";
import React from "react";
import { RiShieldCheckLine } from "react-icons/ri";
import LanguageSwitcher from "./LanguageSwitcher";

export default function Header({ dict, locale }) {
  return (
    <header className="shrink-0">
      <div className="container flex items-center justify-between h-14 px-4">
        <Link
          href={`/${locale}`}
          className="flex items-center gap-2 shrink-0"
          aria-label={dict.brand.name}
        >
          <Image
            src="/logo/qrcoder.svg"
            alt={dict.brand.name}
            width={150}
            height={150}
            priority
            className="h-6 w-fit object-cover"
          />
          <span className="hidden sm:inline text-white font-semibold tracking-tight">
            {dict.brand.name}
          </span>
        </Link>

        <div className="flex items-center gap-3">
          <span className="hidden md:flex items-center gap-1.5 text-xs text-white/70">
            <RiShieldCheckLine className="text-emerald-300" size={14} />
            {dict.header.trustBadge}
          </span>
          <LanguageSwitcher locale={locale} dict={dict} />
        </div>
      </div>
    </header>
  );
}
