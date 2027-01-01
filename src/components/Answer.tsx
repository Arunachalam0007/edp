"use client";
import { useId, useState } from "react";
import { useServerVoice } from "@/lib/connected";
import { speak, useMic, useRecorder } from "@/lib/speech";
import { useProgress } from "@/lib/store";

const MicIcon = () => <svg viewBox="0 0 24 24" aria-hidden><path d="M9 6a3 3 0 0 1 6 0v6a3 3 0 0 1-6 0zM5 11a7 7 0 0 0 14 0M12 18v3" /></svg>;

/** Speak or type. The words heard always land in the box first, so the learner can check them before sending. */
export function Answer({ onSend, label, button, busy = false, tamil = false, long = false }: {
  onSend: (text: string) => void; label: string; button: string; busy?: boolean; tamil?: boolean; long?: boolean;
}) {
  const { t } = useProgress();
  const id = useId();
  const [text, setText] = useState("");
  const [lang, setLang] = useState<"en-IN" | "ta-IN">("en-IN");
  const browser = useMic((heard) => setText(heard));
  const recorder = useRecorder((heard) => setText((was) => (long && was ? `${was} ${heard}` : heard)));
  const server = useServerVoice() && recorder.supported;
  const mic = server ? recorder : browser;
  const working = server && recorder.working;
  // With server voice, Tamil and English can be mixed freely where the tutor is listening.
  const listen = () => (server ? void recorder.start(tamil ? undefined : "en") : browser.start(lang));
  const send = () => { const v = text.trim(); if (!v || busy || working || (server && mic.listening)) return; mic.stop(); onSend(v); setText(""); };
  return (
    <form className="answer" onSubmit={(e) => { e.preventDefault(); send(); }}>
      <label htmlFor={id}>{label}</label>
      <textarea id={id} rows={long ? 5 : 2} maxLength={1500} value={text} onChange={(e) => setText(e.target.value)}
        placeholder={mic.supported ? t("Tap the microphone, or type here", "மைக்கைத் தொடுங்கள், அல்லது இங்கே எழுதுங்கள்") : t("Type here", "இங்கே எழுதுங்கள்")}
        onKeyDown={(e) => { if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) { e.preventDefault(); send(); } }} />
      <div className="row">
        {mic.supported && (
          <button type="button" className={mic.listening ? "mic live" : "mic"} aria-pressed={mic.listening} disabled={working} onClick={() => (mic.listening ? mic.stop() : listen())}>
            <MicIcon />{working ? t("Writing it down…", "எழுதுகிறேன்…") : mic.listening ? t("Listening. Tap to stop", "கேட்கிறேன். நிறுத்தத் தொடுங்கள்") : t("Speak", "பேசுங்கள்")}
          </button>
        )}
        {mic.supported && tamil && !server && (
          <button type="button" className="quiet" disabled={mic.listening} onClick={() => setLang(lang === "en-IN" ? "ta-IN" : "en-IN")}>
            {lang === "en-IN" ? t("Mic: English", "மைக்: ஆங்கிலம்") : t("Mic: Tamil", "மைக்: தமிழ்")}
          </button>
        )}
        <button className="main" disabled={busy || working || (server && mic.listening) || !text.trim()}>{button}</button>
      </div>
      {mic.error && <p className="note" role="alert">{mic.error === "blocked"
        ? t("The microphone is blocked. Allow it in your browser's site settings, or type your answer.", "மைக்ரோஃபோன் தடுக்கப்பட்டுள்ளது. உலாவியின் அமைப்புகளில் அனுமதியுங்கள், அல்லது பதிலை எழுதுங்கள்.")
        : mic.error === "silent" ? t("I did not hear anything. Tap the microphone and try again.", "எதுவும் கேட்கவில்லை. மைக்கைத் தொட்டு மீண்டும் முயலுங்கள்.")
        : t("Speech recognition stopped. Check your internet and try again, or type your answer.", "பேச்சு அறிதல் நின்றுவிட்டது. இணையத்தைச் சரிபாருங்கள், அல்லது பதிலை எழுதுங்கள்.")}</p>}
    </form>
  );
}

export function Hear({ text, slow = false }: { text: string; slow?: boolean }) {
  const { t } = useProgress();
  return (
    <button type="button" className="hear" onClick={() => speak(text, "en-IN", slow ? 0.6 : 0.92)}>
      <svg viewBox="0 0 24 24" aria-hidden><path d="M4 10v4h4l5 4V6L8 10zM16 9a4 4 0 0 1 0 6" /></svg>
      {slow ? t("Slowly", "மெதுவாக") : t("Listen", "கேளுங்கள்")}<span className="sr"> {text}</span>
    </button>
  );
}
