"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, type ReactNode } from "react";
import { update, useProgress } from "@/lib/store";

const NAV = [
  { href: "/", en: "Path", ta: "பாதை", icon: "M4 19c5 0 3-7 8-7s3-7 8-7" },
  { href: "/practice", en: "Practice", ta: "பயிற்சி", icon: "M12 4v10M9 7v4a3 3 0 0 0 6 0V7a3 3 0 0 0-6 0M6 11a6 6 0 0 0 12 0M12 17v3" },
  { href: "/tutor", en: "Tutor", ta: "ஆசிரியர்", icon: "M4 5h16v11H10l-5 4v-4H4z" },
  { href: "/progress", en: "Progress", ta: "முன்னேற்றம்", icon: "M5 20v-6M12 20V5M19 20v-9" },
];

export function Shell({ children }: { children: ReactNode }) {
  const path = usePathname();
  const { p, ready, t } = useProgress();
  useEffect(() => { document.documentElement.lang = p.lang; }, [p.lang]);
  const on = (href: string) => (href === "/" ? path === "/" || path.startsWith("/lesson") : path.startsWith(href));
  return (
    <div className="shell">
      <header className="top">
        <Link href="/" className="brand"><span aria-hidden className="mark" />Pesalaam</Link>
        <nav aria-label={t("Main", "முதன்மை")}>
          {NAV.map((n) => (
            <Link key={n.href} href={n.href} aria-current={on(n.href) ? "page" : undefined}>
              <svg viewBox="0 0 24 24" aria-hidden><path d={n.icon} /></svg>{t(n.en, n.ta)}
            </Link>
          ))}
        </nav>
        <button className="lang" lang={p.lang === "ta" ? "en" : "ta"} onClick={() => update((s) => ({ ...s, lang: s.lang === "ta" ? "en" : "ta" }))}>
          {p.lang === "ta" ? "English" : "தமிழ்"}
        </button>
      </header>
      <main>{ready ? children : <p className="muted" role="status">…</p>}</main>
    </div>
  );
}
