"use client";
import Link from "next/link";
import { useProgress } from "@/lib/store";
export function NotConnected() {
  const { t } = useProgress();
  return <section className="card"><h2>{t("The AI tutor is not switched on yet", "AI ஆசிரியர் இன்னும் இயக்கப்படவில்லை")}</h2>
    <p>{t("The owner of this site needs to add an AI key first. Lessons, guided role-plays, sounds, words and review all work without it.", "இந்தத் தளத்தின் உரிமையாளர் முதலில் AI விசையைச் (API key) சேர்க்க வேண்டும். பாடங்கள், வழிகாட்டும் உரையாடல்கள், உச்சரிப்பு, சொற்கள், மறுபயிற்சி எல்லாம் அது இல்லாமலே வேலை செய்யும்.")}</p>
    <Link className="main" href="/practice">{t("Go to practice", "பயிற்சிக்குச் செல்")}</Link></section>;
}
