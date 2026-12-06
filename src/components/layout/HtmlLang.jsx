"use client";

import { useEffect } from "react";

/**
 * The root layout is prerendered before the locale segment is known, so the
 * document language is corrected here for English routes.
 */
export default function HtmlLang({ locale }) {
  useEffect(() => {
    if (locale) document.documentElement.lang = locale;
  }, [locale]);

  return null;
}