import { ADVANCED, ADVANCED_CHECK } from "./advanced";

export type Level = 1 | 2 | 3 | 4;
export const LEVELS: Level[] = [1, 2, 3, 4];
/** ta = the Tamil line, en = accepted English answers, the first is the one shown. */
export type Drill = { ta: string; en: string[]; cue?: string };
export type Question = { en: string; ta: string; starter: string; sample: string };
export type Lesson = {
  id: string;
  level: Level;
  title: string;
  titleTa: string;
  pattern: string;
  explain: string;
  explainTa: string;
  examples: { en: string; ta: string }[];
  drills: Drill[];
  questions: Question[];
  topic: { en: string; ta: string; points: string[] };
};

const d = (ta: string, ...en: string[]): Drill => ({ ta, en });
const q = (en: string, ta: string, starter: string, sample: string): Question => ({ en, ta, starter, sample });

export const LESSONS: Lesson[] = [
  {
    id: "hello", level: 1, title: "Say who you are", titleTa: "உங்களை அறிமுகப்படுத்துங்கள்",
    pattern: "I am … · She is … · We are …",
    explain: "Tamil can say \"நான் ஆசிரியர்\" with no verb. English always needs am, is or are in the middle.",
    explainTa: "தமிழில் \"நான் ஆசிரியர்\" என்று வினைச்சொல் இல்லாமல் சொல்லலாம். ஆங்கிலத்தில் நடுவில் am, is அல்லது are கட்டாயம் வேண்டும்.",
    examples: [
      { en: "I am a teacher.", ta: "நான் ஆசிரியர்." },
      { en: "She is from Madurai.", ta: "அவள் மதுரையைச் சேர்ந்தவள்." },
    ],
    drills: [
      d("நான் ஒரு மாணவன்.", "I am a student."),
      d("நான் சேலத்தைச் சேர்ந்தவன்.", "I am from Salem.", "I come from Salem."),
      d("அவர் என் அண்ணன்.", "He is my elder brother.", "He is my older brother.", "He is my brother."),
      d("நாங்கள் தயாராக இருக்கிறோம்.", "We are ready."),
      d("அவள் சோர்வாக இருக்கிறாள்.", "She is tired."),
      d("அவர்கள் என் நண்பர்கள்.", "They are my friends."),
    ],
    questions: [
      q("What is your name, and where are you from?", "உங்கள் பெயர் என்ன, எந்த ஊர்?", "My name is … and I am from …", "My name is Kavya and I am from Erode."),
      q("What do you do?", "நீங்கள் என்ன செய்கிறீர்கள்?", "I am a …", "I am a nurse in a small hospital."),
    ],
    topic: { en: "Introduce yourself to a new neighbour.", ta: "புதிய பக்கத்து வீட்டுக்காரரிடம் உங்களை அறிமுகப்படுத்துங்கள்.", points: ["Your name", "Your town", "Your work or studies", "Your family"] },
  },
  {
    id: "routine", level: 1, title: "Talk about your day", titleTa: "உங்கள் நாளைப் பற்றிச் சொல்லுங்கள்",
    pattern: "I wake up … · He wakes up …",
    explain: "Use the plain verb for habits. After he, she or it, add -s: he works, she goes.",
    explainTa: "தினமும் செய்யும் வேலைகளுக்கு வினைச்சொல்லை அப்படியே பயன்படுத்துங்கள். he, she, it வந்தால் -s சேர்க்க வேண்டும்: he works, she goes.",
    examples: [
      { en: "I drink coffee at six.", ta: "நான் ஆறு மணிக்குக் காபி குடிப்பேன்." },
      { en: "My mother drinks tea.", ta: "என் அம்மா தேநீர் குடிப்பார்." },
    ],
    drills: [
      d("நான் தினமும் ஆறு மணிக்கு எழுகிறேன்.", "I wake up at six every day.", "I get up at six every day.", "Every day I wake up at six."),
      d("அவர் வங்கியில் வேலை செய்கிறார்.", "He works in a bank.", "He works at a bank."),
      d("நாங்கள் ஒன்பது மணிக்குச் சாப்பிடுகிறோம்.", "We eat at nine.", "We eat at nine o'clock."),
      d("அவள் பேருந்தில் கல்லூரிக்குச் செல்கிறாள்.", "She goes to college by bus."),
      d("எனக்குக் காபி பிடிக்காது.", "I do not like coffee."),
      d("அவர் இறைச்சி சாப்பிட மாட்டார்.", "He does not eat meat."),
    ],
    questions: [
      q("What do you do in the morning?", "காலையில் என்ன செய்வீர்கள்?", "In the morning I …", "In the morning I wake up early, make tea and read the news."),
      q("What does someone in your family do every day?", "உங்கள் வீட்டில் ஒருவர் தினமும் என்ன செய்கிறார்?", "My father …", "My father waters the plants every evening."),
    ],
    topic: { en: "Describe a normal working day, from morning to night.", ta: "காலை முதல் இரவு வரை உங்கள் வழக்கமான நாளை விவரியுங்கள்.", points: ["When you wake up", "How you travel", "What you eat", "How you relax"] },
  },
  {
    id: "asking", level: 1, title: "Ask a question", titleTa: "கேள்வி கேளுங்கள்",
    pattern: "Do you …? · Where does she …?",
    explain: "Tamil adds -ஆ at the end. English puts do or does before the person: Do you know?",
    explainTa: "தமிழில் கடைசியில் -ஆ சேர்ப்போம். ஆங்கிலத்தில் ஆளுக்கு முன்னால் do அல்லது does வரும்: Do you know?",
    examples: [
      { en: "Do you speak Tamil?", ta: "நீங்கள் தமிழ் பேசுவீர்களா?" },
      { en: "Where does he live?", ta: "அவர் எங்கே வசிக்கிறார்?" },
    ],
    drills: [
      d("உங்களுக்குத் தேநீர் வேண்டுமா?", "Do you want tea?", "Do you want some tea?", "Would you like some tea?"),
      d("அவள் இங்கே வேலை செய்கிறாளா?", "Does she work here?"),
      d("நீங்கள் எங்கே வசிக்கிறீர்கள்?", "Where do you live?"),
      d("பேருந்து எப்போது வரும்?", "When does the bus come?", "When will the bus come?"),
      d("இதன் விலை எவ்வளவு?", "How much does this cost?", "How much is this?", "What is the price of this?"),
      d("அவர்களுக்கு வழி தெரியுமா?", "Do they know the way?"),
    ],
    questions: [
      q("Ask me two questions about my work.", "என் வேலையைப் பற்றி இரண்டு கேள்விகள் கேளுங்கள்.", "Where do you …?", "Where do you work? Do you like your job?"),
      q("You are at a bus stop. What do you ask?", "பேருந்து நிறுத்தத்தில் என்ன கேட்பீர்கள்?", "Does this bus …?", "Does this bus go to the railway station?"),
    ],
    topic: { en: "You meet a new colleague. Ask as many questions as you can.", ta: "புதிய சக ஊழியரைச் சந்திக்கிறீர்கள். முடிந்த அளவு கேள்விகள் கேளுங்கள்.", points: ["Where they live", "How they travel", "What food they like", "When they start work"] },
  },
  {
    id: "now", level: 1, title: "Say what is happening now", titleTa: "இப்போது நடப்பதைச் சொல்லுங்கள்",
    pattern: "I am cooking · They are waiting",
    explain: "For something in progress, use am, is or are with -ing. Do not use -ing with know, want, like or need.",
    explainTa: "இப்போது நடந்துகொண்டிருக்கும் செயலுக்கு am, is, are உடன் -ing சேருங்கள். know, want, like, need ஆகியவற்றுடன் -ing வராது.",
    examples: [
      { en: "I am cooking now.", ta: "நான் இப்போது சமைத்துக்கொண்டிருக்கிறேன்." },
      { en: "I know the answer.", ta: "எனக்கு விடை தெரியும்." },
    ],
    drills: [
      d("மழை பெய்துகொண்டிருக்கிறது.", "It is raining."),
      d("நான் உங்களுக்காகக் காத்திருக்கிறேன்.", "I am waiting for you."),
      d("அவர்கள் தொலைக்காட்சி பார்த்துக்கொண்டிருக்கிறார்கள்.", "They are watching television.", "They are watching TV."),
      d("குழந்தை தூங்கிக்கொண்டிருக்கிறது.", "The baby is sleeping.", "The child is sleeping."),
      d("எனக்கு உதவி வேண்டும்.", "I need help.", "I need some help.", "I want help."),
      d("நீங்கள் என்ன செய்துகொண்டிருக்கிறீர்கள்?", "What are you doing?"),
    ],
    questions: [
      q("What are you doing right now?", "இப்போது என்ன செய்துகொண்டிருக்கிறீர்கள்?", "Right now I am …", "Right now I am sitting at home and practising English."),
      q("Look around. What are other people doing?", "சுற்றிப் பாருங்கள். மற்றவர்கள் என்ன செய்கிறார்கள்?", "My … is …", "My sister is talking on the phone."),
    ],
    topic: { en: "You are on a video call from a busy market. Describe what you see.", ta: "பரபரப்பான சந்தையிலிருந்து வீடியோ அழைப்பில் பேசுகிறீர்கள். பார்ப்பதை விவரியுங்கள்.", points: ["What people are buying", "What sellers are shouting", "What the weather is doing"] },
  },
  {
    id: "yesterday", level: 2, title: "Tell me about yesterday", titleTa: "நேற்று நடந்ததைச் சொல்லுங்கள்",
    pattern: "I went … · I did not go …",
    explain: "Use the past form once. After did or did not, the verb goes back to its plain form: I did not go.",
    explainTa: "கடந்த கால வடிவத்தை ஒருமுறை மட்டும் பயன்படுத்துங்கள். did அல்லது did not வந்தால் வினைச்சொல் சாதாரண வடிவத்துக்குத் திரும்பும்: I did not go.",
    examples: [
      { en: "I met Ravi yesterday.", ta: "நேற்று நான் ரவியைச் சந்தித்தேன்." },
      { en: "I did not meet Ravi.", ta: "நான் ரவியைச் சந்திக்கவில்லை." },
    ],
    drills: [
      d("நேற்று நான் கோயிலுக்குச் சென்றேன்.", "I went to the temple yesterday.", "Yesterday I went to the temple."),
      d("அவள் புதிய தொலைபேசி வாங்கினாள்.", "She bought a new phone."),
      d("நாங்கள் படம் பார்க்கவில்லை.", "We did not watch the movie.", "We did not see the movie.", "We did not watch the film.", "We did not watch a movie."),
      d("நீங்கள் சாப்பிட்டீர்களா?", "Did you eat?", "Have you eaten?"),
      d("ரயில் தாமதமாக வந்தது.", "The train came late.", "The train arrived late.", "The train was late."),
      d("அவர் என்னிடம் எதுவும் சொல்லவில்லை.", "He did not tell me anything.", "He did not say anything to me."),
    ],
    questions: [
      q("What did you do last Sunday?", "போன ஞாயிற்றுக்கிழமை என்ன செய்தீர்கள்?", "Last Sunday I …", "Last Sunday I visited my aunt and we cooked lunch together."),
      q("What did you not finish yesterday?", "நேற்று எதை முடிக்கவில்லை?", "I did not …", "I did not finish my report because the power went off."),
    ],
    topic: { en: "Tell the story of a journey that went wrong.", ta: "தவறாகப் போன ஒரு பயணத்தின் கதையைச் சொல்லுங்கள்.", points: ["Where you went", "What happened first", "What went wrong", "How it ended"] },
  },
  {
    id: "plans", level: 2, title: "Make a plan", titleTa: "திட்டம் போடுங்கள்",
    pattern: "I am going to … · I will …",
    explain: "Use going to for a plan you already have. Use will for a promise or a decision you make as you speak.",
    explainTa: "ஏற்கனவே முடிவு செய்த திட்டத்துக்கு going to. பேசும்போதே எடுக்கும் முடிவுக்கும் வாக்குறுதிக்கும் will.",
    examples: [
      { en: "I am going to visit Ooty in May.", ta: "மே மாதம் ஊட்டிக்குப் போகப் போகிறேன்." },
      { en: "Wait, I will help you.", ta: "இருங்கள், நான் உதவுகிறேன்." },
    ],
    drills: [
      d("நான் நாளை உங்களை அழைக்கிறேன்.", "I will call you tomorrow.", "Tomorrow I will call you."),
      d("நாங்கள் புதிய வீடு வாங்கப் போகிறோம்.", "We are going to buy a new house."),
      d("அவள் அடுத்த வாரம் வருவாள்.", "She will come next week.", "She is coming next week.", "She is going to come next week."),
      d("நான் தாமதமாக வர மாட்டேன்.", "I will not be late.", "I will not come late."),
      d("நீங்கள் என்ன செய்யப் போகிறீர்கள்?", "What are you going to do?", "What will you do?"),
      d("இன்று மழை பெய்யப் போகிறது.", "It is going to rain today.", "It will rain today."),
    ],
    questions: [
      q("What are you going to do this weekend?", "இந்த வார இறுதியில் என்ன செய்யப் போகிறீர்கள்?", "This weekend I am going to …", "This weekend I am going to clean my room and meet a friend."),
      q("Your friend is moving house. What do you offer?", "நண்பர் வீடு மாறுகிறார். என்ன உதவி செய்வீர்கள்?", "I will …", "I will bring my car and help you carry the boxes."),
    ],
    topic: { en: "Plan a two-day trip with your friends.", ta: "நண்பர்களுடன் இரண்டு நாள் பயணத்தைத் திட்டமிடுங்கள்.", points: ["Where you are going to go", "How you will travel", "Who will bring what", "What you will eat"] },
  },
  {
    id: "polite", level: 2, title: "Ask politely", titleTa: "பணிவாகக் கேளுங்கள்",
    pattern: "Could you …? · May I …?",
    explain: "A direct translation can sound like an order. Start with could you for help and may I for permission.",
    explainTa: "நேரடியாக மொழிபெயர்த்தால் கட்டளை போலக் கேட்கலாம். உதவிக்கு could you, அனுமதிக்கு may I என்று தொடங்குங்கள்.",
    examples: [
      { en: "Could you repeat that, please?", ta: "தயவுசெய்து மீண்டும் சொல்ல முடியுமா?" },
      { en: "May I come in?", ta: "நான் உள்ளே வரலாமா?" },
    ],
    drills: [
      d("தயவுசெய்து மெதுவாகப் பேச முடியுமா?", "Could you speak slowly, please?", "Could you please speak slowly?", "Can you speak slowly, please?"),
      d("நான் இங்கே உட்காரலாமா?", "May I sit here?", "Can I sit here?", "Could I sit here?"),
      d("கதவை மூட முடியுமா?", "Could you close the door?", "Could you close the door, please?", "Can you close the door?"),
      d("உங்கள் பேனாவை நான் பயன்படுத்தலாமா?", "May I use your pen?", "Can I use your pen?", "Could I use your pen?"),
      d("எனக்கு ஒரு டம்ளர் தண்ணீர் கிடைக்குமா?", "Could I have a glass of water?", "May I have a glass of water?", "Can I have a glass of water?"),
      d("நாளை விடுப்பு எடுக்கலாமா?", "May I take leave tomorrow?", "Can I take leave tomorrow?", "May I take tomorrow off?"),
    ],
    questions: [
      q("You did not hear your manager. What do you say?", "மேலாளர் சொன்னது கேட்கவில்லை. என்ன சொல்வீர்கள்?", "Sorry, could you …?", "Sorry, could you say that again, please?"),
      q("You want to leave the office early. Ask me.", "அலுவலகத்திலிருந்து சீக்கிரம் கிளம்ப வேண்டும். என்னிடம் கேளுங்கள்.", "May I …?", "May I leave at four today? I have a doctor's appointment."),
    ],
    topic: { en: "You are at a hotel desk with three small problems. Ask for help politely.", ta: "ஹோட்டல் வரவேற்பில் மூன்று சிறிய சிக்கல்கள். பணிவாக உதவி கேளுங்கள்.", points: ["The room is hot", "You need more towels", "You want breakfast early"] },
  },
  {
    id: "experience", level: 2, title: "Share your experience", titleTa: "உங்கள் அனுபவத்தைப் பகிருங்கள்",
    pattern: "I have worked … · for / since",
    explain: "Use have or has when the past still matters now. Use for with a length of time and since with a starting point.",
    explainTa: "கடந்த காலம் இப்போதும் தொடர்ந்தால் have அல்லது has. எவ்வளவு காலம் என்றால் for, எப்போதிலிருந்து என்றால் since.",
    examples: [
      { en: "I have lived here for five years.", ta: "நான் இங்கே ஐந்து வருடங்களாக வசிக்கிறேன்." },
      { en: "I have lived here since 2020.", ta: "நான் 2020 முதல் இங்கே வசிக்கிறேன்." },
    ],
    drills: [
      d("நான் வேலையை முடித்துவிட்டேன்.", "I have finished the work.", "I have finished my work.", "I finished the work."),
      d("அவர் இங்கே பத்து வருடங்களாக வேலை செய்கிறார்.", "He has worked here for ten years.", "He has been working here for ten years."),
      d("நீங்கள் எப்போதாவது டெல்லிக்குச் சென்றிருக்கிறீர்களா?", "Have you ever been to Delhi?", "Have you ever gone to Delhi?"),
      d("திங்கட்கிழமை முதல் எனக்கு உடல்நிலை சரியில்லை.", "I have been sick since Monday.", "I have been ill since Monday.", "I have been unwell since Monday."),
      d("நான் அவரைச் சந்தித்ததே இல்லை.", "I have never met him."),
      d("அவள் இன்னும் வரவில்லை.", "She has not come yet.", "She has not arrived yet."),
    ],
    questions: [
      q("How long have you studied English?", "எவ்வளவு காலமாக ஆங்கிலம் படிக்கிறீர்கள்?", "I have studied English for …", "I have studied English for twelve years, but I have not spoken it much."),
      q("What is something you have never done?", "நீங்கள் செய்ததே இல்லாத ஒன்று என்ன?", "I have never …", "I have never travelled by plane."),
    ],
    topic: { en: "Tell an interviewer about your experience.", ta: "நேர்காணலில் உங்கள் அனுபவத்தைச் சொல்லுங்கள்.", points: ["What you have studied", "Where you have worked", "Something you have achieved", "What you have learned"] },
  },
  {
    id: "compare", level: 3, title: "Compare two things", titleTa: "இரண்டை ஒப்பிடுங்கள்",
    pattern: "cheaper than · more useful than",
    explain: "Add -er to short words and put more before long ones. Never use both: say better, not more better.",
    explainTa: "சிறிய சொல்லுக்கு -er, நீண்ட சொல்லுக்கு முன்னால் more. இரண்டையும் சேர்க்காதீர்கள்: better போதும், more better தவறு.",
    examples: [
      { en: "The bus is cheaper than the train.", ta: "ரயிலை விடப் பேருந்துக் கட்டணம் குறைவு." },
      { en: "This phone is more useful.", ta: "இந்தத் தொலைபேசி அதிகப் பயனுள்ளது." },
    ],
    drills: [
      d("சென்னை கோவையை விடப் பெரியது.", "Chennai is bigger than Coimbatore.", "Chennai is larger than Coimbatore."),
      d("இன்று நேற்றை விட வெப்பமாக இருக்கிறது.", "Today is hotter than yesterday.", "It is hotter today than yesterday."),
      d("இந்தப் புத்தகம் அதை விடச் சுவாரஸ்யமானது.", "This book is more interesting than that one.", "This book is more interesting than that."),
      d("என் தங்கை என்னை விட உயரமானவள்.", "My younger sister is taller than me.", "My sister is taller than me.", "My younger sister is taller than I am."),
      d("இதுதான் மிகச் சிறந்த வழி.", "This is the best way."),
      d("நடப்பது ஓடுவதை விட எளிதானது.", "Walking is easier than running."),
    ],
    questions: [
      q("Which is better for you, village or city?", "உங்களுக்கு எது சிறந்தது, கிராமமா நகரமா?", "For me, … is better because …", "For me, a village is better because it is quieter than a city."),
      q("Compare your phone with an old one.", "உங்கள் தொலைபேசியைப் பழையதுடன் ஒப்பிடுங்கள்.", "My new phone is … than …", "My new phone is faster than my old one, but it was more expensive."),
    ],
    topic: { en: "Help a friend choose between two jobs.", ta: "இரண்டு வேலைகளில் ஒன்றைத் தேர்வு செய்ய நண்பருக்கு உதவுங்கள்.", points: ["Salary", "Distance", "Learning", "Your final advice"] },
  },
  {
    id: "if", level: 3, title: "Talk about what might happen", titleTa: "நடக்கக்கூடியதைப் பேசுங்கள்",
    pattern: "If it rains, we will stay.",
    explain: "Put will in only one half. After if, use the present: If I get time, I will come.",
    explainTa: "will ஒரு பகுதியில் மட்டும்தான் வரும். if பகுதியில் நிகழ்காலம்: If I get time, I will come.",
    examples: [
      { en: "If you practise, you will improve.", ta: "பயிற்சி செய்தால் முன்னேறுவீர்கள்." },
      { en: "If he calls, I will tell you.", ta: "அவர் அழைத்தால் உங்களிடம் சொல்கிறேன்." },
    ],
    drills: [
      d("மழை பெய்தால் நாங்கள் வீட்டில் இருப்போம்.", "If it rains, we will stay at home.", "If it rains, we will be at home.", "We will stay at home if it rains.", "If it rains, we will stay home."),
      d("நேரம் கிடைத்தால் வருகிறேன்.", "If I get time, I will come.", "If I have time, I will come.", "I will come if I get time.", "I will come if I have time."),
      d("சீக்கிரம் கிளம்பினால் பேருந்தைப் பிடிக்கலாம்.", "If we leave early, we can catch the bus.", "If you leave early, you can catch the bus.", "If we leave early, we will catch the bus."),
      d("நீங்கள் கேட்டால் அவர் உதவுவார்.", "If you ask, he will help.", "If you ask him, he will help.", "He will help if you ask."),
      d("அவள் வராவிட்டால் என்ன செய்வோம்?", "What will we do if she does not come?", "If she does not come, what will we do?"),
      d("பசித்தால் சாப்பிடுங்கள்.", "If you are hungry, eat.", "Eat if you are hungry.", "If you are hungry, please eat."),
    ],
    questions: [
      q("What will you do if you get a day off tomorrow?", "நாளை விடுமுறை கிடைத்தால் என்ன செய்வீர்கள்?", "If I get a day off, I will …", "If I get a day off, I will sleep late and visit the beach."),
      q("What happens if you miss your train?", "ரயிலைத் தவறவிட்டால் என்ன ஆகும்?", "If I miss the train, …", "If I miss the train, I will take a bus and call my manager."),
    ],
    topic: { en: "You are planning an outdoor event. Explain your backup plans.", ta: "வெளிப்புற நிகழ்ச்சி நடத்துகிறீர்கள். மாற்றுத் திட்டங்களை விளக்குங்கள்.", points: ["If it rains", "If more people come", "If the speaker is late"] },
  },
  {
    id: "opinion", level: 3, title: "Give your opinion", titleTa: "உங்கள் கருத்தைச் சொல்லுங்கள்",
    pattern: "I think … because … · I agree, but …",
    explain: "Say I agree, not I am agree. Give one reason with because, and do not add so to the same sentence.",
    explainTa: "I agree என்று சொல்லுங்கள், I am agree தவறு. because உடன் ஒரு காரணம் போதும், அதே வாக்கியத்தில் so வேண்டாம்.",
    examples: [
      { en: "I think it is useful because it saves time.", ta: "நேரத்தை மிச்சப்படுத்துவதால் இது பயனுள்ளது என நினைக்கிறேன்." },
      { en: "I agree, but it is expensive.", ta: "ஒப்புக்கொள்கிறேன், ஆனால் விலை அதிகம்." },
    ],
    drills: [
      d("இது நல்ல யோசனை என்று நினைக்கிறேன்.", "I think this is a good idea.", "I think it is a good idea.", "I think that this is a good idea."),
      d("நான் உங்களுடன் உடன்படுகிறேன்.", "I agree with you."),
      d("நான் உடன்படவில்லை.", "I do not agree.", "I disagree."),
      d("நேரம் இல்லாததால் நான் போகவில்லை.", "I did not go because I had no time.", "I did not go because I did not have time."),
      d("என் கருத்தில், இது மிகவும் கடினம்.", "In my opinion, this is very difficult.", "In my opinion, it is very difficult.", "In my opinion, this is very hard."),
      d("நீங்கள் சொல்வது சரி, ஆனால் நமக்குப் பணம் வேண்டும்.", "You are right, but we need money."),
    ],
    questions: [
      q("Should children have phones? Why?", "குழந்தைகளிடம் தொலைபேசி இருக்கலாமா? ஏன்?", "I think … because …", "I think small children should not have phones because they need to play outside."),
      q("Your friend says online shopping is always better. Reply.", "ஆன்லைனில் வாங்குவதே எப்போதும் சிறந்தது என்கிறார் நண்பர். பதில் சொல்லுங்கள்.", "I agree, but …", "I agree that it is easy, but I like to touch clothes before I buy them."),
    ],
    topic: { en: "Is working from home better than working in an office?", ta: "அலுவலகத்தை விட வீட்டிலிருந்து வேலை செய்வது சிறந்ததா?", points: ["Your opinion", "Two reasons", "The other side", "Your conclusion"] },
  },
  {
    id: "advice", level: 3, title: "Give advice", titleTa: "ஆலோசனை சொல்லுங்கள்",
    pattern: "You should … · You have to … · You don't have to …",
    explain: "Should is advice, have to is a must, and don't have to means it is not needed. Must not means it is forbidden.",
    explainTa: "should ஆலோசனை, have to கட்டாயம், don't have to தேவையில்லை. must not என்றால் செய்யக்கூடாது.",
    examples: [
      { en: "You should see a doctor.", ta: "நீங்கள் மருத்துவரைப் பார்ப்பது நல்லது." },
      { en: "You don't have to pay.", ta: "நீங்கள் பணம் கட்டத் தேவையில்லை." },
    ],
    drills: [
      d("நீங்கள் ஓய்வெடுக்க வேண்டும்.", "You should rest.", "You should take rest.", "You should take some rest.", "You should get some rest."),
      d("நான் இப்போது கிளம்ப வேண்டும்.", "I have to leave now.", "I have to go now.", "I need to leave now.", "I must leave now."),
      d("நீங்கள் வரத் தேவையில்லை.", "You do not have to come.", "You do not need to come."),
      d("அவர் அதிகத் தண்ணீர் குடிக்க வேண்டும்.", "He should drink more water."),
      d("நீங்கள் இங்கே புகைபிடிக்கக் கூடாது.", "You must not smoke here.", "You should not smoke here."),
      d("நான் என்ன செய்ய வேண்டும்?", "What should I do?", "What do I have to do?"),
    ],
    questions: [
      q("I cannot sleep at night. What should I do?", "இரவில் தூக்கம் வரவில்லை. என்ன செய்ய வேண்டும்?", "You should …", "You should put your phone away and go to bed at the same time every day."),
      q("What do you have to do tomorrow?", "நாளை நீங்கள் என்ன செய்தாக வேண்டும்?", "Tomorrow I have to …", "Tomorrow I have to pay the electricity bill."),
    ],
    topic: { en: "A cousin is starting their first job next week. Give advice.", ta: "உறவினர் அடுத்த வாரம் முதல் வேலையில் சேர்கிறார். ஆலோசனை சொல்லுங்கள்.", points: ["What they should wear", "What they have to bring", "What they don't have to worry about"] },
  },
  ...ADVANCED,
];

