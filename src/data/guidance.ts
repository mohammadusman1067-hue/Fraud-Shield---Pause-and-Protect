import type { EmergencyCategory, Language, ScamAnalysisResult } from '../types';

export interface UIStrings {
  appName: string;
  familyContactBtn: string;
  familySavedLabel: string;
  calmHeadline: string;
  calmSubhead: string;
  triggersSectionTitle: string;
  triggersSectionHint: string;
  triggerDigitalTitle: string;
  triggerDigitalDesc: string;
  triggerBankTitle: string;
  triggerBankDesc: string;
  triggerLinkTitle: string;
  triggerLinkDesc: string;
  checkerTitle: string;
  checkerSubtitle: string;
  pasteLabel: string;
  pastePlaceholder: string;
  uploadLabel: string;
  uploadHint: string;
  removeImage: string;
  consentLabel: string;
  analyzeBtn: string;
  analyzingBtn: string;
  analyzingStatus: string;
  privacyRule: string;
  sampleTitle: string;
  sampleNote: string;
  stopBannerMain: string;
  stopBannerSub: string;
  riskLabels: {
    high: string;
    medium: string;
    low: string;
  };
  confidenceLabels: {
    high: string;
    medium: string;
    low: string;
  };
  riskTitle: string;
  confidenceTitle: string;
  clarificationTitle: string;
  clarificationActionHint: string;
  addMoreContextBtn: string;
  oneActionEyebrow: string;
  nextStepBtn: string;
  prevStepBtn: string;
  stepCounter: string;
  whatTheyWantTitle: string;
  tacticsTitle: string;
  suspiciousPhrasesTitle: string;
  noPhrasesFound: string;
  exitAndVerifyTitle: string;
  spokenScriptTitle: string;
  spokenScriptHint: string;
  listenBtn: string;
  stopListenBtn: string;
  ttsUnavailable: string;
  alertFamilyBtn: string;
  setupFamilyFirstBtn: string;
  backHomeBtn: string;
  verifiedFactsTitle: string;
  sourcesTitle: string;
  caveatLabel: string;
  helplineBanner: string;
  familyModalTitle: string;
  familyModalDesc: string;
  familyNameLabel: string;
  familyNamePlaceholder: string;
  familyPhoneLabel: string;
  familyPhonePlaceholder: string;
  familySaveBtn: string;
  familyRemoveBtn: string;
  cancelBtn: string;
  whatsappModalTitle: string;
  whatsappModalDesc: string;
  whatsappToLabel: string;
  whatsappMessageLabel: string;
  whatsappConfirmBtn: string;
  errorPrefix: string;
  errorEmptyInput: string;
  errorConsentRequired: string;
  errorInvalidPhone: string;
  errorInvalidFile: string;
  errorFileTooLarge: string;
}

