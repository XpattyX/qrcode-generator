"use client";

import React, { useEffect, useState } from "react";
import { RiInformationLine } from "react-icons/ri";

const STORAGE_KEY = "cookie-consent";
export const CONSENT_EVENT = "cookie-consent-change";

export function getStoredConsent() {
  if (typeof window === "undefined") return null;
  try {
    return window.localStorage.getItem(STORAGE_KEY);
  } catch {
    return null;
  }
}

function setStoredConsent(value) {
  try {
    window.localStorage.setItem(STORAGE_KEY, value);
  } catch {
    // localStorage may be unavailable (private mode, etc.) - fail silently
  }
  window.dispatchEvent(
    new CustomEvent(CONSENT_EVENT, { detail: { consent: value } }),
  );
}

export default function CookieConsent({ dict }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    // Only show the banner if the visitor hasn't made a choice yet
    if (!getStoredConsent()) {
      setVisible(true);
    }
  }, []);

  const handleChoice = (value) => {
    setStoredConsent(value);
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div
      role="dialog"
      aria-live="polite"
      aria-label={dict.cookie.title}
      className="fixed inset-x-0 bottom-0 z-50 p-3 sm:p-4"
    >
      <div className="mx-auto max-w-3xl glass-card rounded-xl shadow-2xl border border-slate-200 p-3 sm:p-4 flex flex-col sm:flex-row items-center gap-3">
        <div className="flex items-center gap-2 text-slate-700 shrink-0">
          <RiInformationLine className="text-amber-500 shrink-0" size={20} />
        </div>
        <p className="text-xs sm:text-sm text-slate-600 flex-1 text-center sm:text-left">
          {dict.cookie.message}
        </p>
        <div className="flex gap-2 shrink-0">
          <button
            type="button"
            onClick={() => handleChoice("denied")}
            className="cursor-pointer px-3 py-1.5 rounded-lg text-xs sm:text-sm font-medium text-slate-600 hover:bg-slate-100 transition-colors"
          >
            {dict.cookie.decline}
          </button>
          <button
            type="button"
            onClick={() => handleChoice("granted")}
            className="cursor-pointer px-3 py-1.5 rounded-lg text-xs sm:text-sm font-medium bg-gradient-to-r from-indigo-600 to-sky-500 text-white shadow-sm hover:from-indigo-500 hover:to-sky-400 transition-colors"
          >
            {dict.cookie.accept}
          </button>
        </div>
      </div>
    </div>
  );
}