export const LEVEL_NAMES: Record<Level, { en: string; ta: string }> = {
  1: { en: "First words", ta: "முதல் படி" },
  2: { en: "Everyday talk", ta: "அன்றாடப் பேச்சு" },
  3: { en: "Confident talk", ta: "தன்னம்பிக்கைப் பேச்சு" },
  4: { en: "Advanced", ta: "மேம்பட்ட நிலை" },
};

/** Two checks per level. The start level is the first one the learner does not clear. */
export const LEVEL_CHECK: (Drill & { level: Level })[] = [
  { level: 1, ...d("அவள் என் தோழி.", "She is my friend.") },
  { level: 1, ...d("அவர் தினமும் நடக்கிறார்.", "He walks every day.", "He walks daily.") },
  { level: 2, ...d("நான் நேற்று அவளைப் பார்க்கவில்லை.", "I did not see her yesterday.", "Yesterday I did not see her.", "I did not meet her yesterday.") },
  { level: 2, ...d("நான் இங்கே மூன்று வருடங்களாக வசிக்கிறேன்.", "I have lived here for three years.", "I have been living here for three years.") },
  { level: 3, ...d("நேரம் கிடைத்தால் உங்களுக்கு உதவுகிறேன்.", "If I get time, I will help you.", "If I have time, I will help you.", "I will help you if I get time.", "I will help you if I have time.") },
  { level: 3, ...d("நீங்கள் காத்திருக்கத் தேவையில்லை.", "You do not have to wait.", "You do not need to wait.") },
  ...ADVANCED_CHECK.map((c) => ({ level: 4 as const, ...c })),
];