export const UI_COPY: Record<Language, UIStrings> = {
  en: {
    appName: 'Pause & Protect',
    familyContactBtn: 'Family Contact',
    familySavedLabel: 'Saved',
    calmHeadline: 'Stop. Take a slow breath.',
    calmSubhead:
      'Real police, banks, and government officers never rush you to pay money or stay on a secret video call.',
    triggersSectionTitle: 'What is happening right now?',
    triggersSectionHint: 'Tap one button for immediate step-by-step safety help.',
    triggerDigitalTitle: 'Digital Arrest / Police Threat',
    triggerDigitalDesc: 'Video call or threat claiming CBI, Police, Customs, or court warrant.',
    triggerBankTitle: 'Bank / KYC / Payment Threat',
    triggerBankDesc: 'Warning about account freeze, KYC expiry, OTP, or urgent UPI request.',
    triggerLinkTitle: 'Suspicious Message / Link',
    triggerLinkDesc: 'Unknown parcel, job, lottery, or urgent link asking you to tap or pay.',
    checkerTitle: 'Check a message or screenshot',
    checkerSubtitle:
      'Never paste your OTP, PIN, password, Aadhaar, or bank login details.',
    pasteLabel: 'Paste the message here',
    pastePlaceholder: 'Paste the SMS, WhatsApp text, or what the caller said...',
    uploadLabel: 'Upload a screenshot',
    uploadHint: 'PNG, JPEG, or WebP · max 4 MB',
    removeImage: 'Remove screenshot',
    consentLabel:
      'I give permission to check this message or screenshot right now. It is never stored or used for monitoring.',
    analyzeBtn: 'Check Safely Now',
    analyzingBtn: 'Checking safely...',
    analyzingStatus: 'Checking for threats, fake urgency, impersonation, and payment pressure...',
    privacyRule: 'We never ask for OTPs, PINs, passwords, bank logins, or Aadhaar.',
    sampleTitle: 'Try a sample test message',
    sampleNote: 'Synthetic examples for quick demonstration',
    stopBannerMain: 'STOP. DO NOT TRANSFER MONEY OR SHARE OTPs.',
    stopBannerSub: 'Pause right now. Real authorities never force instant payment.',
    riskLabels: {
      high: 'High Risk Warning',
      medium: 'Medium Risk Caution',
      low: 'Low Visible Risk',
    },
    confidenceLabels: {
      high: 'High Confidence',
      medium: 'Medium Confidence',
      low: 'Low Confidence',
    },
    riskTitle: 'Risk Assessment',
    confidenceTitle: 'Evidence Clarity',
    clarificationTitle: 'We need a little more clarity before guessing',
    clarificationActionHint: 'Share a clearer screenshot or add a short note below.',
    addMoreContextBtn: 'Add clearer screenshot or details',
    oneActionEyebrow: 'Do This One Thing Now',
    nextStepBtn: 'Next Step',
    prevStepBtn: 'Previous Step',
    stepCounter: 'Step',
    whatTheyWantTitle: 'What they want you to believe',
    tacticsTitle: 'How this message pressures your mind',
    suspiciousPhrasesTitle: 'Exact warning phrases found',
    noPhrasesFound: 'No clear warning phrases stood out in the text provided.',
    exitAndVerifyTitle: 'Exit safely and verify on your own',
    spokenScriptTitle: 'Read or play this to end the call safely',
    spokenScriptHint: 'Short, calm words you can repeat clearly.',
    listenBtn: 'Listen Aloud',
    stopListenBtn: 'Stop Voice',
    ttsUnavailable: 'Voice playback is unavailable on this browser.',
    alertFamilyBtn: 'Alert Family on WhatsApp',
    setupFamilyFirstBtn: 'Add Family WhatsApp to Alert',
    backHomeBtn: 'Emergency Home (Start Over)',
    verifiedFactsTitle: 'Verified facts to keep you safe',
    sourcesTitle: 'Official Indian Government Sources',
    caveatLabel: 'Important Safety Note',
    helplineBanner: 'Urgent official cybercrime help in India: Dial 1930 or visit cybercrime.gov.in',
    familyModalTitle: 'Trusted Family WhatsApp Contact',
    familyModalDesc:
      'Saved only on this device so you can alert someone you trust quickly. We never send messages automatically.',
    familyNameLabel: 'Family member name',
    familyNamePlaceholder: 'e.g., Son / Daughter / Spouse',
    familyPhoneLabel: 'Indian WhatsApp mobile number',
    familyPhonePlaceholder: '10-digit number (e.g., 9876543210)',
    familySaveBtn: 'Save Contact on This Device',
    familyRemoveBtn: 'Remove Saved Contact',
    cancelBtn: 'Cancel',
    whatsappModalTitle: 'Confirm Before Opening WhatsApp',
    whatsappModalDesc:
      'Review this emergency message. WhatsApp will open only after you press Confirm.',
    whatsappToLabel: 'Sending to',
    whatsappMessageLabel: 'Message preview',
    whatsappConfirmBtn: 'Confirm & Open WhatsApp',
    errorPrefix: 'Could not complete check:',
    errorEmptyInput: 'Please paste a message or upload a screenshot first.',
    errorConsentRequired: 'Please tick the permission box above before checking.',
    errorInvalidPhone: 'Please enter a valid 10-digit Indian mobile number.',
    errorInvalidFile: 'Please choose a PNG, JPEG, or WebP screenshot image.',
    errorFileTooLarge: 'Please choose a screenshot smaller than 4 MB.',
  },
  hi: {
    appName: 'Pause & Protect',
    familyContactBtn: 'परिवार संपर्क',
    familySavedLabel: 'सहेजा गया',
    calmHeadline: 'रुकें। गहरी सांस लें।',
    calmSubhead:
      'असली पुलिस, बैंक या सरकारी अधिकारी कभी भी तुरंत पैसे भेजने या गुप्त वीडियो कॉल पर रहने का दबाव नहीं डालते।',
    triggersSectionTitle: 'अभी क्या हो रहा है?',
    triggersSectionHint: 'तुरंत मदद पाने के लिए नीचे एक बटन दबाएं।',
    triggerDigitalTitle: 'डिजिटल अरेस्ट / पुलिस धमकी',
    triggerDigitalDesc: 'वीडियो कॉल या संदेश जिसमें CBI, पुलिस, कस्टम या वारंट की धमकी हो।',
    triggerBankTitle: 'बैंक / KYC / पेमेंट धमकी',
    triggerBankDesc: 'खाता बंद होने, KYC अपडेट, OTP या तुरंत UPI पैसे भेजने का दबाव।',
    triggerLinkTitle: 'संदिग्ध संदेश / लिंक',
    triggerLinkDesc: 'अनजान पार्सल, लॉटरी, नौकरी या तुरंत क्लिक करने वाला संदिग्ध लिंक।',
    checkerTitle: 'संदेश या स्क्रीनशॉट जांचें',
    checkerSubtitle:
      'कृपया कभी भी अपना OTP, PIN, पासवर्ड, आधार या बैंक लॉगिन जानकारी न लिखें।',
    pasteLabel: 'संदेश यहाँ पेस्ट करें',
    pastePlaceholder: 'SMS, WhatsApp संदेश या कॉलर ने जो कहा, यहाँ लिखें...',
    uploadLabel: 'स्क्रीनशॉट अपलोड करें',
    uploadHint: 'PNG, JPEG, या WebP · अधिकतम 4 MB',
    removeImage: 'स्क्रीनशॉट हटाएं',
    consentLabel:
      'मैं केवल अभी सुरक्षा जांच के लिए यह संदेश या स्क्रीनशॉट दिखाने की अनुमति देता/देती हूँ। इसे कहीं सेव नहीं किया जाएगा।',
    analyzeBtn: 'अभी सुरक्षित जांच करें',
    analyzingBtn: 'सुरक्षा जांच हो रही है...',
    analyzingStatus: 'धमकी, नकली जल्दी, अधिकारी बनने का नाटक और पैसों के दबाव की जांच हो रही है...',
    privacyRule: 'हम कभी OTP, PIN, पासवर्ड, बैंक खाता या आधार जानकारी नहीं मांगते।',
    sampleTitle: 'उदाहरण संदेश से जांच कर देखें',
    sampleNote: 'डेमो के लिए नकली उदाहरण',
    stopBannerMain: 'रुकें। पैसे न भेजें और न ही OTP बताएं।',
    stopBannerSub: 'अभी ठहरें। असली अधिकारी कभी तुरंत पैसे नहीं मांगते।',
    riskLabels: {
      high: 'उच्च जोखिम चेतावनी',
      medium: 'मध्यम जोखिम सावधानी',
      low: 'कम स्पष्ट जोखिम',
    },
    confidenceLabels: {
      high: 'स्पष्ट प्रमाण',
      medium: 'मध्यम स्पष्टता',
      low: 'कम स्पष्टता',
    },
    riskTitle: 'जोखिम स्तर',
    confidenceTitle: 'जानकारी की स्पष्टता',
    clarificationTitle: 'अनुमान लगाने से पहले थोड़ी और जानकारी चाहिए',
    clarificationActionHint: 'कृपया साफ स्क्रीनशॉट अपलोड करें या नीचे थोड़ी जानकारी जोड़ें।',
    addMoreContextBtn: 'साफ स्क्रीनशॉट या जानकारी जोड़ें',
    oneActionEyebrow: 'अभी यह एक कदम उठाएं',
    nextStepBtn: 'अगला कदम',
    prevStepBtn: 'पिछला कदम',
    stepCounter: 'कदम',
    whatTheyWantTitle: 'वे आपको क्या यकीन दिलाना चाहते हैं',
    tacticsTitle: 'यह संदेश आपके मन पर कैसे दबाव डाल रहा है',
    suspiciousPhrasesTitle: 'संदेश में मिले संदिग्ध वाक्य',
    noPhrasesFound: 'दिए गए शब्दों में कोई स्पष्ट चेतावनी वाला वाक्य नहीं मिला।',
    exitAndVerifyTitle: 'सुरक्षित बाहर निकलें और खुद जांचें',
    spokenScriptTitle: 'कॉल सुरक्षित रूप से काटने के लिए इसे पढ़ें या सुनें',
    spokenScriptHint: 'छोटे, शांत शब्द जिन्हें आप आसानी से बोल सकते हैं।',
    listenBtn: 'सुनें',
    stopListenBtn: 'आवाज़ रोकें',
    ttsUnavailable: 'इस ब्राउज़र में आवाज़ चलाने की सुविधा उपलब्ध नहीं है।',
    alertFamilyBtn: 'WhatsApp पर परिवार को बताएं',
    setupFamilyFirstBtn: 'परिवार का WhatsApp नंबर जोड़ें',
    backHomeBtn: 'मुख्य सुरक्षा स्क्रीन पर लौटें',
    verifiedFactsTitle: 'आपको सुरक्षित रखने वाले प्रमाणित तथ्य',
    sourcesTitle: 'आधिकारिक भारतीय सरकारी स्रोत',
    caveatLabel: 'जरूरी सुरक्षा सूचना',
    helplineBanner: 'भारत में साइबर धोखाधड़ी की तुरंत मदद: 1930 पर कॉल करें या cybercrime.gov.in पर जाएं',
    familyModalTitle: 'भरोसेमंद परिवार का WhatsApp नंबर',
    familyModalDesc:
      'यह नंबर केवल आपके फोन में सेव रहेगा ताकि आप जल्दी मदद मांग सकें। हम अपने आप कोई संदेश नहीं भेजते।',
    familyNameLabel: 'परिवार के सदस्य का नाम',
    familyNamePlaceholder: 'जैसे: बेटा / बेटी / जीवनसाथी',
    familyPhoneLabel: 'भारतीय WhatsApp मोबाइल नंबर',
    familyPhonePlaceholder: '10 अंकों का नंबर (जैसे 9876543210)',
    familySaveBtn: 'इस डिवाइस पर सेव करें',
    familyRemoveBtn: 'सेव किया नंबर हटाएं',
    cancelBtn: 'रद्द करें',
    whatsappModalTitle: 'WhatsApp खोलने से पहले पुष्टि करें',
    whatsappModalDesc:
      'इस संदेश को जांच लें। आपके पुष्टि बटन दबाने के बाद ही WhatsApp खुलेगा।',
    whatsappToLabel: 'भेजा जा रहा है',
    whatsappMessageLabel: 'संदेश का पूर्वावलोकन',
    whatsappConfirmBtn: 'पुष्टि करें और WhatsApp खोलें',
    errorPrefix: 'जांच पूरी नहीं हो सकी:',
    errorEmptyInput: 'कृपया पहले कोई संदेश पेस्ट करें या स्क्रीनशॉट अपलोड करें।',
    errorConsentRequired: 'कृपया जांच से पहले अनुमति वाले बॉक्स पर टिक करें।',
    errorInvalidPhone: 'कृपया सही 10 अंकों का भारतीय मोबाइल नंबर डालें।',
    errorInvalidFile: 'कृपया PNG, JPEG या WebP स्क्रीनशॉट ही चुनें।',
    errorFileTooLarge: 'कृपया 4 MB से छोटा स्क्रीनशॉट चुनें।',
  },
  kn: {
    appName: 'Pause & Protect',
    familyContactBtn: 'ಕುಟುಂಬದ ಸಂಪರ್ಕ',
    familySavedLabel: 'ಉಳಿಸಲಾಗಿದೆ',
    calmHeadline: 'ನಿಲ್ಲಿಸಿ. ನಿಧಾನವಾಗಿ ಉಸಿರು ತೆಗೆದುಕೊಳ್ಳಿ.',
    calmSubhead:
      'ನಿಜವಾದ ಪೊಲೀಸರು, ಬ್ಯಾಂಕ್ ಅಥವಾ ಸರ್ಕಾರಿ ಅಧಿಕಾರಿಗಳು ಎಂದಿಗೂ ತಕ್ಷಣ ಹಣ ಕಳುಹಿಸಲು ಅಥವಾ ರಹಸ್ಯ ವೀಡಿಯೊ ಕರೆಯಲ್ಲಿರಲು ಒತ್ತಾಯಿಸುವುದಿಲ್ಲ.',
    triggersSectionTitle: 'ಈಗ ಏನಾಗುತ್ತಿದೆ?',
    triggersSectionHint: 'ತಕ್ಷಣದ ಸುರಕ್ಷತಾ ಸಹಾಯಕ್ಕಾಗಿ ಒಂದು ಗುಂಡಿಯನ್ನು ಒತ್ತಿರಿ.',
    triggerDigitalTitle: 'ಡಿಜಿಟಲ್ ಅರೆಸ್ಟ್ / ಪೊಲೀಸ್ ಬೆದರಿಕೆ',
    triggerDigitalDesc: 'CBI, ಪೊಲೀಸ್, ಕಸ್ಟಮ್ಸ್ ಅಥವಾ ವಾರಂಟ್ ಹೆಸರಿನಲ್ಲಿ ವೀಡಿಯೊ ಕರೆ ಅಥವಾ ಬೆದರಿಕೆ.',
    triggerBankTitle: 'ಬ್ಯಾಂಕ್ / KYC / ಪಾವತಿ ಬೆದರಿಕೆ',
    triggerBankDesc: 'ಖಾತೆ ಬ್ಲಾಕ್, KYC ಅಪ್‌ಡೇಟ್, OTP ಅಥವಾ ತುರ್ತು UPI ಹಣ ಕೇಳುವ ಸಂದೇಶ.',
    triggerLinkTitle: 'ಸಂಶಯಾಸ್ಪದ ಸಂದೇಶ / ಲಿಂಕ್',
    triggerLinkDesc: 'ಅಪರಿಚಿತ ಪಾರ್ಸೆಲ್, ಲಾಟರಿ, ಉದ್ಯೋಗ ಅಥವಾ ತಕ್ಷಣ ಕ್ಲಿಕ್ ಮಾಡಲು ಹೇಳುವ ಲಿಂಕ್.',
    checkerTitle: 'ಸಂದೇಶ ಅಥವಾ ಸ್ಕ್ರೀನ್‌ಶಾಟ್ ಪರಿಶೀಲಿಸಿ',
    checkerSubtitle:
      'ದಯವಿಟ್ಟು ಎಂದಿಗೂ OTP, PIN, ಪಾಸ್‌ವರ್ಡ್, ಆಧಾರ್ ಅಥವಾ ಬ್ಯಾಂಕ್ ಲಾಗಿನ್ ವಿವರಗಳನ್ನು ಹಾಕಬೇಡಿ.',
    pasteLabel: 'ಸಂದೇಶವನ್ನು ಇಲ್ಲಿ ಅಂಟಿಸಿ',
    pastePlaceholder: 'SMS, WhatsApp ಸಂದೇಶ ಅಥವಾ ಕರೆ ಮಾಡಿದವರು ಹೇಳಿದ್ದನ್ನು ಇಲ್ಲಿ ಹಾಕಿ...',
    uploadLabel: 'ಸ್ಕ್ರೀನ್‌ಶಾಟ್ ಅಪ್‌ಲೋಡ್ ಮಾಡಿ',
    uploadHint: 'PNG, JPEG, ಅಥವಾ WebP · ಗರಿಷ್ಠ 4 MB',
    removeImage: 'ಸ್ಕ್ರೀನ್‌ಶಾಟ್ ತೆಗೆದುಹಾಕಿ',
    consentLabel:
      'ತಕ್ಷಣದ ಸುರಕ್ಷತಾ ಪರಿಶೀಲನೆಗಾಗಿ ಮಾತ್ರ ಈ ಸಂದೇಶ ಅಥವಾ ಸ್ಕ್ರೀನ್‌ಶಾಟ್ ಪರೀಕ್ಷಿಸಲು ನಾನು ಅನುಮತಿ ನೀಡುತ್ತೇನೆ. ಇದನ್ನು ಎಲ್ಲಿಯೂ ಉಳಿಸಲಾಗುವುದಿಲ್ಲ.',
    analyzeBtn: 'ಈಗ ಸುರಕ್ಷಿತವಾಗಿ ಪರಿಶೀಲಿಸಿ',
    analyzingBtn: 'ಸುರಕ್ಷಿತವಾಗಿ ಪರಿಶೀಲಿಸಲಾಗುತ್ತಿದೆ...',
    analyzingStatus: 'ಬೆದರಿಕೆ, ನಕಲಿ ತುರ್ತು, ಅಧಿಕಾರಿ ವೇಷ ಮತ್ತು ಹಣದ ಒತ್ತಡವನ್ನು ಪರಿಶೀಲಿಸಲಾಗುತ್ತಿದೆ...',
    privacyRule: 'ನಾವು ಎಂದಿಗೂ OTP, PIN, ಪಾಸ್‌ವರ್ಡ್, ಬ್ಯಾಂಕ್ ವಿವರ ಅಥವಾ ಆಧಾರ್ ಕೇಳುವುದಿಲ್ಲ.',
    sampleTitle: 'ಮಾದರಿ ಸಂದೇಶದೊಂದಿಗೆ ಪರೀಕ್ಷಿಸಿ',
    sampleNote: 'ಪ್ರದರ್ಶನಕ್ಕಾಗಿ ಕೃತಕ ಉದಾಹರಣೆಗಳು',
    stopBannerMain: 'ನಿಲ್ಲಿಸಿ. ಹಣ ಕಳುಹಿಸಬೇಡಿ ಮತ್ತು OTP ಹಂಚಿಕೊಳ್ಳಬೇಡಿ.',
    stopBannerSub: 'ಈಗಲೇ ನಿಲ್ಲಿರಿ. ನಿಜವಾದ ಅಧಿಕಾರಿಗಳು ಎಂದಿಗೂ ತಕ್ಷಣ ಹಣ ಕೇಳುವುದಿಲ್ಲ.',
    riskLabels: {
      high: 'ಹೆಚ್ಚಿನ ಅಪಾಯದ ಎಚ್ಚರಿಕೆ',
      medium: 'ಮಧ್ಯಮ ಅಪಾಯದ ಎಚ್ಚರಿಕೆ',
      low: 'ಕಡಿಮೆ ಸ್ಪಷ್ಟ ಅಪಾಯ',
    },
    confidenceLabels: {
      high: 'ಹೆಚ್ಚಿನ ಸ್ಪಷ್ಟತೆ',
      medium: 'ಮಧ್ಯಮ ಸ್ಪಷ್ಟತೆ',
      low: 'ಕಡಿಮೆ ಸ್ಪಷ್ಟತೆ',
    },
    riskTitle: 'ಅಪಾಯದ ಮಟ್ಟ',
    confidenceTitle: 'ಸಾಕ್ಷ್ಯದ ಸ್ಪಷ್ಟತೆ',
    clarificationTitle: 'ಊಹಿಸುವ ಮೊದಲು ನಮಗೆ ಇನ್ನಷ್ಟು ಸ್ಪಷ್ಟತೆ ಬೇಕು',
    clarificationActionHint: 'ದಯವಿಟ್ಟು ಸ್ಪಷ್ಟವಾದ ಸ್ಕ್ರೀನ್‌ಶಾಟ್ ಅಪ್‌ಲೋಡ್ ಮಾಡಿ ಅಥವಾ ವಿವರ ಸೇರಿಸಿ.',
    addMoreContextBtn: 'ಸ್ಪಷ್ಟ ಸ್ಕ್ರೀನ್‌ಶಾಟ್ ಅಥವಾ ವಿವರ ಸೇರಿಸಿ',
    oneActionEyebrow: 'ಈಗ ಈ ಒಂದು ಕೆಲಸ ಮಾಡಿ',
    nextStepBtn: 'ಮುಂದಿನ ಹಂತ',
    prevStepBtn: 'ಹಿಂದಿನ ಹಂತ',
    stepCounter: 'ಹಂತ',
    whatTheyWantTitle: 'ಅವರು ನಿಮಗೆ ಏನನ್ನು ನಂಬಿಸಲು ಪ್ರಯತ್ನಿಸುತ್ತಿದ್ದಾರೆ',
    tacticsTitle: 'ಈ ಸಂದೇಶ ನಿಮ್ಮ ಮನಸ್ಸಿನ ಮೇಲೆ ಹೇಗೆ ಒತ್ತಡ ಹಾಕುತ್ತಿದೆ',
    suspiciousPhrasesTitle: 'ಕಂಡುಬಂದ ಎಚ್ಚರಿಕೆಯ ಪದಗಳು',
    noPhrasesFound: 'ನೀಡಿದ ಪಠ್ಯದಲ್ಲಿ ಸ್ಪಷ್ಟ ಎಚ್ಚರಿಕೆಯ ಪದಗಳು ಕಂಡುಬಂದಿಲ್ಲ.',
    exitAndVerifyTitle: 'ಸುರಕ್ಷಿತವಾಗಿ ಹೊರಬಂದು ಸ್ವತಃ ಪರಿಶೀಲಿಸಿ',
    spokenScriptTitle: 'ಕರೆಯನ್ನು ಸುರಕ್ಷಿತವಾಗಿ ಮುಗಿಸಲು ಇದನ್ನು ಓದಿ ಅಥವಾ ಕೇಳಿ',
    spokenScriptHint: 'ನೀವು ಸುಲಭವಾಗಿ ಹೇಳಬಹುದಾದ ಚಿಕ್ಕ, ಶಾಂತ ಮಾತುಗಳು.',
    listenBtn: 'ಧ್ವನಿಯಲ್ಲಿ ಕೇಳಿ',
    stopListenBtn: 'ಧ್ವನಿ ನಿಲ್ಲಿಸಿ',
    ttsUnavailable: 'ಈ ಬ್ರೌಸರ್‌ನಲ್ಲಿ ಧ್ವನಿ ಸೌಲಭ್ಯ ಲಭ್ಯವಿಲ್ಲ.',
    alertFamilyBtn: 'WhatsApp ಮೂಲಕ ಕುಟುಂಬಕ್ಕೆ ತಿಳಿಸಿ',
    setupFamilyFirstBtn: 'ಕುಟುಂಬದ WhatsApp ಸಂಖ್ಯೆ ಸೇರಿಸಿ',
    backHomeBtn: 'ಮುಖ್ಯ ಸುರಕ್ಷತಾ ಪರದೆಗೆ ಹಿಂತಿರುಗಿ',
    verifiedFactsTitle: 'ನಿಮ್ಮನ್ನು ಸುರಕ್ಷಿತವಾಗಿಡುವ ದೃಢೀಕೃತ ಸತ್ಯಗಳು',
    sourcesTitle: 'ಅಧಿಕೃತ ಭಾರತೀಯ ಸರ್ಕಾರಿ ಮೂಲಗಳು',
    caveatLabel: 'ಪ್ರಮುಖ ಸುರಕ್ಷತಾ ಸೂಚನೆ',
    helplineBanner: 'ಭಾರತದಲ್ಲಿ ತುರ್ತು ಸೈಬರ್ ಸಹಾಯ: 1930 ಗೆ ಕರೆ ಮಾಡಿ ಅಥವಾ cybercrime.gov.in ನೋಡಿ',
    familyModalTitle: 'ನಂಬಿಕಸ್ತ ಕುಟುಂಬದ WhatsApp ಸಂಪರ್ಕ',
    familyModalDesc:
      'ಈ ಸಂಖ್ಯೆ ನಿಮ್ಮ ಫೋನ್‌ನಲ್ಲಿ ಮಾತ್ರ ಉಳಿಯುತ್ತದೆ. ನಿಮ್ಮ ಒಪ್ಪಿಗೆ ಇಲ್ಲದೆ ಯಾವುದೇ ಸಂದೇಶವನ್ನು ಸ್ವಯಂಚಾಲಿತವಾಗಿ ಕಳುಹಿಸಲಾಗುವುದಿಲ್ಲ.',
    familyNameLabel: 'ಕುಟುಂಬದ ಸದಸ್ಯರ ಹೆಸರು',
    familyNamePlaceholder: 'ಉದಾ: ಮಗ / ಮಗಳು / ಸಂಗಾತಿ',
    familyPhoneLabel: 'ಭಾರತೀಯ WhatsApp ಮೊಬೈಲ್ ಸಂಖ್ಯೆ',
    familyPhonePlaceholder: '10 ಅಂಕಿಯ ಸಂಖ್ಯೆ (ಉದಾ: 9876543210)',
    familySaveBtn: 'ಈ ಸಾಧನದಲ್ಲಿ ಉಳಿಸಿ',
    familyRemoveBtn: 'ಉಳಿಸಿದ ಸಂಪರ್ಕ ತೆಗೆದುಹಾಕಿ',
    cancelBtn: 'ರದ್ದುಮಾಡಿ',
    whatsappModalTitle: 'WhatsApp ತೆರೆಯುವ ಮೊದಲು ದೃಢೀಕರಿಸಿ',
    whatsappModalDesc:
      'ಈ ಸಂದೇಶವನ್ನು ಪರಿಶೀಲಿಸಿ. ನೀವು ದೃಢೀಕರಿಸಿದ ನಂತರ ಮಾತ್ರ WhatsApp ತೆರೆಯುತ್ತದೆ.',
    whatsappToLabel: 'ಕಳುಹಿಸಲಾಗುತ್ತಿದೆ',
    whatsappMessageLabel: 'ಸಂದೇಶದ ಮುನ್ನೋಟ',
    whatsappConfirmBtn: 'ದೃಢೀಕರಿಸಿ ಮತ್ತು WhatsApp ತೆರೆಯಿರಿ',
    errorPrefix: 'ಪರಿಶೀಲನೆ ಪೂರ್ಣಗೊಳ್ಳಲಿಲ್ಲ:',
    errorEmptyInput: 'ದಯವಿಟ್ಟು ಮೊದಲು ಸಂದೇಶವನ್ನು ಅಂಟಿಸಿ ಅಥವಾ ಸ್ಕ್ರೀನ್‌ಶಾಟ್ ಅಪ್‌ಲೋಡ್ ಮಾಡಿ.',
    errorConsentRequired: 'ದಯವಿಟ್ಟು ಪರಿಶೀಲಿಸುವ ಮೊದಲು ಅನುಮತಿ ಬಾಕ್ಸ್ ಟಿಕ್ ಮಾಡಿ.',
    errorInvalidPhone: 'ದಯವಿಟ್ಟು ಸರಿಯಾದ 10 ಅಂಕಿಯ ಭಾರತೀಯ ಮೊಬೈಲ್ ಸಂಖ್ಯೆಯನ್ನು ನಮೂದಿಸಿ.',
    errorInvalidFile: 'ದಯವಿಟ್ಟು PNG, JPEG ಅಥವಾ WebP ಚಿತ್ರವನ್ನು ಆಯ್ಕೆಮಾಡಿ.',
    errorFileTooLarge: 'ದಯವಿಟ್ಟು 4 MB ಗಿಂತ ಚಿಕ್ಕ ಸ್ಕ್ರೀನ್‌ಶಾಟ್ ಆಯ್ಕೆಮಾಡಿ.',
  },
};

