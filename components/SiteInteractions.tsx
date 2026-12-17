"use client";

import { useEffect } from "react";

export default function SiteInteractions() {
  useEffect(() => {
    const reduced =
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const nav = document.getElementById("nav");
    const progress = document.getElementById("progress");

    function onScroll() {
      const y = window.scrollY || document.documentElement.scrollTop;
      nav?.classList.toggle("scrolled", y > 20);
      const h = document.documentElement.scrollHeight - window.innerHeight;
      if (progress) {
        progress.style.width = (h > 0 ? (y / h) * 100 : 0) + "%";
      }
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    /* capability tabs */
    const tabs = Array.prototype.slice.call(
      document.querySelectorAll(".cap-item")
    ) as HTMLElement[];
    const panes = Array.prototype.slice.call(
      document.querySelectorAll(".cap-pane")
    ) as HTMLElement[];

    function select(i: number) {
      tabs.forEach((t, k) => {
        t.setAttribute("aria-selected", k === i ? "true" : "false");
      });
      panes.forEach((p, k) => {
        p.classList.toggle("active", k === i);
      });
    }

    const tabCleanups: Array<() => void> = [];
    tabs.forEach((t) => {
      const onClick = () => select(parseInt(t.dataset.i || "0", 10));
      const onKeyDown = (e: KeyboardEvent) => {
        const i = parseInt(t.dataset.i || "0", 10);
        if (e.key === "ArrowDown" || e.key === "ArrowRight") {
          e.preventDefault();
          const n = (i + 1) % tabs.length;
          tabs[n].focus();
          select(n);
        }
        if (e.key === "ArrowUp" || e.key === "ArrowLeft") {
          e.preventDefault();
          const p = (i - 1 + tabs.length) % tabs.length;
          tabs[p].focus();
          select(p);
        }
      };
      t.addEventListener("click", onClick);
      t.addEventListener("keydown", onKeyDown);
      tabCleanups.push(() => {
        t.removeEventListener("click", onClick);
        t.removeEventListener("keydown", onKeyDown);
      });
    });

    /* ranked list reveal */
    const rows = Array.prototype.slice.call(
      document.querySelectorAll(".rank-row")
    ) as HTMLElement[];
    let io: IntersectionObserver | null = null;

    if (reduced) {
      rows.forEach((r) => {
        r.classList.add("in");
      });
    } else if ("IntersectionObserver" in window) {
      io = new IntersectionObserver(
        (entries) => {
          entries.forEach((en) => {
            if (en.isIntersecting) {
              const r = en.target as HTMLElement;
              const idx = rows.indexOf(r);
              setTimeout(() => {
                r.classList.add("in");
              }, (idx % 5) * 65);
              io?.unobserve(r);
            }
          });
        },
        { threshold: 0.15 }
      );
      rows.forEach((r) => {
        io?.observe(r);
      });
    } else {
      rows.forEach((r) => {
        r.classList.add("in");
      });
    }

    return () => {
      window.removeEventListener("scroll", onScroll);
      tabCleanups.forEach((fn) => fn());
      io?.disconnect();
    };
  }, []);

  return null;
}
