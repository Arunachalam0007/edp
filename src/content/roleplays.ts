export type Turn = { tutor: string; ta: string; hint: string; sample: string };
export type RolePlay = { id: string; title: string; titleTa: string; you: string; youTa: string; partner: string; advanced?: boolean; turns: Turn[] };

const t = (tutor: string, ta: string, hint: string, sample: string): Turn => ({ tutor, ta, hint, sample });

export const ROLEPLAYS: RolePlay[] = [
  { id: "interview", title: "Job interview", titleTa: "வேலை நேர்காணல்", partner: "Interviewer", you: "You are applying for a customer support job.", youTa: "வாடிக்கையாளர் சேவை வேலைக்கு விண்ணப்பிக்கிறீர்கள்.", turns: [
    t("Good morning. Please tell me a little about yourself.", "காலை வணக்கம். உங்களைப் பற்றிச் சொல்லுங்கள்.", "பெயர், ஊர், படிப்பு அல்லது அனுபவம்", "Good morning. I am Priya from Trichy. I have worked in a shop for two years."),
    t("Why do you want this job?", "இந்த வேலை ஏன் வேண்டும்?", "I want this job because …", "I want this job because I enjoy helping people."),
    t("A customer is angry on the phone. What will you do?", "வாடிக்கையாளர் கோபமாக இருக்கிறார். என்ன செய்வீர்கள்?", "கேட்பேன், மன்னிப்பு கேட்பேன், தீர்வு சொல்வேன்", "I will listen first, say sorry, and then find a solution."),
    t("When can you start?", "எப்போது வேலையில் சேர முடியும்?", "I can start …", "I can start from the first of next month."),
    t("Do you have any questions for me?", "என்னிடம் ஏதாவது கேள்வி உண்டா?", "பயிற்சி அல்லது வேலை நேரம் பற்றிக் கேளுங்கள்", "Yes. What training do new staff get?"),
  ] },
  { id: "doctor", title: "At the clinic", titleTa: "மருத்துவமனையில்", partner: "Doctor", you: "You have had a fever since yesterday.", youTa: "நேற்று முதல் உங்களுக்குக் காய்ச்சல்.", turns: [
    t("Please sit down. What is the problem?", "உட்காருங்கள். என்ன பிரச்சினை?", "I have …", "I have a fever and a headache."),
    t("How long have you had it?", "எவ்வளவு நாளாக?", "since yesterday / for two days", "I have had it since yesterday evening."),
    t("Are you taking any medicine?", "ஏதாவது மருந்து சாப்பிடுகிறீர்களா?", "Yes, I took … / No, I have not taken …", "No, I have not taken anything yet."),
    t("Take this tablet twice a day after food. Is that clear?", "இந்த மாத்திரையை உணவுக்குப் பின் ஒரு நாளைக்கு இரண்டு முறை. புரிந்ததா?", "சந்தேகம் கேளுங்கள்", "Yes. How many days should I take it?"),
    t("For three days. Come back if the fever does not go.", "மூன்று நாட்கள். குறையாவிட்டால் மீண்டும் வாருங்கள்.", "நன்றி சொல்லி விடைபெறுங்கள்", "Thank you, doctor. I will come back if it does not get better."),
  ] },
  { id: "shop", title: "Returning a shirt", titleTa: "சட்டையைத் திருப்பிக் கொடுத்தல்", partner: "Shop assistant", you: "The shirt you bought is too small.", youTa: "வாங்கிய சட்டை சிறியதாக இருக்கிறது.", turns: [
    t("Hello. How can I help you?", "வணக்கம். என்ன உதவி வேண்டும்?", "I bought … but …", "I bought this shirt yesterday, but it is too small."),
    t("I see. Do you have the bill?", "சரி. ரசீது இருக்கிறதா?", "Yes, here it is.", "Yes, here it is."),
    t("Would you like a bigger size or a different colour?", "பெரிய அளவா, வேறு நிறமா?", "Could I have …?", "Could I have a bigger size in the same colour, please?"),
    t("Sorry, we only have that size in blue.", "மன்னிக்கவும், அந்த அளவு நீலத்தில் மட்டும்தான்.", "உங்கள் முடிவைச் சொல்லுங்கள்", "That is fine. May I try it on first?"),
    t("Of course. The trial room is on the left.", "நிச்சயமாக. உடை மாற்றும் அறை இடது பக்கம்.", "நன்றி சொல்லுங்கள்", "Thank you. I will be back in a minute."),
  ] },
  { id: "travel", title: "Lost on the way", titleTa: "வழி தெரியவில்லை", partner: "Passer-by", you: "You are in a new city, looking for the museum.", youTa: "புதிய ஊரில் அருங்காட்சியகத்தைத் தேடுகிறீர்கள்.", turns: [
    t("You look lost. Are you all right?", "வழி தெரியாமல் நிற்பது போல் இருக்கிறது. உதவி வேண்டுமா?", "I am looking for …", "I am looking for the city museum. Do you know where it is?"),
    t("Yes, it is about two kilometres from here.", "ஆம், இங்கிருந்து இரண்டு கிலோமீட்டர்.", "நடக்கலாமா, பேருந்தா என்று கேளுங்கள்", "Should I walk or take a bus?"),
    t("The bus is easier. Take number twelve from that stop.", "பேருந்து எளிது. அந்த நிறுத்தத்தில் 12-ம் எண்.", "எங்கே இறங்க வேண்டும்?", "Where should I get off?"),
    t("Get off at the library and turn right.", "நூலகத்தில் இறங்கி வலது பக்கம் திரும்புங்கள்.", "உறுதிப்படுத்திக்கொள்ளுங்கள்", "So I get off at the library and then turn right?"),
    t("Exactly. Enjoy your visit!", "சரியாகச் சொன்னீர்கள். மகிழ்ச்சியாகச் சுற்றிப் பாருங்கள்!", "நன்றி சொல்லுங்கள்", "Thank you so much for your help."),
  ] },
  { id: "office", title: "Asking for more time", titleTa: "கூடுதல் நேரம் கேட்டல்", partner: "Manager", you: "Your report is due today, but it is not ready.", youTa: "இன்று தர வேண்டிய அறிக்கை தயாராகவில்லை.", turns: [
    t("Hi. Is the report ready?", "அறிக்கை தயாரா?", "நேர்மையாகச் சொல்லுங்கள்", "Not yet. I have finished half of it."),
    t("What is taking so long?", "ஏன் இவ்வளவு தாமதம்?", "காரணம் ஒன்று சொல்லுங்கள்", "I am still waiting for the sales numbers from the other team."),
    t("When can you finish it?", "எப்போது முடிப்பீர்கள்?", "If I get …, I will …", "If I get the numbers today, I will finish it by tomorrow noon."),
    t("The client meeting is tomorrow at three.", "வாடிக்கையாளர் சந்திப்பு நாளை மூன்று மணிக்கு.", "உறுதி கொடுங்கள்", "I understand. I will send you a draft tonight so that you can check it."),
    t("Good. Tell me if you need help.", "நல்லது. உதவி வேண்டுமென்றால் சொல்லுங்கள்.", "உதவி கேளுங்கள் அல்லது நன்றி சொல்லுங்கள்", "Thank you. Could you ask the sales team to reply quickly?"),
  ] },
  { id: "phone", title: "Phone call to the bank", titleTa: "வங்கிக்கு அழைப்பு", partner: "Bank officer", you: "Your card stopped working. Never share a PIN or OTP, even in practice.", youTa: "உங்கள் அட்டை வேலை செய்யவில்லை. பயிற்சியிலும் PIN அல்லது OTP சொல்ல வேண்டாம்.", turns: [
    t("Customer care, good afternoon. How may I help you?", "மதிய வணக்கம். என்ன உதவி வேண்டும்?", "My card …", "Good afternoon. My card is not working since this morning."),
    t("I am sorry to hear that. Where did you try to use it?", "வருந்துகிறேன். எங்கே பயன்படுத்தினீர்கள்?", "I tried to use it at …", "I tried to use it at a petrol station and then at an ATM."),
    t("Did you see any message on the screen?", "திரையில் ஏதாவது செய்தி வந்ததா?", "It said …", "Yes, it said that the card was blocked."),
    t("I can send you a new card in five days.", "ஐந்து நாட்களில் புதிய அட்டை அனுப்புகிறேன்.", "அதுவரை என்ன செய்வது என்று கேளுங்கள்", "How can I take out money until then?"),
    t("You can visit any branch with your passbook.", "பாஸ்புக்குடன் எந்தக் கிளைக்கும் செல்லலாம்.", "உறுதிப்படுத்தி நன்றி சொல்லுங்கள்", "All right. I will go to the branch tomorrow. Thank you."),
  ] },
  { id: "salary", advanced: true, title: "Negotiating your salary", titleTa: "சம்பளப் பேச்சுவார்த்தை", partner: "HR manager", you: "You have an offer, but it is lower than you hoped.", youTa: "வேலை கிடைத்துவிட்டது, ஆனால் சம்பளம் எதிர்பார்த்ததை விடக் குறைவு.", turns: [
    t("We're delighted to offer you the role. Have you had a chance to look at the package?", "இந்த வேலையை உங்களுக்குத் தருவதில் மகிழ்ச்சி. சம்பள விவரங்களைப் பார்த்தீர்களா?", "நன்றி சொல்லி, பிறகு தயக்கத்தைச் சொல்லுங்கள்: I was hoping …", "Yes, thank you. I'm very keen to join, although I was hoping the base salary could be a little higher."),
    t("I see. What figure did you have in mind?", "சரி. எவ்வளவு எதிர்பார்க்கிறீர்கள்?", "எண்ணும் காரணமும்: Based on …", "Based on my six years of experience and similar roles in the city, I was thinking of around twelve lakhs."),
    t("That's above our range. What makes you worth the extra?", "அது எங்கள் வரம்பை விட அதிகம். கூடுதலாகத் தர என்ன காரணம்?", "ஒரு சாதனையை எண்ணுடன் சொல்லுங்கள்", "In my last job I cut delivery delays by a third, and I would bring the same approach here."),
    t("I can't move much on salary, but we may have some flexibility elsewhere.", "சம்பளத்தை அதிகம் மாற்ற முடியாது, வேறு சலுகைகள் பற்றிப் பேசலாம்.", "Would it be possible to …?", "I understand. Would it be possible to review the salary after six months, and to work from home twice a week?"),
    t("That sounds reasonable. Shall I put it in writing?", "நியாயமாக இருக்கிறது. எழுத்தில் தரட்டுமா?", "உறுதிப்படுத்தி, எப்போது பதில் சொல்வீர்கள் என்று சொல்லுங்கள்", "Yes, please. Once I have it in writing, I'll confirm within two days."),
  ] },
  { id: "client", advanced: true, title: "A client who is not convinced", titleTa: "சந்தேகப்படும் வாடிக்கையாளர்", partner: "Client", you: "You are presenting a new system, and the client has doubts.", youTa: "புதிய அமைப்பை விளக்குகிறீர்கள், வாடிக்கையாளருக்குச் சந்தேகம்.", turns: [
    t("Your proposal looks fine, but why should we change a system that works?", "உங்கள் திட்டம் நன்றாக இருக்கிறது. வேலை செய்யும் அமைப்பை ஏன் மாற்ற வேண்டும்?", "முதலில் ஒப்புக்கொண்டு, பிறகு காரணம்: That's a fair point. …", "That's a fair point. It does work, but your team spends ten hours a week fixing errors that this would prevent."),
    t("We tried something similar two years ago, and it was a disaster.", "இரண்டு ஆண்டுகளுக்கு முன் இதே போல் முயன்று தோற்றோம்.", "புரிதலைக் காட்டி, கேள்வி கேளுங்கள்", "That must have been frustrating. Could you tell me what went wrong, so that we don't repeat it?"),
    t("Nobody was trained, and the staff simply refused to use it.", "யாருக்கும் பயிற்சி இல்லை, ஊழியர்கள் பயன்படுத்தவே மறுத்தார்கள்.", "உங்கள் திட்டம் எப்படி வேறுபட்டது?", "In that case, I suggest we start with one small team and train them before anything is switched over."),
    t("And if it still doesn't work?", "அப்போதும் பலிக்காவிட்டால்?", "நேர்மையான பதில்: If it didn't …, we would …", "If it didn't work within three months, you could go back to the old system at no cost."),
    t("All right. What do you need from us?", "சரி. எங்களிடமிருந்து என்ன வேண்டும்?", "ஒரே ஒரு தெளிவான வேண்டுகோள்", "All I need is one contact person and a list of the team's most common problems by Friday."),
  ] },
  { id: "debate", advanced: true, title: "Group discussion", titleTa: "குழு விவாதம்", partner: "Another candidate", you: "The topic: should companies track how staff use their time?", youTa: "தலைப்பு: ஊழியர்கள் நேரத்தை எப்படிச் செலவிடுகிறார்கள் என்று நிறுவனங்கள் கண்காணிக்கலாமா?", turns: [
    t("I think tracking is necessary. Otherwise, people waste time.", "கண்காணிப்பு அவசியம். இல்லாவிட்டால் நேரத்தை வீணாக்குவார்கள்.", "I see your point, but …", "I see your point, but being watched all day can make people look busy rather than do good work."),
    t("So how would you know who is working?", "அப்படியென்றால் யார் வேலை செய்கிறார்கள் என்று எப்படித் தெரியும்?", "வேறு வழியைச் சொல்லுங்கள்", "I would look at results. If the work is finished well and on time, the hours matter much less."),
    t("Results are hard to measure in some jobs.", "சில வேலைகளில் முடிவை அளவிடுவது கடினம்.", "ஒரு பகுதியை ஒப்புக்கொள்ளுங்கள்: That's true. Even so, …", "That's true. Even so, a short weekly conversation would tell a manager more than a screen recording."),
    t("Customers' data has to be protected, though. Isn't that a good reason?", "வாடிக்கையாளர் தகவலைப் பாதுகாக்க வேண்டுமே. அது நல்ல காரணம் இல்லையா?", "வேறுபடுத்திக் காட்டுங்கள்", "Protecting data is a good reason, but that means controlling access to files, not watching people."),
    t("We have one minute left. Would you like to sum up?", "ஒரு நிமிடம் இருக்கிறது. சுருக்கமாகச் சொல்கிறீர்களா?", "இரு பக்கமும் சொல்லி முடியுங்கள்: To sum up, …", "To sum up, we agree that results and safety matter. Where we differ is whether constant tracking achieves either."),
  ] },
  { id: "complaint", advanced: true, title: "Taking a complaint further", titleTa: "புகாரை மேலிடத்துக்குக் கொண்டு செல்லுதல்", partner: "Customer service manager", you: "Your fridge has been repaired three times and has failed again.", youTa: "குளிர்சாதனப் பெட்டி மூன்று முறை சரிசெய்தும் மீண்டும் பழுது.", turns: [
    t("I understand you asked to speak to a manager.", "மேலாளரிடம் பேச வேண்டும் என்று கேட்டீர்களாம்.", "நடந்ததைச் சுருக்கமாக: has been repaired …", "Yes, thank you. My fridge has been repaired three times since June, and it stopped again last night."),
    t("I'm sorry about that. We can send a technician on Thursday.", "மன்னிக்கவும். வியாழக்கிழமை தொழில்நுட்பரை அனுப்பலாம்.", "மரியாதையாக மறுத்துவிடுங்கள்", "I appreciate the offer, but a fourth repair doesn't solve the problem. I'd like a replacement."),
    t("Our policy is to repair, not replace.", "சரிசெய்வதுதான் எங்கள் விதி, மாற்றித் தருவதில்லை.", "அமைதியாக அழுத்தம் கொடுங்கள்", "I understand there is a policy, but surely it wasn't written for a fridge that has failed four times."),
    t("I would need to get approval for that.", "அதற்கு நான் அனுமதி பெற வேண்டும்.", "நாளும் பெயரும் கேளுங்கள்", "That's fine. When can I expect an answer, and whom should I contact if I don't hear from you?"),
    t("You'll hear from me by Wednesday evening.", "புதன் மாலைக்குள் சொல்கிறேன்.", "எழுத்தில் கேட்டு, நன்றி சொல்லுங்கள்", "Thank you. Could you confirm that by email, so that we both have a record of it?"),
  ] },
];
