export type Word = { en: string; ta: string; eg: string };
export type WordSet = { id: string; title: string; titleTa: string; words: Word[] };
const w = (en: string, ta: string, eg: string): Word => ({ en, ta, eg });

export const WORD_SETS: WordSet[] = [
  { id: "work", title: "At work", titleTa: "அலுவலகத்தில்", words: [
    w("deadline", "கடைசி தேதி", "The deadline is Friday."), w("colleague", "சக ஊழியர்", "My colleague sits next to me."),
    w("postpone", "தள்ளிவை", "Can we postpone the meeting?"), w("responsible", "பொறுப்பான", "I am responsible for the accounts."),
    w("improve", "மேம்படுத்து", "I want to improve my English."), w("salary", "சம்பளம்", "My salary comes on the first."),
    w("experience", "அனுபவம்", "She has five years of experience."), w("apply", "விண்ணப்பி", "I applied for two jobs."),
  ] },
  { id: "travel", title: "On the move", titleTa: "பயணத்தில்", words: [
    w("platform", "நடைமேடை", "The train is on platform four."), w("delay", "தாமதம்", "There is a delay of one hour."),
    w("luggage", "பயணப் பைகள்", "My luggage is heavy."), w("opposite", "எதிரே", "The bank is opposite the school."),
    w("nearby", "அருகில்", "Is there a hotel nearby?"), w("change", "சில்லறை", "Do you have change for five hundred?"),
    w("arrive", "வந்து சேர்", "We arrive at seven."), w("journey", "பயணம்", "It was a long journey."),
  ] },
  { id: "feelings", title: "How you feel", titleTa: "உணர்வுகள்", words: [
    w("nervous", "பதற்றமான", "I feel nervous before exams."), w("proud", "பெருமையான", "I am proud of my daughter."),
    w("bored", "சலிப்படைந்த", "The children are bored."), w("confident", "தன்னம்பிக்கையுள்ள", "I feel confident today."),
    w("disappointed", "ஏமாற்றமடைந்த", "He was disappointed with the result."), w("grateful", "நன்றியுள்ள", "I am grateful for your help."),
    w("worried", "கவலையான", "Are you worried about something?"), w("relaxed", "இளைப்பாறிய", "I feel relaxed near the sea."),
  ] },
  { id: "health", title: "Health", titleTa: "உடல்நலம்", words: [
    w("fever", "காய்ச்சல்", "He has a high fever."), w("cough", "இருமல்", "This cough will not stop."),
    w("dizzy", "தலைச்சுற்றலான", "I feel dizzy in the sun."), w("appointment", "முன்பதிவு", "I have an appointment at ten."),
    w("prescription", "மருந்துச் சீட்டு", "Show the prescription at the shop."), w("injury", "காயம்", "It is a small injury."),
    w("recover", "குணமடை", "She recovered in a week."), w("healthy", "ஆரோக்கியமான", "Walking keeps you healthy."),
  ] },
  { id: "money", title: "Money", titleTa: "பணம்", words: [
    w("receipt", "ரசீது", "Please give me a receipt."), w("borrow", "கடன் வாங்கு", "May I borrow your umbrella?"),
    w("lend", "கடன் கொடு", "Can you lend me fifty rupees?"), w("afford", "வாங்க இயலு", "I cannot afford a car now."),
    w("savings", "சேமிப்பு", "I keep my savings in the bank."), w("discount", "தள்ளுபடி", "Is there a discount today?"),
    w("expensive", "விலை உயர்ந்த", "Gold is expensive."), w("spend", "செலவழி", "We spend too much on food."),
  ] },
  { id: "home", title: "At home", titleTa: "வீட்டில்", words: [
    w("tidy", "நேர்த்தியான", "Keep your room tidy."), w("repair", "பழுது பார்", "He can repair the fan."),
    w("leak", "கசிவு", "There is a leak in the kitchen."), w("neighbour", "பக்கத்து வீட்டுக்காரர்", "Our neighbour is very kind."),
    w("chores", "வீட்டு வேலைகள்", "We share the chores."), w("guest", "விருந்தாளி", "Guests are coming tonight."),
    w("rent", "வாடகை", "The rent is due tomorrow."), w("switch off", "அணை", "Please switch off the light."),
  ] },
];
