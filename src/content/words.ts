export type Word = { en: string; ta: string; eg: string };
export type WordSet = { id: string; title: string; titleTa: string; advanced?: boolean; words: Word[] };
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
    w("worried", "கவலையான", "Are you worried about something?"), w("relaxed", "நிதானமான", "I feel relaxed near the sea."),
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
  { id: "meetings", advanced: true, title: "Advanced: in meetings", titleTa: "மேம்பட்டது: கூட்டங்களில்", words: [
    w("follow up", "தொடர்ந்து விசாரி", "I'll follow up with the supplier tomorrow."), w("on the same page", "ஒரே புரிதலுடன்", "Let's make sure we are on the same page."),
    w("bring up", "பேச்சில் எழுப்பு", "May I bring up one more issue?"), w("put off", "தள்ளிப்போடு", "We can't put off this decision any longer."),
    w("in the long run", "நீண்ட காலத்தில்", "It will save money in the long run."), w("trade-off", "ஒன்றைப் பெற மற்றொன்றை விட்டுக்கொடுத்தல்", "There is a trade-off between speed and quality."),
    w("feasible", "நடைமுறையில் சாத்தியமான", "Is the plan feasible with four people?"), w("bottleneck", "வேலையைத் தாமதிக்கும் இடம்", "Approval is the bottleneck in this process."),
  ] },
  { id: "precise", advanced: true, title: "Advanced: precise words", titleTa: "மேம்பட்டது: துல்லியமான சொற்கள்", words: [
    w("reluctant", "தயக்கமுள்ள", "She was reluctant to give her opinion."), w("thorough", "முழுமையான, கவனமான", "He gave a thorough explanation."),
    w("inevitable", "தவிர்க்க முடியாத", "Some delay is inevitable."), w("subtle", "நுட்பமான", "There is a subtle difference between the two."),
    w("overwhelmed", "சமாளிக்க முடியாமல் திணறும்", "I felt overwhelmed in my first week."), w("plausible", "நம்பத்தகுந்த", "That is a plausible reason."),
    w("resilient", "மீண்டு வரும் திறனுள்ள", "Small shops have been surprisingly resilient."), w("ambiguous", "இரு பொருள் தரும்", "The last line of the contract is ambiguous."),
  ] },
  { id: "idioms", advanced: true, title: "Advanced: everyday idioms", titleTa: "மேம்பட்டது: அன்றாட மரபுத்தொடர்கள்", words: [
    w("a blessing in disguise", "தீமை போல் வந்த நன்மை", "Losing that job was a blessing in disguise."), w("cut corners", "தரத்தைக் குறைத்து வேலையை முடி", "They cut corners, and the roof leaked."),
    w("get the hang of", "செய்யும் முறை பிடிபடு", "You'll get the hang of it in a week."), w("once in a blue moon", "எப்போதாவது ஒருமுறை", "We eat out once in a blue moon."),
    w("call it a day", "இன்றைக்குப் போதும் என்று முடி", "It's nine o'clock. Let's call it a day."), w("the last straw", "பொறுமையின் எல்லை", "The third delay was the last straw."),
    w("think outside the box", "புதிய கோணத்தில் யோசி", "We need people who think outside the box."), w("up in the air", "இன்னும் முடிவாகாத", "Our travel plans are still up in the air."),
  ] },
];
