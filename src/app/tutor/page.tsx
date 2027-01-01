"use client";
import { Chat } from "@/components/Chat";
import { NotConnected } from "@/components/NotConnected";
import { useTutorConnected } from "@/lib/connected";
import { usePracticeTime, useProgress } from "@/lib/store";

export default function Tutor() {
  const { t } = useProgress();
  const on = useTutorConnected();
  usePracticeTime();
  return <div className="narrow"><div><h1>{t("Talk with Thendral", "தென்றலுடன் பேசுங்கள்")}</h1><p className="muted">{t("An AI tutor. Chat about your day, or ask any doubt about English. It can make mistakes, and it does not need your private details.", "இது ஒரு AI ஆசிரியர். உங்கள் நாளைப் பற்றிப் பேசுங்கள், அல்லது ஆங்கிலச் சந்தேகம் கேளுங்கள். இது தவறு செய்யலாம். தனிப்பட்ட விவரங்களைப் பகிர வேண்டாம்.")}</p></div>
    {on === null ? <p className="muted" role="status">…</p> : on ? <Chat mode="talk" opening="Hello! I am Thendral. What did you do today?" openingTa="வணக்கம்! நான் தென்றல். இன்று என்ன செய்தீர்கள்?" /> : <NotConnected />}</div>;
}
