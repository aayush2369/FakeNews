import { AnalysisResult, Prediction } from '../types';

const mockResults: AnalysisResult[] = [
  {
    "id": 1,
    "prediction": Prediction.LikelyFake,
    "confidenceScore": 89,
    "subscores": {
      "language": 92,
      "emotional": 85,
      "factual": 34,
      "source": 20
    },
    "reasoning": "The article uses highly emotional and sensational language, typical of misinformation campaigns. There are several factual inaccuracies that contradict reports from established news agencies. The source has a known history of publishing biased content.",
    "reasoning_hi": "यह लेख अत्यधिक भावनात्मक और सनसनीखेज भाषा का उपयोग करता है, जो गलत सूचना अभियानों की खासियत है। इसमें कई तथ्यात्मक अशुद्धियाँ हैं जो स्थापित समाचार एजेंसियों की रिपोर्टों का खंडन करती हैं। स्रोत का पक्षपाती सामग्री प्रकाशित करने का एक ज्ञात इतिहास है।",
    "supportingSources": [
      { "title": "Fabricated News Outlet Watch", "url": "https://example.com/source-watch" }
    ],
    "contradictingSources": [
      { "title": "Reuters: Official Event Report", "url": "https://www.reuters.com" },
      { "title": "Associated Press: Fact Check", "url": "https://www.apnews.com" },
      { "title": "BBC News: In-depth Analysis", "url": "https://www.bbc.com/news" }
    ]
  },
  {
    "id": 2,
    "prediction": Prediction.LikelyLegitimate,
    "confidenceScore": 95,
    "subscores": {
      "language": 98,
      "emotional": 25,
      "factual": 92,
      "source": 98
    },
    "reasoning": "The article is well-sourced, citing multiple reputable scientific studies and expert interviews. The language is neutral and objective. The publisher is a highly respected international news organization with stringent editorial standards.",
    "reasoning_hi": "यह लेख अच्छी तरह से सोर्स किया गया है, जिसमें कई प्रतिष्ठित वैज्ञानिक अध्ययनों और विशेषज्ञ साक्षात्कारों का हवाला दिया गया है। भाषा तटस्थ और वस्तुनिष्ठ है। प्रकाशक एक अत्यधिक सम्मानित अंतरराष्ट्रीय समाचार संगठन है जिसके कड़े संपादकीय मानक हैं।",
    "supportingSources": [
      { "title": "The Guardian: Science Weekly", "url": "https://www.theguardian.com/science" },
      { "title": "United Nations Official Report", "url": "https://www.un.org" },
      { "title": "Nature Journal Publication", "url": "https://www.nature.com" }
    ],
    "contradictingSources": []
  },
  {
    "id": 3,
    "prediction": Prediction.Uncertain,
    "confidenceScore": 55,
    "subscores": {
      "language": 75,
      "emotional": 60,
      "factual": 45,
      "source": 40
    },
    "reasoning": "The article reports on a developing story with limited available information. While the source is moderately reliable, it relies heavily on anonymous sources. Some claims are not yet verifiable. Caution is advised until more information is available from primary sources.",
    "reasoning_hi": "यह लेख एक विकासशील कहानी पर रिपोर्ट करता है जिसमें सीमित जानकारी उपलब्ध है। जबकि स्रोत मामूली रूप से विश्वसनीय है, यह गुमनाम स्रोतों पर बहुत अधिक निर्भर करता है। कुछ दावे अभी तक सत्यापन योग्य नहीं हैं। जब तक प्राथमिक स्रोतों से अधिक जानकारी उपलब्ध न हो, सावधानी बरतने की सलाह दी जाती है।",
    "supportingSources": [
      { "title": "Local News Outlet A", "url": "https://example.com/local-a" }
    ],
    "contradictingSources": [
        { "title": "Official Press Release (No mention)", "url": "https://example.com/official" }
    ]
  }
];

export default mockResults;
