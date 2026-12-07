"use client";

import { useEffect } from "react";

/** Wires up the type filter buttons on the Press & Events listing. */
export function PressFilter() {
  useEffect(() => {
    const buttons = Array.from(document.querySelectorAll<HTMLButtonElement>(".bw-press .chips button"));
    const posts = Array.from(document.querySelectorAll<HTMLElement>(".bw-press .post"));
    const empty = document.getElementById("empty");

    function onClick(event: Event) {
      const active = event.currentTarget as HTMLButtonElement;
      const type = active.dataset.f;
      let shown = 0;
      buttons.forEach((b) => b.setAttribute("aria-pressed", String(b === active)));
      posts.forEach((post) => {
        const on = type === "all" || post.dataset.type === type;
        post.style.display = on ? "" : "none";
        if (on) shown += 1;
      });
      if (empty) empty.style.display = shown ? "none" : "block";
    }

    buttons.forEach((b) => b.addEventListener("click", onClick));
    return () => buttons.forEach((b) => b.removeEventListener("click", onClick));
  }, []);

  return null;
}