export interface SampleScenario {
  id: string;
  label: Record<Language, string>;
  category: EmergencyCategory;
  message: Record<Language, string>;
}

export const SAMPLE_SCENARIOS: SampleScenario[] = [
  {
    id: 'sample_digital_arrest',
    category: 'digital_arrest',
    label: {
      en: 'Sample: Fake Police / CBI Video Call',
      hi: 'उदाहरण: नकली पुलिस / CBI वीडियो कॉल',
      kn: 'ಮಾದರಿ: ನಕಲಿ ಪೊಲೀಸ್ / CBI ವೀಡಿಯೊ ಕರೆ',
    },
    message: {
      en: 'CBI CYBER CELL NOTICE: Your Aadhaar is linked to a seized courier parcel with illegal items. You are under Digital Arrest. Stay on video call, do not tell your family, and transfer Rs 85,000 to RBI verification account within 45 minutes to avoid immediate arrest.',
      hi: 'CBI साइबर सेल नोटिस: आपका आधार कार्ड अवैध पार्सल से जुड़ा पाया गया है। आप डिजिटल अरेस्ट में हैं। वीडियो कॉल चालू रखें, परिवार को न बताएं और गिरफ्तारी से बचने के लिए 45 मिनट में 85,000 रुपये वेरिफिकेशन खाते में भेजें।',
      kn: 'CBI ಸೈಬರ್ ಸೆಲ್ ನೋಟಿಸ್: ನಿಮ್ಮ ಆಧಾರ್ ಅಕ್ರಮ ಪಾರ್ಸೆಲ್‌ಗೆ ಲಿಂಕ್ ಆಗಿದೆ. ನೀವು ಡಿಜಿಟಲ್ ಅರೆಸ್ಟ್‌ನಲ್ಲಿದ್ದೀರಿ. ವೀಡಿಯೊ ಕರೆಯಲ್ಲಿರಿ, ಕುಟುಂಬಕ್ಕೆ ಹೇಳಬೇಡಿ ಮತ್ತು ತಕ್ಷಣ ಬಂಧನ ತಪ್ಪಿಸಲು 45 ನಿಮಿಷದಲ್ಲಿ 85,000 ರೂಪಾಯಿ ವರ್ಗಾಯಿಸಿ.',
    },
  },
  {
    id: 'sample_bank_kyc',
    category: 'bank_kyc',
    label: {
      en: 'Sample: Urgent Bank KYC Freeze SMS',
      hi: 'उदाहरण: बैंक KYC बंद होने का नकली SMS',
      kn: 'ಮಾದರಿ: ಬ್ಯಾಂಕ್ KYC ಸ್ಥಗಿತ ಬೆದರಿಕೆ SMS',
    },
    message: {
      en: 'Dear Customer, your SBI Bank account and ATM card will be blocked today at 5 PM because your PAN KYC is expired. Click http://sbi-kyc-verify-now.example/update and enter your ATM PIN and OTP immediately.',
      hi: 'प्रिय ग्राहक, आपका SBI बैंक खाता और ATM कार्ड आज शाम 5 बजे बंद हो जाएगा क्योंकि आपका PAN KYC समाप्त हो गया है। तुरंत http://sbi-kyc-verify-now.example/update पर क्लिक करें और अपना ATM PIN व OTP दर्ज करें।',
      kn: 'ಪ್ರಿಯ ಗ್ರಾಹಕರೇ, ನಿಮ್ಮ PAN KYC ಮುಗಿದಿರುವುದರಿಂದ ನಿಮ್ಮ SBI ಬ್ಯಾಂಕ್ ಖಾತೆ ಇಂದು ಸಂಜೆ 5 ಗಂಟೆಗೆ ಬ್ಲಾಕ್ ಆಗುತ್ತದೆ. ತಕ್ಷಣ http://sbi-kyc-verify-now.example/update ಕ್ಲಿಕ್ ಮಾಡಿ ನಿಮ್ಮ ATM PIN ಮತ್ತು OTP ನಮೂದಿಸಿ.',
    },
  },
  {
    id: 'sample_upi_parcel',
    category: 'payment_scam',
    label: {
      en: 'Sample: Urgent UPI / Parcel Payment',
      hi: 'उदाहरण: तुरंत UPI / पार्सल भुगतान मांग',
      kn: 'ಮಾದರಿ: ತುರ್ತು UPI / ಪಾರ್ಸೆಲ್ ಪಾವತಿ ಬೇಡಿಕೆ',
    },
    message: {
      en: 'Your India Post parcel is held at customs. Pay Rs 490 clearance fee immediately via the UPI collect request on your phone, or enter your UPI PIN to receive your Rs 15,000 refund before midnight.',
      hi: 'आपका इंडिया पोस्ट पार्सल कस्टम में रुका है। तुरंत अपने फोन पर आए UPI रिक्वेस्ट से 490 रुपये शुल्क भरें, या आधी रात से पहले 15,000 रुपये रिफंड पाने के लिए अपना UPI PIN डालें।',
      kn: 'ನಿಮ್ಮ ಇಂಡಿಯಾ ಪೋಸ್ಟ್ ಪಾರ್ಸೆಲ್ ಕಸ್ಟಮ್ಸ್‌ನಲ್ಲಿ ತಡೆಹಿಡಿಯಲಾಗಿದೆ. ತಕ್ಷಣ 490 ರೂ. ಶುಲ್ಕ ಪಾವತಿಸಿ ಅಥವಾ ಮಧ್ಯರಾತ್ರಿ ಒಳಗೆ 15,000 ರೂ. ಮರುಪಾವತಿ ಪಡೆಯಲು ನಿಮ್ಮ UPI PIN ನಮೂದಿಸಿ.',
    },
  },
];

