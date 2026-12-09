export interface Guest {
  id: number;
  name: string;
  role?: string;
  title: string;
  image: string;
  width: number;
  height: number;
}

export const PARENTS: Guest[] = [
  {
    id: 1,
    name: "महंत श्री राजेन्द्र दास जी महाराज",
    title: "",
    image: "/guests/guest-09.webp",
    width: 941,
    height: 1672,
  },
  {
    id: 2,
    name: "जगद्गुरु रामानन्दाचार्य स्वामी नरेन्द्राचार्यजी महाराज",
    title: "",
    image: "/guests/guest-10.webp",
    width: 1024,
    height: 1536,
  },
];

export const SPEAKERS: Guest[] = [
  {
    id: 1,
    name: "श्रद्धेय श्री हित अम्बरीषजी",
    title: "श्री भक्तचरित्र रस वर्षण · प्रतिदिन दोपहर 2 से 5 बजे तक",
    image: "/guests/speaker-02.webp",
    width: 941,
    height: 1672,
  },
  {
    id: 2,
    name: "गोवत्स प.पू. श्री राधाकृष्ण जी महाराज",
    title: "तीर्थ धाम वार्ता · प्रतिदिन प्रातः 9:30 से 11:30 तक",
    image: "/guests/speaker-01.webp",
    width: 941,
    height: 1672,
  },
];

// Edit names/titles here; leave name as "" to hide the caption under an image.
export const GUESTS: Guest[] = [
  {
    id: 1,
    name: "महामंडलेश्वर स्वामी विवेकानंद जी महाराज, हरिद्वार",
    title: "",
    image: "/guests/guest-08.webp",
    width: 941,
    height: 1672,
  },
  {
    id: 2,
    name: "ह.भ.प. महंत भास्करगिरीजी महाराज",
    title: "",
    image: "/guests/guest-12.webp",
    width: 941,
    height: 1672,
  },
  {
    id: 3,
    name: "स्वामी श्री विष्णुप्रपन्नाचार्य जी महाराज",
    title: "",
    image: "/guests/guest-06.webp",
    width: 941,
    height: 1672,
  },
  {
    id: 4,
    name: "दत्त धाम वाले महाराज जी",
    title: "",
    image: "/guests/guest-07.webp",
    width: 941,
    height: 1672,
  },
  {
    id: 5,
    name: "गोस्वामी 108 श्री व्रजराजकुमारजी महोदयश्री",
    title: "",
    image: "/guests/guest-13.webp",
    width: 941,
    height: 1672,
  },
  {
    id: 6,
    name: "डॉ. श्री रामप्रसाद जी महाराज",
    title: "",
    image: "/guests/guest-01.webp",
    width: 941,
    height: 1672,
  },
  {
    id: 7,
    name: "श्री पुंडरीक गोस्वामी जी महाराज",
    title: "",
    image: "/guests/guest-04.webp",
    width: 941,
    height: 1672,
  },
  {
    id: 8,
    name: "माँ कनकेश्वरी जी",
    title: "",
    image: "/guests/guest-03.webp",
    width: 941,
    height: 1671,
  },
  {
    id: 9,
    name: "स्वामी जयराम देवाचार्य जी महाराज",
    title: "",
    image: "/guests/guest-05.webp",
    width: 941,
    height: 1672,
  },
  {
    id: 10,
    name: "श्री इंद्रेश उपाध्याय जी",
    title: "",
    image: "/guests/guest-11.webp",
    width: 941,
    height: 1671,
  },
  {
    id: 11,
    name: "गोस्वामी श्री व्रजराजकुमारजी महोदयश्री",
    title: "",
    image: "/guests/guest-02.webp",
    width: 941,
    height: 1672,
  },
];

export interface DarshanItem {
  date: string;
  title: string;
  quote: string;
  image: string;
  audio?: string;
}

