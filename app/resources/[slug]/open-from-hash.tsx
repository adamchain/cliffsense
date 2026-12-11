"use client";

import { useEffect } from "react";

/** Opens the expandable section named in the URL hash, so deep links land on open content. */
export function OpenFromHash() {
  useEffect(() => {
    function open() {
      const id = decodeURIComponent(window.location.hash.slice(1));
      if (!id) return;
      const el = document.getElementById(id);
      if (el instanceof HTMLDetailsElement) {
        el.open = true;
        const top = el.getBoundingClientRect().top + window.scrollY - 120;
        window.scrollTo({ top });
      }
    }
    open();
    window.addEventListener("hashchange", open);
    return () => window.removeEventListener("hashchange", open);
  }, []);
  return null;
}