export function getPresetIntervention(
  category: EmergencyCategory,
  language: Language,
): ScamAnalysisResult {
  const now = new Date().toISOString();

  const presets: Record<Language, Record<EmergencyCategory, ScamAnalysisResult>> = {
    en: {
      digital_arrest: {
        riskLevel: 'high',
        riskSummary:
          'Claims of "Digital Arrest" or demands to stay on video call and pay for clearance are hallmarks of organized impersonation scams.',
        confidence: 'high',
        confidenceReason: 'Based on verified Indian cybercrime advisories for video-call arrest threats.',
        needsClarification: false,
        clarificationPrompt: '',
        clarificationQuestions: [],
        scamCategory: 'digital_arrest',
        whatTheyWantYouToBelieve:
          'They want you to believe you are under police/CBI investigation and will be arrested unless you stay silent and send money.',
        psychologicalTactics: [
          {
            tacticKey: 'authority_impersonation',
            title: 'Authority Impersonation',
            plainExplanation:
              'Scammers wear fake uniforms or show fake logos (Police, CBI, ED, Customs) to scare you into obeying without checking.',
          },
          {
            tacticKey: 'isolation_secrecy',
            title: 'Isolation from Family',
            plainExplanation:
              'Ordering you to stay on video call and tell no one stops your family from reassuring you and spotting the lie.',
          },
          {
            tacticKey: 'financial_pressure',
            title: 'Fake Clearance Deposit',
            plainExplanation:
              'No real police or court ever asks you to transfer money to a "safe account" or "RBI account" to prove innocence.',
          },
        ],
        suspiciousPhrases: [],
        immediateActions: [
          'Hang up the phone or disconnect the video call right now.',
          'Do not transfer any money and do not share Aadhaar, PAN, or bank details.',
          'Tell a trusted family member right now, or call 1930 for official help.',
        ],
        independentVerification:
          'Leave the call immediately. If you want to verify any real notice, visit your local police station in person or dial India’s official helpline 1930.',
        spokenExitScript:
          'Please stop. Indian law has no digital arrest. I am hanging up and will verify directly with local police.',
        safetyCaveat:
          'This immediate guide protects you against common Digital Arrest tactics. Always verify official matters directly in person or via 1930.',
        verifiedFacts: [
          'Indian law has NO procedure called "Digital Arrest".',
          'Police, CBI, ED, and courts never interrogate or arrest anyone over WhatsApp or Skype video calls.',
          'Real authorities never ask you to transfer money for "verification" or "clearance".',
        ],
        sourceReferences: [
          {
            title: 'MHA / Indian Cyber Crime Coordination Centre (I4C)',
            detail: 'Official advisory confirming "Digital Arrest" is fake and has no legal standing in India.',
            url: 'https://cybercrime.gov.in',
          },
          {
            title: 'National Cybercrime Helpline — Dial 1930',
            detail: '24x7 Indian government helpline for immediate cyber fraud reporting.',
            url: 'https://cybercrime.gov.in',
          },
        ],
        analyzedAt: now,
        inputSummary: 'Quick Emergency Trigger: Digital Arrest / Police Threat',
      },
      bank_kyc: {
        riskLevel: 'high',
        riskSummary:
          'Threats that your bank account or SIM will be blocked today unless you click a link or share OTP/PIN are classic scam tactics.',
        confidence: 'high',
        confidenceReason: 'Based on verified Reserve Bank of India (RBI) customer protection rules.',
        needsClarification: false,
        clarificationPrompt: '',
        clarificationQuestions: [],
        scamCategory: 'bank_kyc',
        whatTheyWantYouToBelieve:
          'They want you to panic about losing access to your bank money so you rush to share your OTP, PIN, or click a fake website.',
        psychologicalTactics: [
          {
            tacticKey: 'artificial_urgency',
            title: 'Artificial Urgency',
            plainExplanation:
              'Giving a deadline like "blocked within 2 hours" rushes you so you act before calling your bank.',
          },
          {
            tacticKey: 'sensitive_info_request',
            title: 'OTP & PIN Harvesting',
            plainExplanation:
              'Asking for your OTP, ATM PIN, or asking you to install a screen-sharing app gives them control of your money.',
          },
        ],
        suspiciousPhrases: [],
        immediateActions: [
          'Close the message or hang up now—do not click any link or share any OTP or PIN.',
          'Do not install AnyDesk, TeamViewer, or any remote-screen app suggested by a caller.',
          'Call ONLY the official customer care number printed on the back of your bank debit card.',
        ],
        independentVerification:
          'Open your official bank mobile app yourself, visit your nearest bank branch, or call the official phone number printed on the back of your debit/credit card.',
        spokenExitScript:
          'Please stop. My bank never asks for OTP or PIN. I will visit my branch or call the number on my card.',
        safetyCaveat:
          'Never trust phone numbers sent inside a threatening SMS. Always check your physical bank card or passbook.',
        verifiedFacts: [
          'Banks NEVER ask for your OTP, ATM PIN, UPI PIN, CVV, or password.',
          'Banks NEVER send clickable SMS or WhatsApp links to update your KYC.',
        ],
        sourceReferences: [
          {
            title: 'Reserve Bank of India (RBI) Consumer Advisory',
            detail: 'Banks never demand OTP/PIN or send KYC update links via SMS/WhatsApp.',
            url: 'https://www.rbi.org.in',
          },
          {
            title: 'National Cybercrime Helpline — Dial 1930',
            detail: 'Call 1930 immediately if you already shared an OTP or noticed an unauthorized debit.',
            url: 'https://cybercrime.gov.in',
          },
        ],
        analyzedAt: now,
        inputSummary: 'Quick Emergency Trigger: Bank / KYC / Payment Threat',
      },
      payment_scam: {
        riskLevel: 'high',
        riskSummary:
          'Any urgent request to scan a QR code or enter your UPI PIN to "receive" money or pay an unexpected fee is dangerous.',
        confidence: 'high',
        confidenceReason: 'Based on verified Indian digital payment rules.',
        needsClarification: false,
        clarificationPrompt: '',
        clarificationQuestions: [],
        scamCategory: 'payment_scam',
        whatTheyWantYouToBelieve:
          'They want you to believe entering your UPI PIN or approving a collect request will give you a refund, prize, or urgent help.',
        psychologicalTactics: [
          {
            tacticKey: 'financial_pressure',
            title: 'Financial Pressure & Confusion',
            plainExplanation:
              'They confuse the difference between receiving and sending money while rushing you to press Pay.',
          },
        ],
        suspiciousPhrases: [],
        immediateActions: [
          'Do NOT enter your UPI PIN and do NOT approve any payment request right now.',
          'Remember: you NEVER enter a UPI PIN to receive money—PIN only sends money out.',
          'If someone claims to be a relative in trouble, hang up and call their usual saved number directly.',
        ],
        independentVerification:
          'Decline the UPI request, close the payment app, and verify directly with the person or official business on a separate call.',
        spokenExitScript:
          'I will not approve any payment request or enter my PIN right now. Goodbye.',
        safetyCaveat:
          'Always verify unexpected payment requests with a calm voice call to the person you know.',
        verifiedFacts: [
          'Entering your UPI PIN ALWAYS sends money from your account—it is never needed to receive money.',
          'If money was taken fraudulently, dial 1930 within the first hour for the best chance to freeze it.',
        ],
        sourceReferences: [
          {
            title: 'Reserve Bank of India (RBI) Payment Safety',
            detail: 'Never share UPI PIN, OTP, or approve unknown collect requests.',
            url: 'https://www.rbi.org.in',
          },
          {
            title: 'National Cybercrime Helpline — Dial 1930',
            detail: 'Report unauthorized UPI transfers immediately via 1930 or cybercrime.gov.in.',
            url: 'https://cybercrime.gov.in',
          },
        ],
        analyzedAt: now,
        inputSummary: 'Quick Emergency Trigger: Payment / UPI Threat',
      },
      suspicious_link: {
        riskLevel: 'medium',
        riskSummary:
          'Unexpected links claiming undelivered parcels, lottery wins, free gifts, or urgent penalties often lead to fake websites.',
        confidence: 'high',
        confidenceReason: 'Based on standard Indian phishing and delivery-scam patterns.',
        needsClarification: false,
        clarificationPrompt: '',
        clarificationQuestions: [],
        scamCategory: 'suspicious_link',
        whatTheyWantYouToBelieve:
          'They want you to tap a strange web link quickly before thinking, so they can steal card details or install harmful apps.',
        psychologicalTactics: [
          {
            tacticKey: 'artificial_urgency',
            title: 'Urgent Deadline Trap',
            plainExplanation:
              'Claiming a parcel will be returned or a prize will expire today pushes you to tap without checking.',
          },
        ],
        suspiciousPhrases: [],
        immediateActions: [
          'Do NOT tap the link in the message right now.',
          'Never download APK files or apps sent directly inside WhatsApp or SMS.',
          'Check courier tracking or bill status only by typing the official website address yourself.',
        ],
        independentVerification:
          'Delete or ignore the suspicious link. Check your order or account directly inside the official app where you made the purchase.',
        spokenExitScript:
          'I do not click unknown links. I will check directly on the official app or website.',
        safetyCaveat:
          'Even messages from known contacts can sometimes be forwarded scams—always verify before tapping.',
        verifiedFacts: [
          'Genuine couriers and government departments do not demand surprise fees through random short links.',
          'Installing unknown apps outside official app stores can let scammers read your SMS OTPs.',
        ],
        sourceReferences: [
          {
            title: 'National Cybercrime Reporting Portal',
            detail: 'Report suspicious links and SMS fraud at cybercrime.gov.in or call 1930.',
            url: 'https://cybercrime.gov.in',
          },
          {
            title: 'Reserve Bank of India (RBI) Public Advisory',
            detail: 'Never tap unverified links or enter card/PIN details on unknown pages.',
            url: 'https://www.rbi.org.in',
          },
        ],
        analyzedAt: now,
        inputSummary: 'Quick Emergency Trigger: Suspicious Message / Link',
      },
    },
    hi: {
      digital_arrest: {
        riskLevel: 'high',
        riskSummary:
          '"डिजिटल अरेस्ट" की धमकी देना या वीडियो कॉल पर बने रहकर पैसे मांगना एक संगठित धोखाधड़ी का तरीका है।',
        confidence: 'high',
        confidenceReason: 'भारत सरकार की I4C डिजिटल अरेस्ट चेतावनी पर आधारित।',
        needsClarification: false,
        clarificationPrompt: '',
        clarificationQuestions: [],
        scamCategory: 'digital_arrest',
        whatTheyWantYouToBelieve:
          'वे चाहते हैं कि आप डर जाएं कि पुलिस या CBI आपको गिरफ्तार कर लेगी, ताकि आप चुपचाप पैसे भेज दें।',
        psychologicalTactics: [
          {
            tacticKey: 'authority_impersonation',
            title: 'अधिकारी बनने का नाटक',
            plainExplanation:
              'ठग नकली वर्दी या पुलिस/CBI/ED/कस्टम का नाम लेकर आपको डराते हैं ताकि आप जांच किए बिना बात मान लें।',
          },
          {
            tacticKey: 'isolation_secrecy',
            title: 'परिवार से अलग करना',
            plainExplanation:
              'वीडियो कॉल पर रहने और किसी को न बताने का दबाव इसलिए डाला जाता है ताकि आपका परिवार सच न बता सके।',
          },
          {
            tacticKey: 'financial_pressure',
            title: 'जांच के नाम पर पैसों की मांग',
            plainExplanation:
              'असली पुलिस या अदालत कभी भी बेगुनाही साबित करने के लिए पैसे ट्रांसफर करने को नहीं कहती।',
          },
        ],
        suspiciousPhrases: [],
        immediateActions: [
          'अभी तुरंत फोन या वीडियो कॉल काट दें।',
          'कोई पैसा न भेजें और आधार, पैन या बैंक जानकारी न दें।',
          'तुरंत अपने परिवार के किसी सदस्य को बताएं या 1930 पर कॉल करें।',
        ],
        independentVerification:
          'कॉल तुरंत बंद करें। किसी भी वास्तविक सूचना की पुष्टि के लिए खुद नजदीकी पुलिस थाने जाएं या 1930 पर कॉल करें।',
        spokenExitScript:
          'कृपया रुकें। भारतीय कानून में डिजिटल अरेस्ट नहीं होता। मैं कॉल काट रहा हूँ और खुद पुलिस से जांच करूंगा।',
        safetyCaveat:
          'यह सुरक्षा मार्गदर्शिका डिजिटल अरेस्ट के आम तरीकों से बचाती है। हमेशा पुलिस या 1930 से खुद पुष्टि करें।',
        verifiedFacts: [
          'भारतीय कानून में "डिजिटल अरेस्ट" नाम की कोई प्रक्रिया नहीं है।',
          'पुलिस, CBI, ED या कोर्ट कभी WhatsApp या Skype वीडियो कॉल पर गिरफ्तारी नहीं करते।',
          'असली अधिकारी कभी जांच के नाम पर पैसे ट्रांसफर करने को नहीं कहते।',
        ],
        sourceReferences: [
          {
            title: 'गृह मंत्रालय / भारतीय साइबर अपराध समन्वय केंद्र (I4C)',
            detail: 'आधिकारिक सलाह: "डिजिटल अरेस्ट" पूरी तरह नकली है और इसका कोई कानूनी आधार नहीं है।',
            url: 'https://cybercrime.gov.in',
          },
          {
            title: 'राष्ट्रीय साइबर अपराध हेल्पलाइन — 1930',
            detail: 'साइबर धोखाधड़ी की तुरंत रिपोर्ट करने के लिए 24x7 सरकारी हेल्पलाइन।',
            url: 'https://cybercrime.gov.in',
          },
        ],
        analyzedAt: now,
        inputSummary: 'तुरंत सुरक्षा: डिजिटल अरेस्ट / पुलिस धमकी',
      },
      bank_kyc: {
        riskLevel: 'high',
        riskSummary:
          'आज खाता या सिम बंद होने की धमकी देकर लिंक पर क्लिक करने या OTP/PIN मांगना आम बैंक धोखाधड़ी है।',
        confidence: 'high',
        confidenceReason: 'भारतीय रिजर्व बैंक (RBI) की आधिकारिक सुरक्षा सलाह पर आधारित।',
        needsClarification: false,
        clarificationPrompt: '',
        clarificationQuestions: [],
        scamCategory: 'bank_kyc',
        whatTheyWantYouToBelieve:
          'वे चाहते हैं कि आप खाता बंद होने से घबरा जाएं और बिना सोचे OTP, PIN या नकली वेबसाइट पर जानकारी डाल दें।',
        psychologicalTactics: [
          {
            tacticKey: 'artificial_urgency',
            title: 'नकली जल्दी और समय सीमा',
            plainExplanation:
              '"2 घंटे में खाता बंद" जैसी धमकी आपको घबराहट में गलत कदम उठाने के लिए मजबूर करती है।',
          },
          {
            tacticKey: 'sensitive_info_request',
            title: 'OTP और PIN मांगना',
            plainExplanation:
              'OTP, PIN या स्क्रीन-शेयरिंग ऐप मांगकर वे आपके खाते से पैसे निकाल सकते हैं।',
          },
        ],
        suspiciousPhrases: [],
        immediateActions: [
          'संदेश बंद करें या कॉल काटें—किसी लिंक पर क्लिक न करें और न OTP/PIN बताएं।',
          'कॉलर के कहने पर AnyDesk या कोई भी रिमोट स्क्रीन ऐप डाउनलोड न करें।',
          'केवल अपने बैंक डेबिट कार्ड के पीछे छपे आधिकारिक नंबर पर खुद कॉल करें।',
        ],
        independentVerification:
          'अपने बैंक का आधिकारिक ऐप खुद खोलें, बैंक शाखा जाएं या डेबिट कार्ड के पीछे लिखे नंबर पर कॉल करके जांचें।',
        spokenExitScript:
          'कृपया रुकें। मेरा बैंक कभी OTP या PIN नहीं पूछता। मैं खुद अपनी बैंक शाखा से बात करूंगा।',
        safetyCaveat:
          'धमकी वाले SMS में लिखे फोन नंबर पर कभी कॉल न करें। हमेशा अपने असली बैंक कार्ड का नंबर देखें।',
        verifiedFacts: [
          'बैंक कभी OTP, ATM PIN, UPI PIN, CVV या पासवर्ड नहीं मांगते।',
          'बैंक कभी SMS या WhatsApp पर KYC अपडेट करने के लिए लिंक नहीं भेजते।',
        ],
        sourceReferences: [
          {
            title: 'भारतीय रिजर्व बैंक (RBI) जन-सलाह',
            detail: 'बैंक कभी OTP/PIN नहीं मांगते और न KYC लिंक भेजते हैं।',
            url: 'https://www.rbi.org.in',
          },
          {
            title: 'राष्ट्रीय साइबर अपराध हेल्पलाइन — 1930',
            detail: 'यदि आपने OTP साझा कर दिया है तो तुरंत 1930 पर कॉल करें।',
            url: 'https://cybercrime.gov.in',
          },
        ],
        analyzedAt: now,
        inputSummary: 'तुरंत सुरक्षा: बैंक / KYC धमकी',
      },
      payment_scam: {
        riskLevel: 'high',
        riskSummary:
          'पैसे "प्राप्त" करने के लिए QR कोड स्कैन करना या UPI PIN डालना खतरनाक है—PIN डालने से पैसे हमेशा कटते हैं।',
        confidence: 'high',
        confidenceReason: 'भारत के डिजिटल पेमेंट सुरक्षा नियमों पर आधारित।',
        needsClarification: false,
        clarificationPrompt: '',
        clarificationQuestions: [],
        scamCategory: 'payment_scam',
        whatTheyWantYouToBelieve:
          'वे आपको यह विश्वास दिलाना चाहते हैं कि UPI PIN डालने से आपको रिफंड, इनाम या मदद के पैसे मिलेंगे।',
        psychologicalTactics: [
          {
            tacticKey: 'financial_pressure',
            title: 'पैसों का दबाव और भ्रम',
            plainExplanation:
              'वे पैसे पाने और भेजने के बीच भ्रम पैदा करके आपसे जल्दी पेमेंट अप्रूव करवाते हैं।',
          },
        ],
        suspiciousPhrases: [],
        immediateActions: [
          'अभी UPI PIN न डालें और किसी भी पेमेंट रिक्वेस्ट को स्वीकार न करें।',
          'याद रखें: पैसे लेने के लिए कभी UPI PIN नहीं डालना होता—PIN से पैसे सिर्फ जाते हैं।',
          'यदि कोई रिश्तेदार बनकर पैसे मांगे तो कॉल काटकर उनके पुराने नंबर पर खुद बात करें।',
        ],
        independentVerification:
          'पेमेंट रिक्वेस्ट को मना (Decline) करें, ऐप बंद करें और सामने वाले व्यक्ति से अलग से फोन पर पुष्टि करें।',
        spokenExitScript:
          'मैं अभी कोई पेमेंट अप्रूव नहीं करूंगा और न अपना PIN डालूंगा। नमस्ते।',
        safetyCaveat:
          'अचानक आए किसी भी पेमेंट अनुरोध की हमेशा अलग फोन कॉल से जांच करें।',
        verifiedFacts: [
          'UPI PIN डालने से पैसे हमेशा आपके खाते से बाहर जाते हैं—पैसे लेने के लिए PIN नहीं लगता।',
          'धोखाधड़ी होने पर पहले घंटे में 1930 पर कॉल करने से पैसे फ्रीज़ होने की संभावना बढ़ती है।',
        ],
        sourceReferences: [
          {
            title: 'भारतीय रिजर्व बैंक (RBI) पेमेंट सुरक्षा',
            detail: 'कभी भी UPI PIN, OTP या अनजान पेमेंट रिक्वेस्ट स्वीकार न करें।',
            url: 'https://www.rbi.org.in',
          },
          {
            title: 'राष्ट्रीय साइबर अपराध हेल्पलाइन — 1930',
            detail: 'अनचाहे UPI लेनदेन की तुरंत 1930 या cybercrime.gov.in पर रिपोर्ट करें।',
            url: 'https://cybercrime.gov.in',
          },
        ],
        analyzedAt: now,
        inputSummary: 'तुरंत सुरक्षा: UPI / पेमेंट धोखाधड़ी',
      },
      suspicious_link: {
        riskLevel: 'medium',
        riskSummary:
          'अनजान पार्सल, लॉटरी या जुर्माने के नाम पर आए लिंक अक्सर नकली वेबसाइट पर ले जाते हैं।',
        confidence: 'high',
        confidenceReason: 'सामान्य फिशिंग और डिलीवरी स्कैम पैटर्न पर आधारित।',
        needsClarification: false,
        clarificationPrompt: '',
        clarificationQuestions: [],
        scamCategory: 'suspicious_link',
        whatTheyWantYouToBelieve:
          'वे चाहते हैं कि आप बिना सोचे-समझे जल्दी से लिंक खोलें और अपनी बैंक जानकारी डाल दें।',
        psychologicalTactics: [
          {
            tacticKey: 'artificial_urgency',
            title: 'जल्दबाज़ी का जाल',
            plainExplanation:
              'पार्सल वापस जाने या इनाम खत्म होने का डर दिखाकर वे आपको लिंक पर क्लिक करने के लिए उकसाते हैं।',
          },
        ],
        suspiciousPhrases: [],
        immediateActions: [
          'संदेश में दिए गए लिंक पर अभी क्लिक न करें।',
          'WhatsApp या SMS से भेजी गई कोई भी APK फाइल या ऐप इंस्टॉल न करें।',
          'कूरियर या बिल की स्थिति देखने के लिए खुद आधिकारिक ऐप या वेबसाइट खोलें।',
        ],
        independentVerification:
          'संदिग्ध लिंक को हटा दें और सीधे आधिकारिक शॉपिंग या सरकारी ऐप में जाकर जांच करें।',
        spokenExitScript:
          'मैं अनजान लिंक नहीं खोलता। मैं खुद आधिकारिक वेबसाइट से जांच करूंगा।',
        safetyCaveat:
          'कभी-कभी परिचित लोगों से आगे बढ़ाए गए संदेश भी नकली हो सकते हैं—क्लिक करने से पहले जांचें।',
        verifiedFacts: [
          'असली कूरियर या सरकारी विभाग अनजान छोटे लिंक से अचानक शुल्क नहीं मांगते।',
          'ऐप स्टोर के बाहर से अनजान ऐप डालने से ठग आपके SMS और OTP पढ़ सकते हैं।',
        ],
        sourceReferences: [
          {
            title: 'राष्ट्रीय साइबर अपराध पोर्टल',
            detail: 'संदिग्ध लिंक और SMS की रिपोर्ट cybercrime.gov.in या 1930 पर करें।',
            url: 'https://cybercrime.gov.in',
          },
          {
            title: 'भारतीय रिजर्व बैंक (RBI) जन-सलाह',
            detail: 'अनजान लिंक पर कभी कार्ड या PIN की जानकारी न डालें।',
            url: 'https://www.rbi.org.in',
          },
        ],
        analyzedAt: now,
        inputSummary: 'तुरंत सुरक्षा: संदिग्ध संदेश / लिंक',
      },
    },
    kn: {
      digital_arrest: {
        riskLevel: 'high',
        riskSummary:
          '"ಡಿಜಿಟಲ್ ಅರೆಸ್ಟ್" ಬೆದರಿಕೆ ಅಥವಾ ವೀಡಿಯೊ ಕರೆಯಲ್ಲಿ ಇದ್ದು ಹಣ ಕಳುಹಿಸಲು ಹೇಳುವುದು ಸಂಘಟಿತ ವಂಚನೆಯಾಗಿದೆ.',
        confidence: 'high',
        confidenceReason: 'ಭಾರತ ಸರ್ಕಾರದ I4C ಡಿಜಿಟಲ್ ಅರೆಸ್ಟ್ ಎಚ್ಚರಿಕೆಯನ್ನು ಆಧರಿಸಿದೆ.',
        needsClarification: false,
        clarificationPrompt: '',
        clarificationQuestions: [],
        scamCategory: 'digital_arrest',
        whatTheyWantYouToBelieve:
          'ಪೊಲೀಸ್ ಅಥವಾ CBI ನಿಮ್ಮನ್ನು ಬಂಧಿಸುತ್ತಾರೆ ಎಂದು ನೀವು ಹೆದರಿ, ಯಾರಿಗೂ ಹೇಳದೆ ಹಣ ಕಳುಹಿಸಬೇಕೆಂದು ಅವರು ಬಯಸುತ್ತಾರೆ.',
        psychologicalTactics: [
          {
            tacticKey: 'authority_impersonation',
            title: 'ಅಧಿಕಾರಿ ವೇಷಧಾರಣೆ',
            plainExplanation:
              'ನಕಲಿ ಪೊಲೀಸ್, CBI, ED ಅಥವಾ ಕಸ್ಟಮ್ಸ್ ಹೆಸರಿನಲ್ಲಿ ನಿಮ್ಮನ್ನು ಹೆದರಿಸಿ ಪರಿಶೀಲಿಸದೆ ಒಪ್ಪಿಕೊಳ್ಳುವಂತೆ ಮಾಡುತ್ತಾರೆ.',
          },
          {
            tacticKey: 'isolation_secrecy',
            title: 'ಕುಟುಂಬದಿಂದ ದೂರವಿಡುವುದು',
            plainExplanation:
              'ವೀಡಿಯೊ ಕರೆಯಲ್ಲೇ ಇರಿ, ಕುಟುಂಬಕ್ಕೆ ಹೇಳಬೇಡಿ ಎನ್ನುವುದರಿಂದ ನಿಮ್ಮ ಕುಟುಂಬದವರು ಸತ್ಯ ಹೇಳುವುದನ್ನು ತಡೆಯುತ್ತಾರೆ.',
          },
          {
            tacticKey: 'financial_pressure',
            title: 'ಪರಿಶೀಲನೆ ಹೆಸರಿನಲ್ಲಿ ಹಣದ ಒತ್ತಡ',
            plainExplanation:
              'ನಿಜವಾದ ಪೊಲೀಸ್ ಅಥವಾ ನ್ಯಾಯಾಲಯಗಳು ನಿರಪರಾಧಿತ್ವ ಸಾಬೀತುಪಡಿಸಲು ಹಣ ಕಳುಹಿಸಲು ಎಂದಿಗೂ ಕೇಳುವುದಿಲ್ಲ.',
          },
        ],
        suspiciousPhrases: [],
        immediateActions: [
          'ಈಗಲೇ ಫೋನ್ ಅಥವಾ ವೀಡಿಯೊ ಕರೆಯನ್ನು ಕಟ್ ಮಾಡಿ.',
          'ಯಾವುದೇ ಹಣ ಕಳುಹಿಸಬೇಡಿ ಮತ್ತು ಆಧಾರ್, ಪ್ಯಾನ್ ಅಥವಾ ಬ್ಯಾಂಕ್ ವಿವರ ಹಂಚಿಕೊಳ್ಳಬೇಡಿ.',
          'ತಕ್ಷಣ ನಂಬಿಕಸ್ತ ಕುಟುಂಬ ಸದಸ್ಯರಿಗೆ ತಿಳಿಸಿ ಅಥವಾ ಅಧಿಕೃತ ಸಹಾಯಕ್ಕಾಗಿ 1930 ಗೆ ಕರೆ ಮಾಡಿ.',
        ],
        independentVerification:
          'ಕರೆಯನ್ನು ತಕ್ಷಣ ನಿಲ್ಲಿಸಿ. ಯಾವುದೇ ನೋಟಿಸ್ ನಿಜವೇ ಎಂದು ತಿಳಿಯಲು ಸಮೀಪದ ಪೊಲೀಸ್ ಠಾಣೆಗೆ ಹೋಗಿ ಅಥವಾ 1930 ಗೆ ಕರೆ ಮಾಡಿ.',
        spokenExitScript:
          'ದಯವಿಟ್ಟು ನಿಲ್ಲಿಸಿ. ಭಾರತೀಯ ಕಾನೂನಿನಲ್ಲಿ ಡಿಜಿಟಲ್ ಅರೆಸ್ಟ್ ಇಲ್ಲ. ನಾನು ಕರೆ ನಿಲ್ಲಿಸಿ ಪೊಲೀಸರೊಂದಿಗೆ ಪರಿಶೀಲಿಸುತ್ತೇನೆ.',
        safetyCaveat:
          'ಈ ಮಾರ್ಗದರ್ಶಿ ಸಾಮಾನ್ಯ ಡಿಜಿಟಲ್ ಅರೆಸ್ಟ್ ತಂತ್ರಗಳಿಂದ ರಕ್ಷಿಸುತ್ತದೆ. ಯಾವಾಗಲೂ 1930 ಅಥವಾ ಪೊಲೀಸರ ಮೂಲಕ ಸ್ವತಃ ದೃಢೀಕರಿಸಿ.',
        verifiedFacts: [
          'ಭಾರತೀಯ ಕಾನೂನಿನಲ್ಲಿ "ಡಿಜಿಟಲ್ ಅರೆಸ್ಟ್" ಎಂಬ ಯಾವುದೇ ನಿಯಮವಿಲ್ಲ.',
          'ಪೊಲೀಸ್, CBI, ED ಅಥವಾ ನ್ಯಾಯಾಲಯಗಳು WhatsApp ಅಥವಾ Skype ವೀಡಿಯೊ ಕರೆಯಲ್ಲಿ ಬಂಧಿಸುವುದಿಲ್ಲ.',
          'ನಿಜವಾದ ಅಧಿಕಾರಿಗಳು ಪರಿಶೀಲನೆಗಾಗಿ ಹಣ ವರ್ಗಾಯಿಸಲು ಎಂದಿಗೂ ಕೇಳುವುದಿಲ್ಲ.',
        ],
        sourceReferences: [
          {
            title: 'ಗೃಹ ಸಚಿವಾಲಯ / ಭಾರತೀಯ ಸೈಬರ್ ಅಪರಾಧ ಸಮನ್ವಯ ಕೇಂದ್ರ (I4C)',
            detail: '"ಡಿಜಿಟಲ್ ಅರೆಸ್ಟ್" ಸಂಪೂರ್ಣ ನಕಲಿ ಮತ್ತು ಭಾರತದಲ್ಲಿ ಕಾನೂನು ಮಾನ್ಯತೆ ಇಲ್ಲ.',
            url: 'https://cybercrime.gov.in',
          },
          {
            title: 'ರಾಷ್ಟ್ರೀಯ ಸೈಬರ್ ಅಪರಾಧ ಸಹಾಯವಾಣಿ — 1930',
            detail: 'ಸೈಬರ್ ವಂಚನೆಯನ್ನು ತಕ್ಷಣ ವರದಿ ಮಾಡಲು 24x7 ಸರ್ಕಾರಿ ಸಹಾಯವಾಣಿ.',
            url: 'https://cybercrime.gov.in',
          },
        ],
        analyzedAt: now,
        inputSummary: 'ತುರ್ತು ರಕ್ಷಣೆ: ಡಿಜಿಟಲ್ ಅರೆಸ್ಟ್ / ಪೊಲೀಸ್ ಬೆದರಿಕೆ',
      },
      bank_kyc: {
        riskLevel: 'high',
        riskSummary:
          'ಇಂದೇ ಬ್ಯಾಂಕ್ ಖಾತೆ ಅಥವಾ ಸಿಮ್ ಬಂದ್ ಆಗುತ್ತದೆ ಎಂದು ಹೆದರಿಸಿ ಲಿಂಕ್ ಒತ್ತಲು ಅಥವಾ OTP/PIN ಕೇಳುವುದು ವಂಚನೆಯಾಗಿದೆ.',
        confidence: 'high',
        confidenceReason: 'ಭಾರತೀಯ ರಿಸರ್ವ್ ಬ್ಯಾಂಕ್ (RBI) ಗ್ರಾಹಕ ಸುರಕ್ಷತಾ ನಿಯಮಗಳನ್ನು ಆಧರಿಸಿದೆ.',
        needsClarification: false,
        clarificationPrompt: '',
        clarificationQuestions: [],
        scamCategory: 'bank_kyc',
        whatTheyWantYouToBelieve:
          'ನಿಮ್ಮ ಬ್ಯಾಂಕ್ ಖಾತೆ ನಿಲ್ಲುತ್ತದೆ ಎಂದು ನೀವು ಭಯಪಟ್ಟು ತಕ್ಷಣ OTP, PIN ಅಥವಾ ನಕಲಿ ವೆಬ್‌ಸೈಟ್‌ನಲ್ಲಿ ವಿವರ ಹಾಕಬೇಕೆಂದು ಬಯಸುತ್ತಾರೆ.',
        psychologicalTactics: [
          {
            tacticKey: 'artificial_urgency',
            title: 'ನಕಲಿ ತುರ್ತು ಒತ್ತಡ',
            plainExplanation:
              '"2 ಗಂಟೆಯಲ್ಲಿ ಖಾತೆ ಬ್ಲಾಕ್" ಎಂಬ ಗಡುವು ನೀವು ಬ್ಯಾಂಕ್‌ಗೆ ಕರೆ ಮಾಡುವ ಮೊದಲೇ ತಪ್ಪು ನಿರ್ಧಾರ ತೆಗೆದುಕೊಳ್ಳುವಂತೆ ಮಾಡುತ್ತದೆ.',
          },
          {
            tacticKey: 'sensitive_info_request',
            title: 'OTP ಮತ್ತು PIN ಕೇಳುವಿಕೆ',
            plainExplanation:
              'OTP, PIN ಅಥವಾ ಸ್ಕ್ರೀನ್-ಶೇರ್ ಆ್ಯಪ್ ಕೇಳುವ ಮೂಲಕ ನಿಮ್ಮ ಖಾತೆಯ ಹಣವನ್ನು ತೆಗೆದುಕೊಳ್ಳಬಹುದು.',
          },
        ],
        suspiciousPhrases: [],
        immediateActions: [
          'ಸಂದೇಶ ಮುಚ್ಚಿ ಅಥವಾ ಕರೆ ನಿಲ್ಲಿಸಿ—ಯಾವುದೇ ಲಿಂಕ್ ಒತ್ತಬೇಡಿ ಮತ್ತು OTP/PIN ಹೇಳಬೇಡಿ.',
          'ಕರೆ ಮಾಡಿದವರ ಮಾತಿನಂತೆ AnyDesk ಅಥವಾ ಯಾವುದೇ ರಿಮೋಟ್ ಸ್ಕ್ರೀನ್ ಆ್ಯಪ್ ಹಾಕಿಕೊಳ್ಳಬೇಡಿ.',
          'ನಿಮ್ಮ ಬ್ಯಾಂಕ್ ಡೆಬಿಟ್ ಕಾರ್ಡ್ ಹಿಂಭಾಗದಲ್ಲಿರುವ ಅಧಿಕೃತ ಸಂಖ್ಯೆಗೆ ಮಾತ್ರ ಸ್ವತಃ ಕರೆ ಮಾಡಿ.',
        ],
        independentVerification:
          'ನಿಮ್ಮ ಬ್ಯಾಂಕ್‌ನ ಅಧಿಕೃತ ಆ್ಯಪ್ ತೆರೆಯಿರಿ, ಬ್ಯಾಂಕ್ ಶಾಖೆಗೆ ಭೇಟಿ ನೀಡಿ ಅಥವಾ ಕಾರ್ಡ್ ಹಿಂಭಾಗದ ಸಂಖ್ಯೆಗೆ ಕರೆ ಮಾಡಿ.',
        spokenExitScript:
          'ದಯವಿಟ್ಟು ನಿಲ್ಲಿಸಿ. ನನ್ನ ಬ್ಯಾಂಕ್ ಎಂದಿಗೂ OTP ಅಥವಾ PIN ಕೇಳುವುದಿಲ್ಲ. ನಾನು ಶಾಖೆಗೆ ಹೋಗಿ ಪರಿಶೀಲಿಸುತ್ತೇನೆ.',
        safetyCaveat:
          'ಬೆದರಿಕೆ SMS ನಲ್ಲಿ ಬಂದ ಫೋನ್ ಸಂಖ್ಯೆಗೆ ಎಂದಿಗೂ ಕರೆ ಮಾಡಬೇಡಿ. ನಿಮ್ಮ ನಿಜವಾದ ಕಾರ್ಡ್ ಸಂಖ್ಯೆಯನ್ನು ಮಾತ್ರ ಬಳಸಿ.',
        verifiedFacts: [
          'ಬ್ಯಾಂಕ್‌ಗಳು ಎಂದಿಗೂ OTP, ATM PIN, UPI PIN, CVV ಅಥವಾ ಪಾಸ್‌ವರ್ಡ್ ಕೇಳುವುದಿಲ್ಲ.',
          'ಬ್ಯಾಂಕ್‌ಗಳು KYC ಅಪ್‌ಡೇಟ್ ಮಾಡಲು SMS ಅಥವಾ WhatsApp ಲಿಂಕ್ ಕಳುಹಿಸುವುದಿಲ್ಲ.',
        ],
        sourceReferences: [
          {
            title: 'ಭಾರತೀಯ ರಿಸರ್ವ್ ಬ್ಯಾಂಕ್ (RBI) ಗ್ರಾಹಕ ಸಲಹೆ',
            detail: 'ಬ್ಯಾಂಕ್‌ಗಳು OTP/PIN ಕೇಳುವುದಿಲ್ಲ ಮತ್ತು KYC ಲಿಂಕ್ ಕಳುಹಿಸುವುದಿಲ್ಲ.',
            url: 'https://www.rbi.org.in',
          },
          {
            title: 'ರಾಷ್ಟ್ರೀಯ ಸೈಬರ್ ಅಪರಾಧ ಸಹಾಯವಾಣಿ — 1930',
            detail: 'ನೀವು ಈಗಾಗಲೇ OTP ಹಂಚಿಕೊಂಡಿದ್ದರೆ ತಕ್ಷಣ 1930 ಗೆ ಕರೆ ಮಾಡಿ.',
            url: 'https://cybercrime.gov.in',
          },
        ],
        analyzedAt: now,
        inputSummary: 'ತುರ್ತು ರಕ್ಷಣೆ: ಬ್ಯಾಂಕ್ / KYC ಬೆದರಿಕೆ',
      },
      payment_scam: {
        riskLevel: 'high',
        riskSummary:
          'ಹಣ "ಪಡೆಯಲು" QR ಕೋಡ್ ಸ್ಕ್ಯಾನ್ ಮಾಡಲು ಅಥವಾ UPI PIN ಹಾಕಲು ಕೇಳುವುದು ಅಪಾಯಕಾರಿ—PIN ಹಾಕಿದರೆ ಹಣ ಕಡಿತವಾಗುತ್ತದೆ.',
        confidence: 'high',
        confidenceReason: 'ಭಾರತೀಯ ಡಿಜಿಟಲ್ ಪಾವತಿ ಸುರಕ್ಷತಾ ನಿಯಮಗಳನ್ನು ಆಧರಿಸಿದೆ.',
        needsClarification: false,
        clarificationPrompt: '',
        clarificationQuestions: [],
        scamCategory: 'payment_scam',
        whatTheyWantYouToBelieve:
          'UPI PIN ಹಾಕಿದರೆ ನಿಮಗೆ ಮರುಪಾವತಿ, ಬಹುಮಾನ ಅಥವಾ ತುರ್ತು ಹಣ ಬರುತ್ತದೆ ಎಂದು ನಂಬಿಸಲು ಪ್ರಯತ್ನಿಸುತ್ತಾರೆ.',
        psychologicalTactics: [
          {
            tacticKey: 'financial_pressure',
            title: 'ಹಣದ ಒತ್ತಡ ಮತ್ತು ಗೊಂದಲ',
            plainExplanation:
              'ಹಣ ಪಡೆಯುವುದು ಮತ್ತು ಕಳುಹಿಸುವುದರ ಬಗ್ಗೆ ಗೊಂದಲ ಹುಟ್ಟಿಸಿ ತಕ್ಷಣ ಪಾವತಿ ಒಪ್ಪಿಕೊಳ್ಳುವಂತೆ ಒತ್ತಾಯಿಸುತ್ತಾರೆ.',
          },
        ],
        suspiciousPhrases: [],
        immediateActions: [
          'ಈಗಲೇ UPI PIN ಹಾಕಬೇಡಿ ಮತ್ತು ಯಾವುದೇ ಪಾವತಿ ಮನವಿಯನ್ನು ಒಪ್ಪಿಕೊಳ್ಳಬೇಡಿ.',
          'ನೆನಪಿಡಿ: ಹಣ ಸ್ವೀಕರಿಸಲು ಎಂದಿಗೂ UPI PIN ಬೇಕಾಗಿಲ್ಲ—PIN ಹಾಕಿದರೆ ಹಣ ಹೋಗುತ್ತದೆ.',
          'ಪರಿಚಿತರ ಹೆಸರಿನಲ್ಲಿ ಹಣ ಕೇಳಿದರೆ ಕರೆ ಕಟ್ ಮಾಡಿ ಅವರ ಹಳೆಯ ಸಂಖ್ಯೆಗೆ ಕರೆ ಮಾಡಿ ಖಚಿತಪಡಿಸಿಕೊಳ್ಳಿ.',
        ],
        independentVerification:
          'UPI ಮನವಿಯನ್ನು ತಿರಸ್ಕರಿಸಿ (Decline), ಆ್ಯಪ್ ಮುಚ್ಚಿ ಮತ್ತು ಆ ವ್ಯಕ್ತಿಗೆ ಪ್ರತ್ಯೇಕ ಕರೆ ಮಾಡಿ ದೃಢೀಕರಿಸಿ.',
        spokenExitScript:
          'ನಾನು ಈಗ ಯಾವುದೇ ಪಾವತಿ ಒಪ್ಪಿಕೊಳ್ಳುವುದಿಲ್ಲ ಮತ್ತು PIN ಹಾಕುವುದಿಲ್ಲ. ನಮಸ್ಕಾರ.',
        safetyCaveat:
          'ಅನಿರೀಕ್ಷಿತವಾಗಿ ಬರುವ ಯಾವುದೇ ಪಾವತಿ ಮನವಿಯನ್ನು ಪ್ರತ್ಯೇಕ ಫೋನ್ ಕರೆಯ ಮೂಲಕ ದೃಢೀಕರಿಸಿ.',
        verifiedFacts: [
          'UPI PIN ನಮೂದಿಸಿದರೆ ಯಾವಾಗಲೂ ನಿಮ್ಮ ಖಾತೆಯಿಂದ ಹಣ ಕಳುಹಿಸಲ್ಪಡುತ್ತದೆ—ಹಣ ಪಡೆಯಲು PIN ಅಗತ್ಯವಿಲ್ಲ.',
          'ಹಣ ಕಳೆದುಕೊಂಡ ಮೊದಲ ಗಂಟೆಯಲ್ಲಿ 1930 ಗೆ ಕರೆ ಮಾಡಿದರೆ ಹಣ ತಡೆಯುವ ಸಾಧ್ಯತೆ ಹೆಚ್ಚು.',
        ],
        sourceReferences: [
          {
            title: 'ಭಾರತೀಯ ರಿಸರ್ವ್ ಬ್ಯಾಂಕ್ (RBI) ಪಾವತಿ ಸುರಕ್ಷತೆ',
            detail: 'UPI PIN, OTP ಅಥವಾ ಅಪರಿಚಿತ ಪಾವತಿ ಮನವಿಗಳನ್ನು ಎಂದಿಗೂ ಒಪ್ಪಿಕೊಳ್ಳಬೇಡಿ.',
            url: 'https://www.rbi.org.in',
          },
          {
            title: 'ರಾಷ್ಟ್ರೀಯ ಸೈಬರ್ ಅಪರಾಧ ಸಹಾಯವಾಣಿ — 1930',
            detail: 'ಅನಧಿಕೃತ UPI ವರ್ಗಾವಣೆಯನ್ನು ತಕ್ಷಣ 1930 ಅಥವಾ cybercrime.gov.in ನಲ್ಲಿ ವರದಿ ಮಾಡಿ.',
            url: 'https://cybercrime.gov.in',
          },
        ],
        analyzedAt: now,
        inputSummary: 'ತುರ್ತು ರಕ್ಷಣೆ: UPI / ಪಾವತಿ ವಂಚನೆ',
      },
      suspicious_link: {
        riskLevel: 'medium',
        riskSummary:
          'ಅಪರಿಚಿತ ಪಾರ್ಸೆಲ್, ಬಹುಮಾನ ಅಥವಾ ದಂಡದ ಹೆಸರಿನಲ್ಲಿ ಬರುವ ಲಿಂಕ್‌ಗಳು ಹೆಚ್ಚಾಗಿ ನಕಲಿ ವೆಬ್‌ಸೈಟ್‌ಗಳಿಗೆ ಕರೆದೊಯ್ಯುತ್ತವೆ.',
        confidence: 'high',
        confidenceReason: 'ಸಾಮಾನ್ಯ ಫಿಶಿಂಗ್ ಮತ್ತು ಪಾರ್ಸೆಲ್ ವಂಚನೆ ಮಾದರಿಗಳನ್ನು ಆಧರಿಸಿದೆ.',
        needsClarification: false,
        clarificationPrompt: '',
        clarificationQuestions: [],
        scamCategory: 'suspicious_link',
        whatTheyWantYouToBelieve:
          'ನೀವು ಯೋಚಿಸದೆ ತಕ್ಷಣ ಲಿಂಕ್ ಒತ್ತಿ ನಿಮ್ಮ ಕಾರ್ಡ್ ವಿವರ ಹಾಕುವಂತೆ ಅಥವಾ ಅಪಾಯಕಾರಿ ಆ್ಯಪ್ ಇನ್‌ಸ್ಟಾಲ್ ಮಾಡುವಂತೆ ಮಾಡುತ್ತಾರೆ.',
        psychologicalTactics: [
          {
            tacticKey: 'artificial_urgency',
            title: 'ತುರ್ತು ಗಡುವಿನ ಬಲೆ',
            plainExplanation:
              'ಪಾರ್ಸೆಲ್ ವಾಪಸ್ ಹೋಗುತ್ತದೆ ಅಥವಾ ಬಹುಮಾನ ಮುಗಿಯುತ್ತದೆ ಎಂದು ಹೇಳಿ ತಕ್ಷಣ ಲಿಂಕ್ ಒತ್ತುವಂತೆ ಒತ್ತಡ ಹಾಕುತ್ತಾರೆ.',
          },
        ],
        suspiciousPhrases: [],
        immediateActions: [
          'ಸಂದೇಶದಲ್ಲಿರುವ ಲಿಂಕ್ ಅನ್ನು ಈಗಲೇ ಒತ್ತಬೇಡಿ.',
          'WhatsApp ಅಥವಾ SMS ಮೂಲಕ ಬಂದ ಯಾವುದೇ APK ಫೈಲ್ ಅಥವಾ ಆ್ಯಪ್ ಇನ್‌ಸ್ಟಾಲ್ ಮಾಡಬೇಡಿ.',
          'ಕೊರಿಯರ್ ಅಥವಾ ಬಿಲ್ ವಿವರಗಳನ್ನು ನೀವೇ ಅಧಿಕೃತ ವೆಬ್‌ಸೈಟ್ ಅಥವಾ ಆ್ಯಪ್‌ನಲ್ಲಿ ಪರಿಶೀಲಿಸಿ.',
        ],
        independentVerification:
          'ಸಂಶಯಾಸ್ಪದ ಲಿಂಕ್ ಅಳಿಸಿ, ನೀವು ಖರೀದಿಸಿದ ಅಧಿಕೃತ ಆ್ಯಪ್‌ನಲ್ಲಿ ನೇರವಾಗಿ ಪರಿಶೀಲಿಸಿ.',
        spokenExitScript:
          'ನಾನು ಅಪರಿಚಿತ ಲಿಂಕ್‌ಗಳನ್ನು ಒತ್ತುವುದಿಲ್ಲ. ಅಧಿಕೃತ ವೆಬ್‌ಸೈಟ್‌ನಲ್ಲಿ ಪರಿಶೀಲಿಸುತ್ತೇನೆ.',
        safetyCaveat:
          'ಕೆಲವೊಮ್ಮೆ ಪರಿಚಿತರಿಂದ ಫಾರ್ವರ್ಡ್ ಆದ ಸಂದೇಶಗಳೂ ನಕಲಿಯಾಗಿರಬಹುದು—ಒತ್ತುವ ಮೊದಲು ಯೋಚಿಸಿ.',
        verifiedFacts: [
          'ನಿಜವಾದ ಕೊರಿಯರ್ ಅಥವಾ ಸರ್ಕಾರಿ ಇಲಾಖೆಗಳು ಅಪರಿಚಿತ ಸಣ್ಣ ಲಿಂಕ್ ಮೂಲಕ ದಿಢೀರ್ ಶುಲ್ಕ ಕೇಳುವುದಿಲ್ಲ.',
          'ಅಧಿಕೃತ ಆ್ಯಪ್ ಸ್ಟೋರ್ ಹೊರಗಿನ ಆ್ಯಪ್ ಹಾಕಿಕೊಂಡರೆ ವಂಚಕರು ನಿಮ್ಮ SMS OTP ನೋಡಬಹುದು.',
        ],
        sourceReferences: [
          {
            title: 'ರಾಷ್ಟ್ರೀಯ ಸೈಬರ್ ಅಪರಾಧ ವರದಿ ಪೋರ್ಟಲ್',
            detail: 'ಸಂಶಯಾಸ್ಪದ ಲಿಂಕ್ ಮತ್ತು SMS ವಂಚನೆಯನ್ನು cybercrime.gov.in ಅಥವಾ 1930 ನಲ್ಲಿ ವರದಿ ಮಾಡಿ.',
            url: 'https://cybercrime.gov.in',
          },
          {
            title: 'ಭಾರತೀಯ ರಿಸರ್ವ್ ಬ್ಯಾಂಕ್ (RBI) ಸಾರ್ವಜನಿಕ ಸಲಹೆ',
            detail: 'ಅಪರಿಚಿತ ಲಿಂಕ್‌ಗಳಲ್ಲಿ ಕಾರ್ಡ್ ಅಥವಾ PIN ವಿವರಗಳನ್ನು ಎಂದಿಗೂ ನಮೂದಿಸಬೇಡಿ.',
            url: 'https://www.rbi.org.in',
          },
        ],
        analyzedAt: now,
        inputSummary: 'ತುರ್ತು ರಕ್ಷಣೆ: ಸಂಶಯಾಸ್ಪದ ಸಂದೇಶ / ಲಿಂಕ್',
      },
    },
  };

  return presets[language][category];
}

