import React from "react";

export default function Footer({ dict }) {
  return (
    <footer className="shrink-0">
      <div className="container px-4">
        <div className="flex flex-col sm:flex-row items-center justify-center gap-1 sm:gap-3 py-2 text-[11px] sm:text-xs text-white/50 text-center">
          <span>
            © {new Date().getFullYear()} {dict.brand.name}. {dict.footer.rights}
          </span>
          <span className="hidden sm:inline">·</span>
          <span>{dict.footer.madeWith}</span>
        </div>
      </div>
    </footer>
  );
}
