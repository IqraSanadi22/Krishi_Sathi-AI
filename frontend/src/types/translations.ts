// All UI string translations for English, Kannada, and Hindi
// Key → { en, kn, hi }

export type LangKey =
  | 'appName' | 'tagline' | 'homeIntro' | 'detectButton' | 'howItWorks'
  | 'howStep1' | 'howStep2' | 'howStep3' | 'benefits' | 'benefit1'
  | 'benefit2' | 'benefit3' | 'benefit4' | 'uploadTitle' | 'uploadDrag'
  | 'uploadOr' | 'uploadCamera' | 'uploadBrowse' | 'uploadRemove'
  | 'uploadAreaLabel' | 'uploadValidTypes' | 'uploadMaxSize' | 'uploadAnalyse' | 'predicting'
  | 'predResults' | 'predScore' | 'disclaimer' | 'getGuidance' | 'loadingRec'
  | 'guidanceTitle' | 'recSource' | 'recSourceGemini' | 'recSourceFallback'
  | 'selectLanguage' | 'langEn' | 'langKn' | 'langHi' | 'tryAnother'
  | 'backHome' | 'expertWarning' | 'footer' | 'navHome' | 'navDetect'
  | 'navAbout' | 'analysing' | 'predRank' | 'uploadError' | 'predError'
  | 'recError' | 'lowConfidence' | 'confidenceNote' | 'modelScore'
  | 'step1Badge' | 'step2Badge' | 'step3Badge'
  | 'sampleDemoTitle' | 'sampleDemoDesc'
  | 'audioListen' | 'audioStop' | 'copyAdvisory' | 'copied'
  | 'freeHelpline' | 'helplineNumber'

type Translations = Record<LangKey, Record<'en' | 'kn' | 'hi', string>>

