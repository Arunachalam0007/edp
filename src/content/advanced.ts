import type { Drill, Lesson, Question } from "./lessons";

/** cue = a short English nudge, because long ideas can be said in many ways. */
const d = (ta: string, cue: string, ...en: string[]): Drill => ({ ta, cue, en });
const q = (en: string, ta: string, starter: string, sample: string): Question => ({ en, ta, starter, sample });

export const ADVANCED: Lesson[] = [
  {
    id: "unreal", level: 4, title: "Imagine it differently", titleTa: "வேறு மாதிரி நடந்திருந்தால்",
    pattern: "If I had known, I would have come.",
    explain: "For a past that did not happen, use had in the if half and would have in the other. For an unreal present, use the past form and would: If I had time, I would help.",
    explainTa: "நடக்காத கடந்த காலத்துக்கு if பகுதியில் had, மறுபகுதியில் would have. இப்போது உண்மையில்லாத நிலைக்கு: If I had time, I would help.",
    examples: [
      { en: "If you had called me, I would have helped.", ta: "நீங்கள் என்னை அழைத்திருந்தால் உதவியிருப்பேன்." },
      { en: "If I were you, I would wait.", ta: "உங்கள் இடத்தில் நான் இருந்தால் காத்திருப்பேன்." },
    ],
    drills: [
      d("எனக்குத் தெரிந்திருந்தால் வந்திருப்பேன்.", "had known … would have", "If I had known, I would have come.", "I would have come if I had known."),
      d("நாம் சீக்கிரம் கிளம்பியிருந்தால் ரயிலைப் பிடித்திருப்போம்.", "had left … would have", "If we had left early, we would have caught the train.", "If we had left earlier, we would have caught the train.", "We would have caught the train if we had left early.", "We would have caught the train if we had left earlier."),
      d("உங்கள் இடத்தில் நான் இருந்தால் மன்னிப்புக் கேட்பேன்.", "If I were you", "If I were you, I would apologise.", "If I were you, I would apologize.", "If I were you, I would say sorry.", "I would apologise if I were you."),
      d("என்னிடம் அதிகப் பணம் இருந்தால் சொந்தத் தொழில் தொடங்குவேன்.", "had … would start", "If I had more money, I would start my own business.", "I would start my own business if I had more money.", "If I had more money, I would start a business."),
      d("அவர் கவனமாக இருந்திருந்தால் இது நடந்திருக்காது.", "had been … would not have", "If he had been careful, this would not have happened.", "If he had been more careful, this would not have happened.", "This would not have happened if he had been careful.", "This would not have happened if he had been more careful."),
      d("நீங்கள் என்ன செய்திருப்பீர்கள்?", "would … have", "What would you have done?"),
    ],
    questions: [
      q("What would you have studied if you had had a free choice?", "சுதந்திரமாகத் தேர்வு செய்திருந்தால் என்ன படித்திருப்பீர்கள்?", "If I had had a free choice, I would have …", "If I had had a free choice, I would have studied design, because I have always enjoyed drawing."),
      q("How would your town be different if you were in charge?", "நீங்கள் பொறுப்பில் இருந்தால் உங்கள் ஊர் எப்படி மாறும்?", "If I were in charge, …", "If I were in charge, there would be more trees and far fewer cars near the schools."),
    ],
    topic: { en: "Describe one decision that changed your life, and what would have happened otherwise.", ta: "உங்கள் வாழ்க்கையை மாற்றிய ஒரு முடிவையும், அதை எடுக்காவிட்டால் என்ன ஆகியிருக்கும் என்பதையும் சொல்லுங்கள்.", points: ["The choice you had", "Why you chose it", "What would have happened otherwise", "What you would do now"] },
  },
  {
    id: "reported", level: 4, title: "Pass on what was said", titleTa: "மற்றவர் சொன்னதைச் சொல்லுங்கள்",
    pattern: "She said that she was … · He asked whether …",
    explain: "When you report words later, the verb usually moves one step back: am becomes was, will becomes would. A reported question keeps normal word order: He asked where I lived.",
    explainTa: "ஒருவர் சொன்னதைப் பிறகு சொல்லும்போது வினைச்சொல் ஒரு படி பின்னால் போகும்: am → was, will → would. கேள்வியைச் சொல்லும்போது சாதாரண வரிசை: He asked where I lived.",
    examples: [
      { en: "She said that she would call later.", ta: "பிறகு அழைப்பதாக அவள் சொன்னாள்." },
      { en: "He asked where I worked.", ta: "நான் எங்கே வேலை செய்கிறேன் என்று அவர் கேட்டார்." },
    ],
    drills: [
      d("தான் சோர்வாக இருப்பதாக அவள் சொன்னாள்.", "said that she was", "She said that she was tired.", "She said she was tired."),
      d("நான் எங்கே வசிக்கிறேன் என்று அவர் கேட்டார்.", "asked where", "He asked where I lived.", "He asked me where I lived."),
      d("அறிக்கையை அனுப்புவதாக மேலாளர் சொன்னார்.", "said that … would", "The manager said that he would send the report.", "The manager said he would send the report.", "The manager said that she would send the report.", "The manager said she would send the report."),
      d("நான் தயாரா என்று அவர்கள் கேட்டார்கள்.", "asked whether", "They asked whether I was ready.", "They asked if I was ready.", "They asked me whether I was ready.", "They asked me if I was ready."),
      d("காத்திருக்கும்படி அவர் என்னிடம் சொன்னார்.", "told me to", "He told me to wait.", "She told me to wait.", "He asked me to wait."),
      d("தாமதிக்க வேண்டாம் என்று அவள் எங்களை எச்சரித்தாள்.", "warned us not to", "She warned us not to be late.", "She warned us not to delay."),
    ],
    questions: [
      q("What is the best advice anyone has given you?", "உங்களுக்கு யாராவது சொன்ன சிறந்த ஆலோசனை என்ன?", "My … told me that …", "My grandmother told me that I should never make a decision when I was angry."),
      q("Tell me about a phone call you had recently.", "சமீபத்திய தொலைபேசி உரையாடலைப் பற்றிச் சொல்லுங்கள்.", "She asked whether … and I said that …", "My cousin asked whether I was free on Sunday, and I said that I would check and let her know."),
    ],
    topic: { en: "Report a meeting to a colleague who missed it.", ta: "கூட்டத்துக்கு வராத சக ஊழியரிடம் அங்கே பேசியதைச் சொல்லுங்கள்.", points: ["Who spoke and what they said", "What somebody asked", "What was decided", "What your colleague was asked to do"] },
  },
  {
    id: "passive", level: 4, title: "Focus on the result", titleTa: "செய்தவரை விட முடிவைச் சொல்லுங்கள்",
    pattern: "The report was sent · It is being repaired",
    explain: "When the person does not matter, or you don't want to blame anyone, put the thing first: The file was deleted. It sounds professional, but use it with care, because it can also hide who is responsible.",
    explainTa: "யார் செய்தார் என்பது முக்கியமில்லை என்றால், அல்லது யாரையும் குறை சொல்ல விரும்பவில்லை என்றால், பொருளை முதலில் சொல்லுங்கள்: The file was deleted. யார் பொறுப்பு என்பதை இது மறைக்கவும் கூடும், அதனால் கவனமாகப் பயன்படுத்துங்கள்.",
    examples: [
      { en: "The meeting has been moved to Friday.", ta: "கூட்டம் வெள்ளிக்கிழமைக்கு மாற்றப்பட்டுள்ளது." },
      { en: "The road is being repaired.", ta: "சாலை சரிசெய்யப்பட்டு வருகிறது." },
    ],
    drills: [
      d("அறிக்கை நேற்று அனுப்பப்பட்டது.", "was sent", "The report was sent yesterday."),
      d("கூட்டம் தள்ளிவைக்கப்பட்டுள்ளது.", "has been", "The meeting has been postponed."),
      d("மின்தூக்கி சரிசெய்யப்பட்டு வருகிறது.", "is being", "The lift is being repaired.", "The elevator is being repaired.", "The lift is being fixed."),
      d("உங்கள் விண்ணப்பம் ஏற்றுக்கொள்ளப்பட்டுள்ளது.", "has been", "Your application has been accepted."),
      d("இந்த வேலை நாளைக்குள் முடிக்கப்பட வேண்டும்.", "must be … by", "This work must be finished by tomorrow.", "This work has to be finished by tomorrow.", "This work must be completed by tomorrow.", "This work should be finished by tomorrow."),
      d("எனக்கு அது பற்றித் தெரிவிக்கப்படவில்லை.", "was not told", "I was not told about it.", "I was not informed about it.", "I was not told about that."),
    ],
    questions: [
      q("How is your favourite dish made?", "உங்களுக்குப் பிடித்த உணவு எப்படிச் செய்யப்படுகிறது?", "First, the … is …", "First, the rice and lentils are soaked overnight. Then they are ground and left until morning."),
      q("A customer's order is late. Explain without blaming anyone.", "வாடிக்கையாளரின் பொருள் தாமதம். யாரையும் குறை சொல்லாமல் விளக்குங்கள்.", "Your order has been …", "Your order has been delayed because the wrong address was printed. It is being sent again today."),
    ],
    topic: { en: "Explain how something is made or how a process works at your job.", ta: "ஒரு பொருள் எப்படித் தயாரிக்கப்படுகிறது, அல்லது உங்கள் வேலையில் ஒரு செயல்முறை எப்படி நடக்கிறது என்று விளக்குங்கள்.", points: ["What is needed at the start", "What is done at each stage", "What is checked", "Where it is sent"] },
  },
  {
    id: "tact", level: 4, title: "Say difficult things gently", titleTa: "கடினமானதை மென்மையாகச் சொல்லுங்கள்",
    pattern: "I'm afraid … · I was wondering if …",
    explain: "At work, a small step back sounds more respectful. Use I'm afraid for bad news, I was wondering if for a big request, and would it be possible to when the answer may be no.",
    explainTa: "அலுவலகத்தில் சற்று மென்மையாகச் சொல்வது மரியாதை. மோசமான செய்திக்கு I'm afraid, பெரிய வேண்டுகோளுக்கு I was wondering if, மறுக்கப்படலாம் என்றால் would it be possible to.",
    examples: [
      { en: "I'm afraid we can't accept this price.", ta: "மன்னிக்கவும், இந்த விலையை ஏற்க முடியாது." },
      { en: "I was wondering if you could review my draft.", ta: "என் வரைவைப் பார்க்க முடியுமா என்று கேட்க நினைத்தேன்." },
    ],
    drills: [
      d("மன்னிக்கவும், அது சாத்தியமில்லை.", "I'm afraid", "I am afraid that is not possible.", "I am afraid it is not possible.", "I am afraid that it is not possible."),
      d("நீங்கள் எனக்கு உதவ முடியுமா என்று கேட்க நினைத்தேன்.", "I was wondering if", "I was wondering if you could help me.", "I was wondering whether you could help me."),
      d("கூட்டத்தை மாற்ற இயலுமா?", "Would it be possible to", "Would it be possible to move the meeting?", "Would it be possible to change the meeting?", "Would it be possible to reschedule the meeting?"),
      d("நான் அதை வேறு விதமாகப் பார்க்கிறேன்.", "see it", "I see it differently.", "I see that differently.", "I see it a little differently."),
      d("நீங்கள் அதை மீண்டும் சரிபார்த்தால் நல்லது.", "It might be better to", "It might be better to check it again.", "It might be better to check that again.", "It might be good to check it again."),
      d("உங்களைத் தொந்தரவு செய்ததற்கு மன்னிக்கவும்.", "Sorry to", "Sorry to bother you.", "I am sorry to bother you.", "Sorry to disturb you.", "I am sorry to disturb you.", "I am sorry for disturbing you."),
    ],
    questions: [
      q("A colleague's idea will not work. What do you say?", "சக ஊழியரின் யோசனை பலிக்காது. என்ன சொல்வீர்கள்?", "I like …, but I'm a little worried that …", "I like the idea, but I'm a little worried that we don't have enough people to do it on time."),
      q("Ask your manager for a week off in the busy season.", "வேலை அதிகமான நேரத்தில் ஒரு வாரம் விடுப்பு கேளுங்கள்.", "I was wondering if it would be possible to …", "I was wondering if it would be possible to take a week off in March. I can finish the audit before I go."),
    ],
    topic: { en: "You must tell a long-standing client that prices are going up.", ta: "நீண்ட நாள் வாடிக்கையாளரிடம் விலை உயர்வைச் சொல்ல வேண்டும்.", points: ["Thank them first", "Give the news clearly", "Explain the reason", "Offer something helpful"] },
  },
  {
    id: "linking", level: 4, title: "Join ideas smoothly", titleTa: "கருத்துகளை அழகாக இணையுங்கள்",
    pattern: "the person who … · which means that …",
    explain: "Tamil puts the description before the noun: நேற்று வந்த மனிதர். English puts it after: the man who came yesterday. Use who for people, which or that for things, and where for places.",
    explainTa: "தமிழில் விளக்கம் பெயருக்கு முன்னால் வரும்: நேற்று வந்த மனிதர். ஆங்கிலத்தில் பின்னால் வரும்: the man who came yesterday. மனிதர்களுக்கு who, பொருட்களுக்கு which அல்லது that, இடங்களுக்கு where.",
    examples: [
      { en: "The woman who called you is my aunt.", ta: "உங்களை அழைத்த பெண் என் அத்தை." },
      { en: "The bus was late, which means that I missed the start.", ta: "பேருந்து தாமதம், அதனால் தொடக்கத்தைத் தவறவிட்டேன்." },
    ],
    drills: [
      d("நேற்று வந்த மனிதர் என் மாமா.", "the man who", "The man who came yesterday is my uncle.", "The man that came yesterday is my uncle."),
      d("நான் வாங்கிய புத்தகம் மிகவும் சுவாரஸ்யமானது.", "the book", "The book I bought is very interesting.", "The book that I bought is very interesting.", "The book which I bought is very interesting."),
      d("நான் பிறந்த ஊர் மிகவும் சிறியது.", "where", "The town where I was born is very small.", "The village where I was born is very small.", "The place where I was born is very small."),
      d("தமிழ் பேசும் ஒருவர் எங்களுக்குத் தேவை.", "someone who", "We need someone who speaks Tamil.", "We need a person who speaks Tamil.", "We need someone who can speak Tamil."),
      d("நீங்கள் சொன்னது உண்மை.", "what", "What you said is true.", "What you said was true."),
      d("இதனால்தான் நான் வேலையை விட்டேன்.", "This is why", "This is why I left the job.", "This is why I left my job.", "That is why I left the job.", "That is why I left my job.", "This is why I quit my job."),
    ],
    questions: [
      q("Describe a person who has influenced you.", "உங்களைப் பாதித்த ஒருவரைப் பற்றிச் சொல்லுங்கள்.", "… is someone who …", "My maths teacher is someone who never gave up on a student, which is why I still visit her."),
      q("Describe the kind of workplace that suits you.", "உங்களுக்கு ஏற்ற பணியிடத்தை விவரியுங்கள்.", "I like a place where …", "I like a place where people ask questions and where mistakes are discussed openly."),
    ],
    topic: { en: "Describe the place where you grew up to someone who has never seen India.", ta: "இந்தியாவைப் பார்த்திராத ஒருவரிடம் நீங்கள் வளர்ந்த இடத்தை விவரியுங்கள்.", points: ["The street where you lived", "A person whom everyone knew", "Something that has changed", "A smell or sound that you remember"] },
  },
  {
    id: "deduce", level: 4, title: "Guess, regret and conclude", titleTa: "ஊகம், வருத்தம், முடிவு",
    pattern: "must have · might have · should have",
    explain: "Must have shows you are almost certain, might have shows it is possible, and should have shows regret or blame. The next word is always the past participle: gone, seen, forgotten.",
    explainTa: "must have ஏறக்குறைய உறுதி, might have இருக்கலாம், should have செய்திருக்க வேண்டும் என்ற வருத்தம். அடுத்து gone, seen, forgotten போன்ற வடிவம் வரும்.",
    examples: [
      { en: "She must have forgotten.", ta: "அவள் மறந்திருக்க வேண்டும்." },
      { en: "I should have asked earlier.", ta: "நான் முன்பே கேட்டிருக்க வேண்டும்." },
    ],
    drills: [
      d("நான் முன்பே சொல்லியிருக்க வேண்டும்.", "should have", "I should have told you earlier.", "I should have said it earlier.", "I should have said so earlier."),
      d("அவர் ரயிலைத் தவறவிட்டிருக்கலாம்.", "might have", "He might have missed the train.", "He may have missed the train.", "He could have missed the train."),
      d("அது கடினமாக இருந்திருக்க வேண்டும்.", "must have been", "It must have been difficult.", "That must have been difficult.", "It must have been hard.", "That must have been hard."),
      d("நீங்கள் அதைச் செய்திருக்கக் கூடாது.", "should not have", "You should not have done that.", "You should not have done it."),
      d("அவள் அதைப் பார்த்திருக்க முடியாது.", "can't have", "She can not have seen it.", "She could not have seen it.", "She can not have seen that.", "She could not have seen that."),
      d("யாரோ கதவைத் திறந்து வைத்திருக்க வேண்டும்.", "must have left", "Someone must have left the door open.", "Somebody must have left the door open."),
    ],
    questions: [
      q("A friend is an hour late and not answering. What might have happened?", "நண்பர் ஒரு மணி நேரம் தாமதம், அழைப்பை எடுக்கவில்லை. என்ன நடந்திருக்கலாம்?", "They might have …", "They might have got stuck in traffic, or their phone must have run out of charge."),
      q("What is something you should have done differently this year?", "இந்த ஆண்டு எதை வேறு மாதிரி செய்திருக்க வேண்டும்?", "I should have …", "I should have started saving earlier, but I have learned from it."),
    ],
    topic: { en: "A project at work failed. Discuss what went wrong, calmly.", ta: "அலுவலகத் திட்டம் ஒன்று தோல்வியடைந்தது. என்ன தவறு நடந்தது என்று அமைதியாகப் பேசுங்கள்.", points: ["What must have caused it", "What might have helped", "What the team should have done", "What you will do next time"] },
  },
  {
    id: "argue", level: 4, title: "Argue both sides", titleTa: "இரு பக்கமும் வாதிடுங்கள்",
    pattern: "Although … · Despite … · Even so, …",
    explain: "Although is followed by a full sentence, despite by a noun or an -ing word. Don't add but after although: one of them is enough.",
    explainTa: "although பின்னால் முழு வாக்கியம், despite பின்னால் பெயர்ச்சொல் அல்லது -ing வரும். although உடன் but சேர்க்க வேண்டாம், ஒன்று போதும்.",
    examples: [
      { en: "Although it was raining, we went out.", ta: "மழை பெய்தாலும் நாங்கள் வெளியே சென்றோம்." },
      { en: "Despite the rain, we went out.", ta: "மழையையும் மீறி நாங்கள் வெளியே சென்றோம்." },
    ],
    drills: [
      d("விலை அதிகமாக இருந்தாலும் இது பயனுள்ளது.", "Although", "Although it is expensive, it is useful.", "Although this is expensive, it is useful.", "It is useful although it is expensive."),
      d("மழையையும் மீறி அவர்கள் விளையாடினார்கள்.", "Despite", "Despite the rain, they played.", "They played despite the rain.", "In spite of the rain, they played."),
      d("உங்கள் கருத்து புரிகிறது, ஆனால் நான் முழுமையாக உடன்படவில்லை.", "point … completely", "I understand your point, but I do not completely agree.", "I see your point, but I do not completely agree.", "I understand your point, but I do not fully agree.", "I see your point, but I do not fully agree."),
      d("நன்மைகள் தீமைகளை விட அதிகம்.", "outweigh", "The advantages outweigh the disadvantages.", "The benefits outweigh the disadvantages."),
      d("இது எதைப் பொறுத்தது என்றால், நமக்கு எவ்வளவு நேரம் இருக்கிறது என்பதே.", "It depends on", "It depends on how much time we have.", "This depends on how much time we have."),
      d("அதற்கு ஆதாரம் இல்லை.", "evidence", "There is no evidence for that.", "There is no evidence for it.", "There is no evidence of that."),
    ],
    questions: [
      q("Should exams be replaced by projects?", "தேர்வுகளுக்குப் பதிலாகச் செயல்திட்டங்கள் வேண்டுமா?", "Although exams …, …", "Although exams are fair in some ways, projects show how well a student can use knowledge."),
      q("Argue against something you actually like.", "உங்களுக்குப் பிடித்த ஒன்றுக்கு எதிராக வாதிடுங்கள்.", "Despite …, I have to admit that …", "Despite my love of cricket, I have to admit that it gets far more money than other sports."),
    ],
    topic: { en: "Does technology bring families closer or push them apart?", ta: "தொழில்நுட்பம் குடும்பங்களை நெருங்கச் செய்கிறதா, பிரிக்கிறதா?", points: ["The case for", "The case against", "An example from your life", "Where you stand, and why"] },
  },
  {
    id: "present", level: 4, title: "Hold a room", titleTa: "கவனத்தை ஈர்த்துப் பேசுங்கள்",
    pattern: "What matters most is … · That brings me to …",
    explain: "Strong speakers tell listeners where they are going. Start a key point with What matters most is, move on with That brings me to, and finish with one clear request.",
    explainTa: "நல்ல பேச்சாளர் எங்கே போகிறோம் என்று முன்கூட்டியே சொல்வார். முக்கியக் கருத்துக்கு What matters most is, அடுத்ததற்கு That brings me to, முடிவில் தெளிவான ஒரு வேண்டுகோள்.",
    examples: [
      { en: "What we need is more time, not more people.", ta: "நமக்குத் தேவை அதிக நேரம், அதிக ஆட்கள் அல்ல." },
      { en: "That brings me to my second point.", ta: "இது என் இரண்டாவது கருத்துக்கு அழைத்துச் செல்கிறது." },
    ],
    drills: [
      d("மிக முக்கியமானது நம்பிக்கை.", "What matters most", "What matters most is trust.", "What matters the most is trust."),
      d("நமக்குத் தேவை தெளிவான திட்டம்.", "What we need", "What we need is a clear plan."),
      d("ஒரு உதாரணத்துடன் தொடங்குகிறேன்.", "Let me", "Let me start with an example.", "Let me begin with an example.", "I will start with an example.", "I will begin with an example."),
      d("இது என் கடைசிக் கருத்துக்கு அழைத்துச் செல்கிறது.", "brings me to", "This brings me to my last point.", "That brings me to my last point.", "This brings me to my final point.", "That brings me to my final point."),
      d("சுருக்கமாகச் சொன்னால், நாம் இப்போதே தொடங்க வேண்டும்.", "To sum up", "To sum up, we need to start now.", "To sum up, we should start now.", "To sum up, we must start now.", "To sum up, we have to start now.", "In short, we need to start now."),
      d("அது நல்ல கேள்வி, அதற்குப் பிறகு வருகிறேன்.", "come back to", "That is a good question, and I will come back to it.", "That is a good question. I will come back to it.", "That is a good question. I will come back to that.", "That is a good question, I will come back to it later."),
    ],
    questions: [
      q("Open a one-minute talk about your work or studies.", "உங்கள் வேலை அல்லது படிப்பு பற்றிய ஒரு நிமிடப் பேச்சைத் தொடங்குங்கள்.", "Let me start with a question: …", "Let me start with a question: how many times did you wait in a queue this week? My work is about ending that wait."),
      q("Someone asks a question that you cannot answer. What do you say?", "பதில் தெரியாத கேள்வி வருகிறது. என்ன சொல்வீர்கள்?", "That's a good question. …", "That's a good question. I don't have the figure with me, but I will send it to you this evening."),
    ],
    topic: { en: "Give a two-minute talk that persuades your team to try something new.", ta: "புதிய ஒன்றை முயலும்படி உங்கள் குழுவைச் சம்மதிக்க வைக்கும் இரண்டு நிமிடப் பேச்சு.", points: ["A strong opening", "What matters most", "An honest risk", "One clear request at the end"] },
  },
];

export const ADVANCED_CHECK: Drill[] = [
  d("நீங்கள் அழைத்திருந்தால் நான் வந்திருப்பேன்.", "had called … would have", "If you had called, I would have come.", "If you had called me, I would have come.", "I would have come if you had called.", "I would have come if you had called me."),
  d("நேற்று வந்த பெண் என் ஆசிரியர்.", "the woman who", "The woman who came yesterday is my teacher.", "The lady who came yesterday is my teacher.", "The woman that came yesterday is my teacher."),
];