export function buildWhatsappMessage(
  language: Language,
  result: ScamAnalysisResult,
  contactName?: string,
): string {
  const greeting = contactName ? `${contactName}, ` : '';
  if (language === 'hi') {
    return `${greeting}मुझे अभी एक संदिग्ध कॉल या संदेश मिला है (${result.scamCategory}). कृपया मुझे कॉल करें और पैसा भेजने से पहले इसे जांचने में मेरी मदद करें। (Pause & Protect अलर्ट)`;
  }
  if (language === 'kn') {
    return `${greeting}ನನಗೆ ಈಗ ಒಂದು ಸಂಶಯಾಸ್ಪದ ಕರೆ ಅಥವಾ ಸಂದೇಶ ಬಂದಿದೆ (${result.scamCategory}). ದಯವಿಟ್ಟು ನನಗೆ ಕರೆ ಮಾಡಿ ಮತ್ತು ಹಣ ಕಳುಹಿಸುವ ಮೊದಲು ಇದನ್ನು ಪರಿಶೀಲಿಸಲು ಸಹಾಯ ಮಾಡಿ. (Pause & Protect ಎಚ್ಚರಿಕೆ)`;
  }
  return `${greeting}I just received a suspicious call or message and paused before taking action. Please call me right away to help me verify it safely before I reply or send any money. (Pause & Protect Alert)`;
}
