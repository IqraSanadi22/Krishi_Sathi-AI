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

type Translations = Record<LangKey, Record<'en' | 'kn' | 'hi', string>>

export const t: Translations = {
  appName:   { en: 'KrishiSathi AI', kn: 'ಕೃಷಿಸಾಥಿ AI', hi: 'कृषिसाथी AI' },
  tagline:   { en: 'Smart Crop Care, Better Farming', kn: 'ಸ್ಮಾರ್ಟ್ ಬೆಳೆ ಆರೈಕೆ, ಉತ್ತಮ ಕೃಷಿ', hi: 'स्मार्ट फसल देखभाल, बेहतर खेती' },
  homeIntro: {
    en: 'Upload a photograph of your crop leaf and get AI-powered disease identification with management guidance in your language.',
    kn: 'ನಿಮ್ಮ ಬೆಳೆ ಎಲೆಯ ಫೋಟೋ ಅಪ್‌ಲೋಡ್ ಮಾಡಿ ಮತ್ತು ನಿಮ್ಮ ಭಾಷೆಯಲ್ಲಿ AI-ಚಾಲಿತ ರೋಗ ಗುರುತಿಸುವಿಕೆ ಮತ್ತು ನಿರ್ವಹಣಾ ಮಾರ್ಗದರ್ಶನ ಪಡೆಯಿರಿ.',
    hi:  'अपनी फसल की पत्ती की तस्वीर अपलोड करें और अपनी भाषा में AI-संचालित रोग पहचान और प्रबंधन मार्गदर्शन प्राप्त करें।',
  },
  detectButton: { en: 'Identify Crop Disease', kn: 'ಬೆಳೆ ರೋಗ ಗುರುತಿಸಿ', hi: 'फसल रोग पहचानें' },
  howItWorks:   { en: 'How It Works', kn: 'ಇದು ಹೇಗೆ ಕಾರ್ಯ ನಿರ್ವಹಿಸುತ್ತದೆ', hi: 'यह कैसे काम करता है' },
  howStep1:  { en: 'Upload or capture a leaf photo', kn: 'ಎಲೆ ಫೋಟೋ ಅಪ್‌ಲೋಡ್ ಅಥವಾ ಕ್ಯಾಪ್ಚರ್ ಮಾಡಿ', hi: 'पत्ती की फोटो अपलोड करें या कैप्चर करें' },
  howStep2:  { en: 'AI analyses the image for disease patterns', kn: 'AI ರೋಗ ಮಾದರಿಗಳಿಗಾಗಿ ಚಿತ್ರವನ್ನು ವಿಶ್ಲೇಷಿಸುತ್ತದೆ', hi: 'AI रोग पैटर्न के लिए छवि का विश्लेषण करता है' },
  howStep3:  { en: 'Receive guidance in your language', kn: 'ನಿಮ್ಮ ಭಾಷೆಯಲ್ಲಿ ಮಾರ್ಗದರ್ಶನ ಪಡೆಯಿರಿ', hi: 'अपनी भाषा में मार्गदर्शन प्राप्त करें' },
  benefits:   { en: 'Benefits for Farmers', kn: 'ರೈತರಿಗೆ ಪ್ರಯೋಜನಗಳು', hi: 'किसानों के लिए लाभ' },
  benefit1:  { en: 'Quick disease identification from photos', kn: 'ಫೋಟೋಗಳಿಂದ ತ್ವರಿತ ರೋಗ ಗುರುತಿಸುವಿಕೆ', hi: 'फोटो से त्वरित रोग पहचान' },
  benefit2:  { en: 'Guidance in Kannada, Hindi, and English', kn: 'ಕನ್ನಡ, ಹಿಂದಿ ಮತ್ತು ಇಂಗ್ಲಿಷ್‌ನಲ್ಲಿ ಮಾರ್ಗದರ್ಶನ', hi: 'कन्नड़, हिंदी और अंग्रेजी में मार्गदर्शन' },
  benefit3:  { en: 'Science-backed prevention recommendations', kn: 'ವಿಜ್ಞಾನ-ಆಧಾರಿತ ತಡೆಗಟ್ಟುವ ಶಿಫಾರಸುಗಳು', hi: 'विज्ञान-समर्थित रोकथाम की सिफारिशें' },
  benefit4:  { en: 'Works on mobile phones and computers', kn: 'ಮೊಬೈಲ್ ಫೋನ್ ಮತ್ತು ಕಂಪ್ಯೂಟರ್‌ಗಳಲ್ಲಿ ಕಾರ್ಯನಿರ್ವಹಿಸುತ್ತದೆ', hi: 'मोबाइल फोन और कंप्यूटर पर काम करता है' },
  uploadTitle:  { en: 'Upload Crop Leaf Image', kn: 'ಬೆಳೆ ಎಲೆ ಚಿತ್ರ ಅಪ್‌ಲೋಡ್ ಮಾಡಿ', hi: 'फसल पत्ती छवि अपलोड करें' },
  uploadDrag:   { en: 'Drag and drop an image here', kn: 'ಇಲ್ಲಿ ಚಿತ್ರವನ್ನು ಎಳೆದು ಬಿಡಿ', hi: 'यहाँ एक छवि खींचें और छोड़ें' },
  uploadOr:     { en: 'or', kn: 'ಅಥವಾ', hi: 'या' },
  uploadCamera: { en: 'Take Photo', kn: 'ಫೋಟೋ ತೆಗೆಯಿರಿ', hi: 'फोटो लें' },
  uploadBrowse: { en: 'Browse Files', kn: 'ಫೈಲ್‌ಗಳನ್ನು ಬ್ರೌಸ್ ಮಾಡಿ', hi: 'फ़ाइलें ब्राउज़ करें' },
  uploadRemove: { en: 'Remove Image', kn: 'ಚಿತ್ರ ತೆಗೆದುಹಾಕಿ', hi: 'छवि हटाएँ' },
  uploadAreaLabel: { en: 'Image upload area', kn: 'ಚಿತ್ರ ಅಪ್‌ಲೋಡ್ ಪ್ರದೇಶ', hi: 'छवि अपलोड क्षेत्र' },
  uploadValidTypes: { en: 'Accepts JPEG, PNG, WebP, and GIF images', kn: 'JPEG, PNG, WebP ಮತ್ತು GIF ಚಿತ್ರಗಳನ್ನು ಸ್ವೀಕರಿಸುತ್ತದೆ', hi: 'JPEG, PNG, WebP और GIF छवियाँ स्वीकार करता है' },
  uploadMaxSize:   { en: 'Maximum file size: 10 MB', kn: 'ಗರಿಷ್ಠ ಫೈಲ್ ಗಾತ್ರ: 10 MB', hi: 'अधिकतम फ़ाइल आकार: 10 MB' },
  uploadAnalyse:  { en: 'Analyse Image', kn: 'ಚಿತ್ರ ವಿಶ್ಲೇಷಿಸಿ', hi: 'छवि का विश्लेषण करें' },
  predicting:   { en: 'Analysing your image…', kn: 'ನಿಮ್ಮ ಚಿತ್ರ ವಿಶ್ಲೇಷಿಸಲಾಗುತ್ತಿದೆ…', hi: 'आपकी छवि का विश्लेषण हो रहा है…' },
  predResults:  { en: 'Prediction Results', kn: 'ಭವಿಷ್ಯ ಫಲಿತಾಂಶಗಳು', hi: 'पूर्वानुमान परिणाम' },
  predScore:    { en: 'Model Score', kn: 'ಮಾದರಿ ಅಂಕ', hi: 'मॉडल स्कोर' },
  modelScore:   { en: 'Score', kn: 'ಅಂಕ', hi: 'स्कोर' },
  disclaimer:   { en: 'Important Disclaimer', kn: 'ಮುಖ್ಯ ಮಾಹಿತಿ', hi: 'महत्वपूर्ण अस्वीकरण' },
  getGuidance:  { en: 'Get Management Guidance', kn: 'ನಿರ್ವಹಣಾ ಮಾರ್ಗದರ್ಶನ ಪಡೆಯಿರಿ', hi: 'प्रबंधन मार्गदर्शन प्राप्त करें' },
  loadingRec:   { en: 'Generating guidance…', kn: 'ಮಾರ್ಗದರ್ಶನ ರಚಿಸಲಾಗುತ್ತಿದೆ…', hi: 'मार्गदर्शन तैयार हो रहा है…' },
  guidanceTitle: { en: 'Disease Management Guidance', kn: 'ರೋಗ ನಿರ್ವಹಣಾ ಮಾರ್ಗದರ್ಶನ', hi: 'रोग प्रबंधन मार्गदर्शन' },
  recSource:    { en: 'Powered by', kn: 'ಸಹಾಯದಿಂದ', hi: 'द्वारा संचालित' },
  recSourceGemini:  { en: 'Google Gemini AI', kn: 'Google Gemini AI', hi: 'Google Gemini AI' },
  recSourceFallback: { en: 'Basic guidance (AI service unavailable)', kn: 'ಮೂಲ ಮಾರ್ಗದರ್ಶನ (AI ಸೇವೆ ಲಭ್ಯವಿಲ್ಲ)', hi: 'बुनियादी मार्गदर्शन (AI सेवा उपलब्ध नहीं)' },
  selectLanguage: { en: 'Select Language', kn: 'ಭಾಷೆ ಆಯ್ಕೆ ಮಾಡಿ', hi: 'भाषा चुनें' },
  langEn: { en: 'English', kn: 'English', hi: 'English' },
  langKn: { en: 'ಕನ್ನಡ', kn: 'ಕನ್ನಡ', hi: 'ಕನ್ನಡ' },
  langHi: { en: 'हिन्दी', kn: 'हिन्दी', hi: 'हिन्दी' },
  tryAnother: { en: 'Try Another Image', kn: 'ಮತ್ತೊಂದು ಚಿತ್ರ ಪ್ರಯತ್ನಿಸಿ', hi: 'दूसरी छवि आज़माएँ' },
  backHome:   { en: 'Back to Home', kn: 'ಮುಖ್ಯ ಪುಟಕ್ಕೆ ಹಿಂತಿರುಗಿ', hi: 'होम पर वापस जाएं' },
  expertWarning: {
    en: 'Always consult a certified agricultural expert or Krishi Vigyan Kendra (KVK) for confirmed diagnosis and safe treatment.',
    kn: 'ದೃಢೀಕರಿಸಿದ ರೋಗನಿರ್ಣಯ ಮತ್ತು ಸುರಕ್ಷಿತ ಚಿಕಿತ್ಸೆಗಾಗಿ ಯಾವಾಗಲೂ ಪ್ರಮಾಣಿತ ಕೃಷಿ ತಜ್ಞ ಅಥವಾ ಕೃಷಿ ವಿಜ್ಞಾನ ಕೇಂದ್ರ (KVK) ಅನ್ನು ಸಂಪರ್ಕಿಸಿ.',
    hi:  'पुष्टि किए गए निदान और सुरक्षित उपचार के लिए हमेशा एक प्रमाणित कृषि विशेषज्ञ या कृषि विज्ञान केंद्र (KVK) से परामर्श करें।',
  },
  footer:  { en: '© 2024 KrishiSathi AI · Smart Crop Care, Better Farming', kn: '© 2024 ಕೃಷಿಸಾಥಿ AI · ಸ್ಮಾರ್ಟ್ ಬೆಳೆ ಆರೈಕೆ, ಉತ್ತಮ ಕೃಷಿ', hi: '© 2024 कृषिसाथी AI · स्मार्ट फसल देखभाल, बेहतर खेती' },
  navHome:   { en: 'Home', kn: 'ಮುಖ್ಯ ಪುಟ', hi: 'होम' },
  navDetect: { en: 'Detect Disease', kn: 'ರೋಗ ಪತ್ತೆ ಮಾಡಿ', hi: 'रोग का पता लगाएं' },
  navAbout:  { en: 'About', kn: 'ನಮ್ಮ ಬಗ್ಗೆ', hi: 'हमारे बारे में' },
  analysing: { en: 'Analysing', kn: 'ವಿಶ್ಲೇಷಿಸುತ್ತಿದೆ', hi: 'विश्लेषण हो रहा है' },
  predRank:  { en: 'Prediction', kn: 'ಭವಿಷ್ಯ', hi: 'पूर्वानुमान' },
  uploadError: { en: 'Upload Error', kn: 'ಅಪ್‌ಲೋಡ್ ದೋಷ', hi: 'अपलोड त्रुटि' },
  predError:   { en: 'Prediction Error', kn: 'ಭವಿಷ್ಯ ದೋಷ', hi: 'पूर्वानुमान त्रुटि' },
  recError:    { en: 'Guidance Error', kn: 'ಮಾರ್ಗದರ್ಶನ ದೋಷ', hi: 'मार्गदर्शन त्रुटि' },
  lowConfidence: {
    en: 'Low Confidence Result',
    kn: 'ಕಡಿಮೆ ವಿಶ್ವಾಸಾರ್ಹ ಫಲಿತಾಂಶ',
    hi: 'कम विश्वास परिणाम',
  },
  confidenceNote: {
    en: 'The model score is below 50%. The image may not clearly show a recognisable plant disease. Please consult an agricultural expert.',
    kn: 'ಮಾದರಿ ಅಂಕ 50% ಕ್ಕಿಂತ ಕಡಿಮೆ. ಚಿತ್ರ ಸ್ಪಷ್ಟವಾದ ಸಸ್ಯ ರೋಗವನ್ನು ತೋರಿಸದಿರಬಹುದು. ಕೃಷಿ ತಜ್ಞರನ್ನು ಸಂಪರ್ಕಿಸಿ.',
    hi:  'मॉडल स्कोर 50% से कम है। हो सकता है कि छवि में कोई पहचानने योग्य पौधे की बीमारी स्पष्ट रूप से दिखाई न दे। कृपया एक कृषि विशेषज्ञ से परामर्श करें।',
  },
}

export function tr(key: LangKey, lang: 'en' | 'kn' | 'hi'): string {
  return t[key]?.[lang] ?? t[key]?.['en'] ?? key
}