export const DHAMS: DarshanItem[] = [
  {
    date: "26 दिसम्बर",
    title: "श्री लक्ष्मी वेंकटेश भगवान तिरुपति दर्शन",
    quote:
      "श्रीराधा गोपाल प्रभुका दिव्य स्वर्ण श्रृंगार, साथ हि श्रीदेवी-भूदेवी के दर्शन। श्री ठाकुरजी का आचार्य स्वरूप द्वारा अर्चन, मंगल आरती। तेलुगु संगीत-वाद्य संकीर्तन.. कुचिपुड़ी नृत्य प्रस्तुति। भव्य गोपुरम और स्वर्ण मंडित आनंद निलय विमान में विराजित श्री राधागोपालप्रभु के दर्शन व तिरुपति का प्रसाद भाव एवं गोविंदा.... गोविंदा कीर्तन का आनंद।",
    image: "/temples/tirupati.webp",
    audio: "/audio/darshan/tirupati.mp3",
  },
  {
    date: "27 दिसम्बर",
    title: "श्री द्वारिकापुरी दर्शन",
    quote:
      "श्री ठाकुरजी का राजाधिराज श्रृंगार, जगत मंदिर का दिव्य दृश्य, सुंदर रास गरबा नृत्य, मीठे-मीठे गुजराती भजन, भव्य द्वारिकाधीशजी की आरती, विशाल ध्वजा पधरावनी, श्रीठाकुरजी का छप्पन भोग, सांवल शाह की गादी का दर्शन। साथ ही “द्वारिकानो नाथ म्हारो राजा रणछोड़ छे” भजन-कीर्तन का आनंद।",
    image: "/temples/dwarka.webp",
    audio: "/audio/darshan/dwarka.mp3",
  },
  {
    date: "28 दिसम्बर",
    title: "श्री पंढरपुर धाम दर्शन",
    quote:
      "श्री राधागोपाल प्रभुका विठोबा रखुमाई रूप में दर्शन, वारकरी भक्तों का गजर कीर्तन, रिंगण, फुगडी आदि महाराष्ट्र की वारकरी नृत्यकला का आनंद। पंढरपुर का प्रसाद, ज्ञानोबा तुकोबा की पालकी यात्रा दर्शन.. श्री रस कुंज की सुन्दर पंढरपुर मन्दिर भाव की सज्जा व साथ ही रामकृष्ण हरि... विठ्ठल माझा माझा माझा.. कीर्तन का आनंद... श्री पांडुरंग भगवान की महाआरती।",
    image: "/temples/pandharpur.webp",
    audio: "/audio/darshan/pandharpur.mp3",
  },
  {
    date: "29 दिसम्बर",
    title: "श्री जगन्नाथ पुरी दर्शन",
    quote:
      "श्री ठाकुरजी का जगन्नाथ वेश में श्रृंगार। पूरे कुंज की श्री पुरी मंदिर जैसी छटा, श्री जगन्नाथ जी के सेवक पुजारी जी आदि के दर्शन होंगे। ओडिसी नृत्य की छटा, श्रीमन्दिर के मंगलमय वाद्य, अद्भुत श्री जगन्नाथ जी का महाप्रसाद भाव एवं श्री जगन्नाथ चक्का नयन भजन का आनंद।",
    image: "/temples/jagannath.webp",
    audio: "/audio/darshan/jagannath.mp3",
  },
  {
    date: "30 दिसम्बर",
    title: "श्री वृन्दावन धाम दर्शन",
    quote:
      "श्री राधा गोपाल प्रभुका सुमधुर दुल्हा-दुल्हिन श्रृंगार, ब्रज के रसिक संतों, भक्त वैष्णवों के दर्शन, श्रीठाकुरजी के सन्मुख रसिकों की वाणी का गान, ब्रज भाव से ऋतु अनुसार श्रीरस कुंज की मधुर सज्जा, अष्ट सखियों के दर्शन, ब्रज के लोक गीत, लोकनृत्य, मयूर नृत्य, चरकुला का दर्शन। साथ ही श्रीराधा रानी का भजनों के आनंद, मधुर प्रसाद - चटपटे व्यंजन।",
    image: "/temples/vrindavan.webp",
    audio: "/audio/darshan/vrindavan.mp3",
  },
  {
    date: "31 दिसम्बर",
    title: "श्री नाथद्वारा धाम दर्शन",
    quote:
      "श्रीनाथजी की दिव्य झांकी, श्री राधागोपालप्रभु का विशेष मुकुट-काछनी श्रृंगार। अष्ट सखाओं की पदावली पर शास्त्रीय नृत्य प्रस्तुति, श्री कुंज की श्री नाथद्वारा भाव से साज सज्जा। श्रीनाथजी के भजनों पर बैंड वादन.. श्रीनाथद्वारा के रसिक भक्त-वैष्णवों के दर्शन, श्रीजी बाबा का दिव्य प्रसाद व “घणी खम्मा घणी खम्मा घणी रे खम्मा, म्हारा श्रीजी बाबा ने घणी रे खम्मा” भजन का विशेष आनंद।",
    image: "/temples/nathdwara.webp",
    audio: "/audio/darshan/nathdwara.mp3",
  },
];
