import { cookies } from "next/headers";

export const langs = { en: "English", te: "తెలుగు", hi: "हिन्दी" } as const;
export type Lang = keyof typeof langs;

// Each row: [English, Telugu, Hindi]
const d = {
  jobs: ["Jobs", "ఉద్యోగాలు", "नौकरियाँ"],
  finder: ["Passion Finder", "అభిరుచి అన్వేషణ", "रुचि खोजें"],
  dashboard: ["Dashboard", "డాష్‌బోర్డ్", "डैशबोर्ड"],
  login: ["Log in", "లాగిన్", "लॉग इन"],
  logout: ["Log out", "లాగ్ అవుట్", "लॉग आउट"],
  start: ["Get Started", "ప్రారంభించండి", "शुरू करें"],
  explore: ["Explore Opportunities", "అవకాశాలు చూడండి", "अवसर देखें"],
  headline: ["Your Passion Deserves a Profession.", "మీ అభిరుచికి ఒక వృత్తి దక్కాలి.", "आपके जुनून को एक पेशा मिलना चाहिए।"],
  sub: ["Discover your skills, explore opportunities, connect with people, and turn your passion into income.", "మీ నైపుణ్యాలను తెలుసుకోండి, అవకాశాలు చూడండి, ప్రజలతో కలవండి, మీ అభిరుచిని ఆదాయంగా మార్చుకోండి.", "अपने कौशल पहचानें, अवसर खोजें, लोगों से जुड़ें और अपने जुनून को कमाई में बदलें।"],
  mission: ["Our mission", "మా లక్ష్యం", "हमारा लक्ष्य"],
  missionText: ["Reduce unemployment by helping every person earn from what they can do.", "ప్రతి ఒక్కరూ తమకు వచ్చిన పనితో సంపాదించేలా సహాయం చేసి నిరుద్యోగాన్ని తగ్గించడం.", "हर व्यक्ति को अपने हुनर से कमाने में मदद करके बेरोज़गारी घटाना।"],
  how: ["How it works", "ఇది ఎలా పనిచేస్తుంది", "यह कैसे काम करता है"],
  s1: ["Create your profile", "మీ ప్రొఫైల్ సృష్టించండి", "अपनी प्रोफ़ाइल बनाएँ"],
  s2: ["Find your strengths", "మీ బలాలను తెలుసుకోండి", "अपनी खूबियाँ पहचानें"],
  s3: ["Apply and earn", "దరఖాస్తు చేసి సంపాదించండి", "आवेदन करें और कमाएँ"],
  learn: ["Learn new skills", "కొత్త నైపుణ్యాలు నేర్చుకోండి", "नए कौशल सीखें"],
  learnText: ["Free courses and progress tracking are coming in the next stage.", "ఉచిత కోర్సులు, పురోగతి ట్రాకింగ్ తదుపరి దశలో వస్తాయి.", "मुफ़्त कोर्स और प्रगति ट्रैकिंग अगले चरण में आएँगे।"],
  stories: ["Success stories", "విజయ గాథలు", "सफलता की कहानियाँ"],
  storyText: ["Illustrative example: a home cook lists tiffin services and finds regular customers.", "ఉదాహరణ మాత్రమే: ఒక గృహిణి టిఫిన్ సేవను నమోదు చేసి క్రమమైన కస్టమర్లను పొందుతారు.", "केवल उदाहरण: एक गृहिणी टिफ़िन सेवा दर्ज करके नियमित ग्राहक पाती है।"],
  join: ["Join our community", "మా సంఘంలో చేరండి", "हमारे समुदाय से जुड़ें"],
  tagline: ["Discover Your Passion. Develop Your Skills. Create Your Future.", "మీ అభిరుచిని కనుగొనండి. నైపుణ్యాలు పెంచుకోండి. భవిష్యత్తు నిర్మించుకోండి.", "अपना जुनून खोजें। कौशल बढ़ाएँ। भविष्य बनाएँ।"],
  name: ["Full name", "పూర్తి పేరు", "पूरा नाम"],
  email: ["Email", "ఈమెయిల్", "ईमेल"],
  password: ["Password (8+ characters)", "పాస్‌వర్డ్ (8+ అక్షరాలు)", "पासवर्ड (8+ अक्षर)"],
  forgot: ["Send password reset link", "పాస్‌వర్డ్ రీసెట్ లింక్ పంపండి", "पासवर्ड रीसेट लिंक भेजें"],
  save: ["Save new password", "కొత్త పాస్‌వర్డ్ సేవ్ చేయండి", "नया पासवर्ड सहेजें"],
  search: ["Search", "వెతకండి", "खोजें"],
  apply: ["Apply", "దరఖాస్తు చేయండి", "आवेदन करें"],
  post: ["Post job", "ఉద్యోగం పోస్ట్ చేయండి", "नौकरी पोस्ट करें"],
  title: ["Job title", "ఉద్యోగం పేరు", "पद का नाम"],
  desc: ["Description and required skills", "వివరణ, అవసరమైన నైపుణ్యాలు", "विवरण और ज़रूरी कौशल"],
  location: ["Location", "ప్రాంతం", "स्थान"],
  salary: ["Salary range", "జీతం పరిధి", "वेतन सीमा"],
  apps: ["Applications", "దరఖాస్తులు", "आवेदन"],
  empty: ["Nothing here yet.", "ఇంకా ఏమీ లేదు.", "अभी कुछ नहीं है।"],
  demo: ["Demo data. Connect Supabase to use real accounts.", "డెమో డేటా. నిజమైన ఖాతాలకు Supabase కనెక్ట్ చేయండి.", "डेमो डेटा। असली खातों के लिए Supabase जोड़ें।"],
  ok: ["Done.", "పూర్తయింది.", "हो गया।"],
  check: ["Check your email for the link.", "లింక్ కోసం మీ ఈమెయిల్ చూడండి.", "लिंक के लिए अपना ईमेल देखें।"],
  err: ["That did not work. Check your details and try again.", "పని కాలేదు. వివరాలు సరిచూసి మళ్లీ ప్రయత్నించండి.", "काम नहीं हुआ। विवरण जाँचकर फिर कोशिश करें।"],
  loading: ["Loading…", "లోడ్ అవుతోంది…", "लोड हो रहा है…"],
  creating: ["Creating account…", "ఖాతా సృష్టిస్తోంది…", "खाता बनाया जा रहा है…"],
  missingConfig: ["Supabase is not configured. Add NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY in .env.local and restart the server.", "Supabase కాన్ఫిగర్ కాలేదు. .env.local లో NEXT_PUBLIC_SUPABASE_URL మరియు NEXT_PUBLIC_SUPABASE_ANON_KEY జోడించి సర్వర్‌ను రీస్టార్ట్ చేయండి.", "Supabase कॉन्फ़िगर नहीं है। .env.local में NEXT_PUBLIC_SUPABASE_URL और NEXT_PUBLIC_SUPABASE_ANON_KEY जोड़कर सर्वर पुनः शुरू करें।"],
  passwordMin: ["Password must be at least 8 characters.", "పాస్‌వర్డ్ కనీసం 8 అక్షరాలు ఉండాలి.", "पासवर्ड कम से कम 8 अक्षरों का होना चाहिए।"],
  alreadyExists: ["An account with this email already exists. Please log in instead.", "ఈ ఈమెయిల్‌తో ఇప్పటికే ఖాతా ఉంది. దయచేసి లాగిన్ చేయండి.", "इस ईमेल से पहले से खाता मौजूद है। कृपया लॉग इन करें।"],
  student: ["Student", "విద్యార్థి", "विद्यार्थी"], women: ["Women", "మహిళలు", "महिला"], farmer: ["Farmer", "రైతు", "किसान"],
  graduate: ["Graduate", "పట్టభద్రులు", "स्नातक"], unemployed: ["Job seeker", "ఉద్యోగార్థి", "रोज़गार तलाशने वाले"],
  freelancer: ["Freelancer", "ఫ్రీలాన్సర్", "फ्रीलांसर"], skilled: ["Skilled worker", "నైపుణ్య కార్మికులు", "कुशल कामगार"], entrepreneur: ["Entrepreneur", "వ్యవస్థాపకులు", "उद्यमी"],
  cooking: ["Cooking", "వంట", "खाना बनाना"], cookingIdea: ["Home tiffin or catering service", "ఇంటి టిఫిన్ లేదా క్యాటరింగ్ సేవ", "घर से टिफ़िन या कैटरिंग सेवा"],
  tailoring: ["Tailoring", "కుట్టుపని", "सिलाई"], tailoringIdea: ["Stitching and alteration business", "కుట్టు, ఆల్టరేషన్ వ్యాపారం", "सिलाई और ऑल्टरेशन का काम"],
  farming: ["Farming", "వ్యవసాయం", "खेती"], farmingIdea: ["Sell produce directly to local buyers", "పంటను స్థానిక కొనుగోలుదారులకు నేరుగా అమ్మండి", "उपज सीधे स्थानीय खरीदारों को बेचें"],
  teaching: ["Teaching", "బోధన", "पढ़ाना"], teachingIdea: ["Home or online tutor", "ఇంటి లేదా ఆన్‌లైన్ ట్యూటర్", "घर या ऑनलाइन ट्यूटर"],
  computers: ["Computers", "కంప్యూటర్లు", "कंप्यूटर"], computersIdea: ["Freelance data entry or web work", "ఫ్రీలాన్స్ డేటా ఎంట్రీ లేదా వెబ్ పని", "फ्रीलांस डेटा एंट्री या वेब काम"],
  why: ["Suggested because you chose", "మీరు ఎంచుకున్నందున సూచించాం", "आपके इस चुनाव के आधार पर"],
  rules: ["Demo matching based on fixed rules, not yet AI.", "ఇది స్థిర నియమాల డెమో, ఇంకా AI కాదు.", "यह तय नियमों वाला डेमो है, अभी AI नहीं।"],
} satisfies Record<string, [string, string, string]>;

export type Key = keyof typeof d;
export async function getT() {
  const v = (await cookies()).get("lang")?.value;
  const lang: Lang = v === "te" || v === "hi" ? v : "en";
  const i = { en: 0, te: 1, hi: 2 }[lang];
  return { lang, t: (k: Key) => d[k][i] };
}
