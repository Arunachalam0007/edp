export type Slip = { said: string; better: string; why: string; whyTa: string };
type Rule = { re: RegExp; fix: (m: RegExpMatchArray) => string; why: string; whyTa: string };

const AGREE: Record<string, string> = { have: "has", "do not": "does not", "don't": "doesn't", go: "goes", want: "wants", like: "likes", work: "works", live: "lives", know: "knows", need: "needs" };
const BASE: Record<string, string> = { went: "go", came: "come", saw: "see", ate: "eat", bought: "buy", told: "tell", said: "say", took: "take", gave: "give", got: "get", knew: "know", made: "make", did: "do", had: "have", met: "meet" };

/** A short list of slips that are common when thinking in Tamil. It is not a full grammar checker. */
const RULES: Rule[] = [
  { re: /\b(i am|i'm) agree\b/i, fix: () => "I agree", why: "Agree is already a verb, so it does not need am.", whyTa: "agree ஒரு வினைச்சொல். am தேவையில்லை." },
  { re: /\b(i am|i'm) (knowing|wanting|liking|needing|understanding)\b/i, fix: (m) => `I ${m[2].toLowerCase().replace("liking", "like").replace(/ing$/, "")}`, why: "Know, want, like, need and understand do not take -ing here.", whyTa: "know, want, like, need, understand ஆகியவற்றுக்கு இங்கே -ing வராது." },
  { re: /(?<!\b(?:do|does|did|will|can|could|should|would|may|might|must|let|makes?|made|if only) )\b(he|she|it) (don't|do not|have|go|want|like|work|live|know|need)\b/i, fix: (m) => `${m[1]} ${AGREE[m[2].toLowerCase()]}`, why: "After he, she or it, the verb changes.", whyTa: "he, she, it வந்தால் வினைச்சொல் மாறும்." },
  { re: /\b(did not|didn't) (went|came|saw|ate|bought|told|said|took|gave|got|knew|made|did|had|met)\b/i, fix: (m) => `${m[1]} ${BASE[m[2].toLowerCase()]}`, why: "Did already shows the past, so the next verb stays plain.", whyTa: "did கடந்த காலத்தைக் காட்டிவிட்டது. அடுத்த வினைச்சொல் சாதாரண வடிவத்தில் வரும்." },
  { re: /\bdiscuss about\b/i, fix: () => "discuss", why: "Discuss goes straight to the topic, without about.", whyTa: "discuss உடன் about வராது." },
  { re: /\b(return|reply|revert) back\b/i, fix: (m) => m[1].toLowerCase() === "revert" ? "reply" : m[1], why: "Back is already inside the meaning.", whyTa: "back என்ற பொருள் அந்தச் சொல்லிலேயே இருக்கிறது." },
  { re: /\bmore (better|bigger|cheaper|easier|faster|taller|hotter|smaller)\b/i, fix: (m) => m[1], why: "Use -er or more, not both.", whyTa: "-er அல்லது more, இரண்டில் ஒன்று மட்டும்." },
  { re: /\bsince (one|two|three|four|five|six|seven|eight|nine|ten|\d+|many) (days?|weeks?|months?|years?|hours?)\b/i, fix: (m) => `for ${m[1]} ${m[2]}`, why: "Use for with a length of time and since with a starting point.", whyTa: "எவ்வளவு காலம் என்றால் for, எப்போதிலிருந்து என்றால் since." },
  { re: /(?<=^|[.!?]\s)[Mm]yself ([A-Z][a-z]+)\b/, fix: (m) => `I am ${m[1]}`, why: "To introduce yourself, say I am or my name is.", whyTa: "அறிமுகத்துக்கு I am அல்லது my name is என்று சொல்லுங்கள்." },
  { re: /\b(one of my) (friend|brother|sister|colleague|cousin)\b(?!s)/i, fix: (m) => `${m[1]} ${m[2]}s`, why: "One of my is followed by more than one person.", whyTa: "one of my பின்னால் பன்மை வரும்." },
  { re: /\bif (i|you|we|they|it|he|she) will\b/i, fix: (m) => `if ${m[1]}`, why: "Keep will out of the if half, and use the present there.", whyTa: "if பகுதியில் will வராது. நிகழ்காலம் பயன்படுத்துங்கள்." },
];

export function findSlips(text: string): Slip[] {
  const clean = text.replace(/[\u2018\u2019]/g, "'");
  return RULES.flatMap((r) => {
    const m = clean.match(r.re);
    return m ? [{ said: m[0], better: r.fix(m), why: r.why, whyTa: r.whyTa }] : [];
  });
}