export const t: Translations = {
  appName:   { en: 'KrishiSathi AI', kn: 'ಕೃಷಿಸಾಥಿ AI', hi: 'कृषिसाथी AI' },
  tagline:   { en: 'Intelligent Crop Diagnostics & Advisory', kn: 'ಬುದ್ಧಿವಂತ ಬೆಳೆ ರೋಗನಿರ್ಣಯ ಮತ್ತು ಸಲಹಾ ವ್ಯವಸ್ಥೆ', hi: 'बुद्धिमान फसल निदान और किसान सलाहकार प्रणाली' },
  homeIntro: {
    en: 'Empowering Indian farmers with instant, leaf-level disease detection and science-backed management in English, Kannada, and Hindi.',
    kn: 'ಕನ್ನಡ, ಹಿಂದಿ ಮತ್ತು ಇಂಗ್ಲಿಷ್‌ನಲ್ಲಿ ತ್ವರಿತ ಎಲೆ ರೋಗ ಪತ್ತೆ ಮತ್ತು ವಿಜ್ಞಾನ ಆಧಾರಿತ ನಿರ್ವಹಣೆಯೊಂದಿಗೆ ಭಾರತೀಯ ರೈತರನ್ನು ಸಬಲೀಕರಿಸುವುದು.',
    hi:  'कन्नड़, हिंदी और अंग्रेजी में त्वरित पत्ती रोग पहचान और विज्ञान-समर्थित प्रबंधन के साथ भारतीय किसानों को सशक्त बनाना।',
  },
  detectButton: { en: 'Scan Your Crop Now', kn: 'ಈಗಲೇ ನಿಮ್ಮ ಬೆಳೆಯನ್ನು ಸ್ಕ್ಯಾನ್ ಮಾಡಿ', hi: 'अभी अपनी फसल को स्कैन करें' },
  howItWorks:   { en: 'How KrishiSathi Works', kn: 'ಕೃಷಿಸಾಥಿ ಹೇಗೆ ಕಾರ್ಯನಿರ್ವಹಿಸುತ್ತದೆ', hi: 'कृषिसाथी कैसे काम करता है' },
  howStep1:  { en: 'Snap or upload a leaf photo', kn: 'ಎಲೆ ಫೋಟೋ ತೆಗೆಯಿರಿ ಅಥವಾ ಅಪ್‌ಲೋಡ್ ಮಾಡಿ', hi: 'पत्ती की फोटो लें या अपलोड करें' },
  howStep2:  { en: 'Neural network pinpoints disease indicators', kn: 'ನ್ಯೂರಲ್ ನೆಟ್‌ವರ್ಕ್ ರೋಗದ ಲಕ್ಷಣಗಳನ್ನು ಪತ್ತೆ ಮಾಡುತ್ತದೆ', hi: 'न्यूरल नेटवर्क रोग के लक्षणों का विश्लेषण करता है' },
  howStep3:  { en: 'Actionable advisory in your native language', kn: 'ನಿಮ್ಮ ಮಾತೃಭಾಷೆಯಲ್ಲಿ ಕಾರ್ಯಸಾಧ್ಯವಾದ ಸಲಹೆ ಪಡೆಯಿರಿ', hi: 'अपनी मातृभाषा में व्यावहारिक मार्गदर्शन प्राप्त करें' },
  benefits:   { en: 'Why Farmers Trust KrishiSathi', kn: 'ರೈತರು ಕೃಷಿಸಾಥಿಯನ್ನು ಏಕೆ ನಂಬುತ್ತಾರೆ', hi: 'किसान कृषिसाथी पर भरोसा क्यों करते हैं' },
  benefit1:  { en: 'Instant computer-vision diagnosis in under 3 seconds', kn: '3 ಸೆಕೆಂಡುಗಳಲ್ಲಿ ತ್ವರಿತ ಕಂಪ್ಯೂಟರ್ ದೃಷ್ಟಿ ರೋಗನಿರ್ಣಯ', hi: '3 सेकंड से भी कम समय में त्वरित कंप्यूटर विजन निदान' },
  benefit2:  { en: 'Native vernacular guidance in Kannada, Hindi & English', kn: 'ಕನ್ನಡ, ಹಿಂದಿ ಮತ್ತು ಇಂಗ್ಲಿಷ್‌ನಲ್ಲಿ ಸ್ಥಳೀಯ ಭಾಷಾ ಮಾರ್ಗದರ್ಶನ', hi: 'कन्नड़, हिंदी और अंग्रेजी में मूल भाषाई मार्गदर्शन' },
  benefit3:  { en: 'Strict zero-hallucination protocols — verified ICAR knowledge', kn: 'ದೃಢೀಕರಿಸಿದ ICAR ಜ್ಞಾನ — ನಕಲಿ ರಾಸಾಯನಿಕ ಶಿಫಾರಸುಗಳಿಲ್ಲ', hi: 'सत्यापित ICAR ज्ञान — कोई भ्रामक रासायनिक सिफारिश नहीं' },
  benefit4:  { en: 'Engineered for rural bandwidth and mobile cameras', kn: 'ಗ್ರಾಮೀಣ ನೆಟ್‌ವರ್ಕ್ ಮತ್ತು ಮೊಬೈಲ್ ಕ್ಯಾಮೆರಾಗಳಿಗೆ ಸೂಕ್ತವಾಗಿದೆ', hi: 'ग्रामीण नेटवर्क और मोबाइल कैमरों के लिए अनुकूलित' },
  uploadTitle:  { en: 'Leaf Photo Diagnosis', kn: 'ಎಲೆ ಫೋಟೋ ರೋಗನಿರ್ಣಯ', hi: 'पत्ती फोटो निदान' },
  uploadDrag:   { en: 'Drop your crop leaf photo here', kn: 'ನಿಮ್ಮ ಬೆಳೆ ಎಲೆ ಫೋಟೋವನ್ನು ಇಲ್ಲಿ ಎಳೆಯಿರಿ', hi: 'अपनी फसल की पत्ती की फोटो यहाँ छोड़ें' },
  uploadOr:     { en: 'or select from device', kn: 'ಅಥವಾ ಸಾಧನದಿಂದ ಆಯ್ಕೆಮಾಡಿ', hi: 'या डिवाइस से चुनें' },
  uploadCamera: { en: 'Take Photo', kn: 'ಕ್ಯಾಮೆರಾ ತೆರೆಯಿರಿ', hi: 'कैमरा खोलें' },
  uploadBrowse: { en: 'Browse Files', kn: 'ಫೈಲ್‌ಗಳನ್ನು ಬ್ರೌಸ್ ಮಾಡಿ', hi: 'फ़ाइलें ब्राउज़ करें' },
  uploadRemove: { en: 'Remove Image', kn: 'ಚಿತ್ರ ತೆಗೆದುಹಾಕಿ', hi: 'छवि हटाएँ' },
  uploadAreaLabel: { en: 'Image upload area', kn: 'ಚಿತ್ರ ಅಪ್‌ಲೋಡ್ ಪ್ರದೇಶ', hi: 'छवि अपलोड क्षेत्र' },
  uploadValidTypes: { en: 'Accepts JPEG, PNG, WebP, and GIF images', kn: 'JPEG, PNG, WebP ಮತ್ತು GIF ಚಿತ್ರಗಳನ್ನು ಸ್ವೀಕರಿಸುತ್ತದೆ', hi: 'JPEG, PNG, WebP और GIF छवियाँ स्वीकार करता है' },
  uploadMaxSize:   { en: 'Maximum file size: 10 MB', kn: 'ಗರಿಷ್ಠ ಫೈಲ್ ಗಾತ್ರ: 10 MB', hi: 'अधिकतम फ़ाइल आकार: 10 MB' },
  uploadAnalyse:  { en: 'Diagnose Leaf Symptoms', kn: 'ರೋಗ ಲಕ್ಷಣಗಳನ್ನು ಪತ್ತೆ ಮಾಡಿ', hi: 'रोग लक्षणों का निदान करें' },
  predicting:   { en: 'Analysing leaf visual patterns…', kn: 'ಎಲೆಯ ಮಾದರಿಗಳನ್ನು ವಿಶ್ಲೇಷಿಸಲಾಗುತ್ತಿದೆ…', hi: 'पत्ती के पैटर्न का विश्लेषण हो रहा है…' },
  predResults:  { en: 'Vision Model Predictions', kn: 'ದೃಷ್ಟಿ ಮಾದರಿ ಭವಿಷ್ಯ ಫಲಿತಾಂಶಗಳು', hi: 'विजन मॉडल पूर्वानुमान परिणाम' },
  predScore:    { en: 'Confidence Score', kn: 'ವಿಶ್ವಾಸಾರ್ಹತೆ ಅಂಕ', hi: 'विश्वास स्कोर' },
  modelScore:   { en: 'Score', kn: 'ಅಂಕ', hi: 'स्कोर' },
  disclaimer:   { en: 'Predictions indicate visual pattern matches from the PlantVillage dataset. Real field conditions vary; confirm with a local agricultural extension officer before treatment.', kn: 'ಫಲಿತಾಂಶಗಳು PlantVillage ಡೇಟಾಸೆಟ್‌ನಿಂದ ಮಾದರಿ ಹೋಲಿಕೆಯನ್ನು ತೋರಿಸುತ್ತವೆ. ಚಿಕಿತ್ಸೆ ನೀಡುವ ಮುನ್ನ ಸ್ಥಳೀಯ ಕೃಷಿ ಅಧಿಕಾರಿಯಿಂದ ದೃಢೀಕರಿಸಿ.', hi: 'परिणाम PlantVillage डेटासेट से पैटर्न मिलान दर्शाते हैं। उपचार से पहले स्थानीय कृषि अधिकारी से पुष्टि करें।' },
  getGuidance:  { en: 'Generate Management Advisory', kn: 'ರೋಗ ನಿರ್ವಹಣಾ ಸಲಹೆ ಪಡೆಯಿರಿ', hi: 'रोग प्रबंधन सलाह उत्पन्न करें' },
  loadingRec:   { en: 'Synthesizing agronomic guidance in your language…', kn: 'ನಿಮ್ಮ ಭಾಷೆಯಲ್ಲಿ ಕೃಷಿ ಮಾರ್ಗದರ್ಶನ ಸಿದ್ಧಪಡಿಸಲಾಗುತ್ತಿದೆ…', hi: 'आपकी भाषा में कृषि मार्गदर्शन तैयार किया जा रहा है…' },
  guidanceTitle: { en: 'Agronomic Disease Advisory', kn: 'ಕೃಷಿ ರೋಗ ನಿರ್ವಹಣಾ ಸಲಹೆ', hi: 'कृषि रोग प्रबंधन सलाह' },
  recSource:    { en: 'Intelligence Core', kn: 'ಇಂಟೆಲಿಜೆನ್ಸ್ ಸೋರ್ಸ್', hi: 'इंटेलिजेंस कोर' },
  recSourceGemini:  { en: 'Google Gemini Pro Reasoning', kn: 'Google Gemini Pro ರೀಸನಿಂಗ್', hi: 'Google Gemini Pro रीजनिंग' },
  recSourceFallback: { en: 'ICAR Curated Knowledge Base (Offline Fallback)', kn: 'ICAR ಸಂಯೋಜಿತ ಜ್ಞಾನ ಭಂಡಾರ (ಆಫ್‌ಲೈನ್)', hi: 'ICAR क्यूरेटेड ज्ञानकोश (ऑफ़लाइन फ़ॉलबैक)' },
  selectLanguage: { en: 'Language', kn: 'ಭಾಷೆ', hi: 'भाषा' },
  langEn: { en: 'English', kn: 'English', hi: 'English' },
  langKn: { en: 'ಕನ್ನಡ', kn: 'ಕನ್ನಡ', hi: 'ಕನ್ನಡ' },
  langHi: { en: 'हिन्दी', kn: 'हिन्दी', hi: 'हिन्दी' },
  tryAnother: { en: 'Scan Another Leaf', kn: 'ಮತ್ತೊಂದು ಎಲೆ ಸ್ಕ್ಯಾನ್ ಮಾಡಿ', hi: 'दूसरी पत्ती स्कैन करें' },
  backHome:   { en: 'Home Overview', kn: 'ಮುಖ್ಯ ಪುಟ', hi: 'होम ओवरव्यू' },
  expertWarning: {
    en: 'Safe Farming Notice: Never apply unprescribed chemicals. For definitive diagnosis and dosage, consult your local Krishi Vigyan Kendra (KVK).',
    kn: 'ಸುರಕ್ಷಿತ ಕೃಷಿ ಸೂಚನೆ: ಯಾವುದೇ ಅನಧಿಕೃತ ರಾಸಾಯನಿಕಗಳನ್ನು ಬಳಸಬೇಡಿ. ನಿಖರವಾದ ರೋಗನಿರ್ಣಯಕ್ಕಾಗಿ ನಿಮ್ಮ ಸ್ಥಳೀಯ ಕೃಷಿ ವಿಜ್ಞಾನ ಕೇಂದ್ರವನ್ನು (KVK) ಸಂಪರ್ಕಿಸಿ.',
    hi:  'सुरक्षित खेती सूचना: कभी भी गैर-अनुशंसित रसायनों का प्रयोग न करें। सटीक निदान के लिए अपने स्थानीय कृषि विज्ञान केंद्र (KVK) से संपर्क करें।',
  },
  footer:  { en: '© 2026 KrishiSathi AI · Built for Indian Farmers · Sustainable Agriculture Initiative', kn: '© 2026 ಕೃಷಿಸಾಥಿ AI · ಭಾರತೀಯ ರೈತರಿಗಾಗಿ ನಿರ್ಮಿಸಲಾಗಿದೆ · ಸುಸ್ಥಿರ ಕೃಷಿ ಉಪಕ್ರಮ', hi: '© 2026 कृषिसाथी AI · भारतीय किसानों के लिए निर्मित · सतत कृषि पहल' },
  navHome:   { en: 'Home', kn: 'ಮುಖಪುಟ', hi: 'होम' },
  navDetect: { en: 'Diagnose Crop', kn: 'ರೋಗ ಪತ್ತೆ', hi: 'रोग निदान' },
  navAbout:  { en: 'Technology & Ethics', kn: 'ತಂತ್ರಜ್ಞಾನ ಮತ್ತು ನೀತಿ', hi: 'तकनीक व नैतिकता' },
  analysing: { en: 'Analysing', kn: 'ವಿಶ್ಲೇಷಿಸುತ್ತಿದೆ', hi: 'विश्लेषण' },
  predRank:  { en: 'Rank', kn: 'ಶ್ರೇಣಿ', hi: 'रैंक' },
  uploadError: { en: 'Upload Issue', kn: 'ಅಪ್‌ಲೋಡ್ ಸಮಸ್ಯೆ', hi: 'अपलोड समस्या' },
  predError:   { en: 'Diagnosis Unavailable', kn: 'ರೋಗನಿರ್ಣಯ ಲಭ್ಯವಿಲ್ಲ', hi: 'निदान अनुपलब्ध' },
  recError:    { en: 'Advisory Engine Error', kn: 'ಸಲಹಾ ಎಂಜಿನ್ ದೋಷ', hi: 'सलाहकार इंजन त्रुटि' },
  lowConfidence: {
    en: 'Low Model Certainty',
    kn: 'ಕಡಿಮೆ ಮಾದರಿ ನಿಶ್ಚಿತತೆ',
    hi: 'कम मॉडल निश्चितता',
  },
  confidenceNote: {
    en: 'Visual confidence is below 50%. The leaf may be obscured, out of focus, or outside known dataset classes. Physical expert inspection is strongly advised.',
    kn: 'ವಿಶ್ವಾಸಾರ್ಹತೆ 50% ಕ್ಕಿಂತ ಕಡಿಮೆಯಿದೆ. ಎಲೆ ಸ್ಪಷ್ಟವಾಗಿಲ್ಲದಿರಬಹುದು. ಕೃಷಿ ತಜ್ಞರ ಭೌತಿಕ ತಪಾಸಣೆ ಅಗತ್ಯವಿದೆ.',
    hi:  'दृश्य विश्वास 50% से कम है। पत्ती स्पष्ट नहीं हो सकती है। कृषि विशेषज्ञ द्वारा प्रत्यक्ष निरीक्षण की सलाह दी जाती है।',
  },
  step1Badge: { en: 'Step 1: Capture', kn: 'ಹಂತ 1: ಫೋಟೋ', hi: 'चरण 1: फोटो' },
  step2Badge: { en: 'Step 2: Diagnosis', kn: 'ಹಂತ 2: ರೋಗನಿರ್ಣಯ', hi: 'चरण 2: निदान' },
  step3Badge: { en: 'Step 3: Advisory', kn: 'ಹಂತ 3: ಸಲಹೆ', hi: 'चरण 3: सलाह' },
  sampleDemoTitle: { en: 'Try an Instant Sample Leaf', kn: 'ತ್ವರಿತ ಮಾದರಿ ಎಲೆಯನ್ನು ಪ್ರಯತ್ನಿಸಿ', hi: 'त्वरित नमूना पत्ती आज़माएँ' },
  sampleDemoDesc: { en: 'No photo handy? Test the system immediately with calibrated field samples:', kn: 'ಫೋಟೋ ಇಲ್ವೇ? ಕ್ಯಾಲಿಬ್ರೇಟ್ ಮಾಡಿದ ಮಾದರಿಗಳೊಂದಿಗೆ ತಕ್ಷಣ ಪರೀಕ್ಷಿಸಿ:', hi: 'फोटो उपलब्ध नहीं है? कैलिब्रेटेड नमूनों के साथ तुरंत परीक्षण करें:' },
  audioListen: { en: 'Listen Aloud', kn: 'ಧ್ವನಿ ಆಲಿಸಿ', hi: 'आवाज़ में सुनें' },
  audioStop: { en: 'Stop Audio', kn: 'ಧ್ವನಿ ನಿಲ್ಲಿಸಿ', hi: 'आवाज़ रोकें' },
  copyAdvisory: { en: 'Copy Advisory', kn: 'ಸಲಹೆ ನಕಲಿಸಿ', hi: 'सलाह कॉपी करें' },
  copied: { en: 'Copied to Clipboard!', kn: 'ಕ್ಲಿಪ್‌ಬೋರ್ಡ್‌ಗೆ ನಕಲಿಸಲಾಗಿದೆ!', hi: 'कॉपी हो गया!' },
  freeHelpline: { en: 'Kisan Call Centre (Toll-Free)', kn: 'ಕಿಸಾನ್ ಕಾಲ್ ಸೆಂಟರ್ (ಉಚಿತ ಕರೆ)', hi: 'किसान कॉल सेंटर (टोल-फ्री)' },
  helplineNumber: { en: '1800-180-1551', kn: '1800-180-1551', hi: '1800-180-1551' },
}

export function tr(key: LangKey, lang: 'en' | 'kn' | 'hi'): string {
  return t[key]?.[lang] ?? t[key]?.['en'] ?? key
}
