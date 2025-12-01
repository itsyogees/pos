"use client";
import { useState } from "react";
import { useLanguage } from "../../contexts/LanguageContext";
import { FaCheck, FaTimes, FaCrown, FaStar } from "react-icons/fa";
import "./Pricing.scss";

export default function Pricing() {
  const { t, language } = useLanguage();
  const [showAllFeatures, setShowAllFeatures] = useState(false);
  const [activePlan, setActivePlan] = useState("gold");

  const plans = [
    {
      id: "free",
      name: "POS Free",
      badge: language === 'ta' ? "இலவசம்" : 
             language === 'te' ? "ఉచితం" : 
             language === 'ml' ? "സൗജന്യം" : 
             language === 'kn' ? "ಉಚಿತ" : 
             language === 'hi' ? "मुफ्त" : 
             "Free",
      originalPrice: 0,
      discountedPrice: 0,
      monthlyPrice: 0,
      popular: false,
      isFree: true,
      features: {
        [language === 'ta' ? "சாதனங்களில் தரவை ஒத்திசைக்கவும்" : 
         language === 'te' ? "పరికరాలలో డేటాను సమకాలీకరించండి" : 
         language === 'ml' ? "ഉപകരണങ്ങളിൽ ഡാറ്റ സമന്വയിപ്പിക്കുക" : 
         language === 'kn' ? "ಸಾಧನಗಳಲ್ಲಿ ಡೇಟಾವನ್ನು ಸಿಂಕ್ರೊನೈಸ್ ಮಾಡಿ" : 
         language === 'hi' ? "डिवाइसों में डेटा सिंक करें" : 
         "Sync data across devices"]: false,
        
        [language === 'ta' ? "பல நிறுவனங்களை உருவாக்கவும்" : 
         language === 'te' ? "బహుళ కంపెనీలను సృష్టించండి" : 
         language === 'ml' ? "ഒന്നിലധികം കമ്പനികൾ സൃഷ്ടിക്കുക" : 
         language === 'kn' ? "ಬಹು ಕಂಪನಿಗಳನ್ನು ರಚಿಸಿ" : 
         language === 'hi' ? "एकाधिक कंपनियां बनाएं" : 
         "Create multiple companies"]: language === 'ta' ? "1 நிறுவனம்" : 
         language === 'te' ? "1 కంపెనీ" : 
         language === 'ml' ? "1 കമ്പനി" : 
         language === 'kn' ? "1 ಕಂಪನಿ" : 
         language === 'hi' ? "1 कंपनी" : 
         "1 company",
        
        [language === 'ta' ? "E-way பில்களை உருவாக்கவும்" : 
         language === 'te' ? "E-way బిల్లులను రూపొందించండి" : 
         language === 'ml' ? "E-way ബില്ലുകൾ സൃഷ്ടിക്കുക" : 
         language === 'kn' ? "E-way ಬಿಲ್ಲುಗಳನ್ನು ರಚಿಸಿ" : 
         language === 'hi' ? "ई-वे बिल जनरेट करें" : 
         "Generate E-way Bills"]: false,
        
        [language === 'ta' ? "இன்வாய்ஸ்களில் விளம்பரங்களை அகற்றவும்" : 
         language === 'te' ? "ఇన్వాయిస్లలో ప్రకటనలను తీసివేయండి" : 
         language === 'ml' ? "ഇൻവോയ്സുകളിൽ നിന്ന് പരസ്യങ്ങൾ നീക്കം ചെയ്യുക" : 
         language === 'kn' ? "ಇನ್ವಾಯ್ಸ್‌ಗಳಿಂದ ಜಾಹೀರಾತುಗಳನ್ನು ತೆಗೆದುಹಾಕಿ" : 
         language === 'hi' ? "इनवॉइस से विज्ञापन हटाएं" : 
         "Remove advertisement on invoices"]: false
      }
    },
    {
      id: "silver",
      name: "POS Silver",
      badge: language === 'ta' ? "வெள்ளி" : 
             language === 'te' ? "సిల్వర్" : 
             language === 'ml' ? "സിൽവർ" : 
             language === 'kn' ? "ಸಿಲ್ವರ್" : 
             language === 'hi' ? "सिल्वर" : 
             "Silver",
      originalPrice: 5799,
      discountedPrice: 3399,
      monthlyPrice: 283.25,
      popular: false,
      features: {
        [language === 'ta' ? "சாதனங்களில் தரவை ஒத்திசைக்கவும்" : 
         language === 'te' ? "పరికరాలలో డేటాను సమకాలీకరించండి" : 
         language === 'ml' ? "ഉപകരണങ്ങളിൽ ഡാറ്റ സമന്വയിപ്പിക്കുക" : 
         language === 'kn' ? "ಸಾಧನಗಳಲ್ಲಿ ಡೇಟಾವನ್ನು ಸಿಂಕ್ರೊನೈಸ್ ಮಾಡಿ" : 
         language === 'hi' ? "डिवाइसों में डेटा सिंक करें" : 
         "Sync data across devices"]: true,
        
        [language === 'ta' ? "பல நிறுவனங்களை உருவாக்கவும்" : 
         language === 'te' ? "బహుళ కంపెనీలను సృష్టించండి" : 
         language === 'ml' ? "ഒന്നിലധികം കമ്പനികൾ സൃഷ്ടിക്കുക" : 
         language === 'kn' ? "ಬಹು ಕಂಪನಿಗಳನ್ನು ರಚಿಸಿ" : 
         language === 'hi' ? "एकाधिक कंपनियां बनाएं" : 
         "Create multiple companies"]: language === 'ta' ? "3 நிறுவனங்கள்" : 
         language === 'te' ? "3 కంపెనీలు" : 
         language === 'ml' ? "3 കമ്പനികൾ" : 
         language === 'kn' ? "3 ಕಂಪನಿಗಳು" : 
         language === 'hi' ? "3 कंपनियां" : 
         "3 companies",
        
        [language === 'ta' ? "E-way பில்களை உருவாக்கவும்" : 
         language === 'te' ? "E-way బిల్లులను రూపొందించండి" : 
         language === 'ml' ? "E-way ബില്ലുകൾ സൃഷ്ടിക്കുക" : 
         language === 'kn' ? "E-way ಬಿಲ್ಲುಗಳನ್ನು ರಚಿಸಿ" : 
         language === 'hi' ? "ई-वे बिल जनरेट करें" : 
         "Generate E-way Bills"]: language === 'ta' ? "மாதத்திற்கு 10" : 
         language === 'te' ? "నెలకు 10" : 
         language === 'ml' ? "മാസത്തിൽ 10" : 
         language === 'kn' ? "ತಿಂಗಳಿಗೆ 10" : 
         language === 'hi' ? "महीने में 10" : 
         "10/month",
        
        [language === 'ta' ? "இன்வாய்ஸ்களில் விளம்பரங்களை அகற்றவும்" : 
         language === 'te' ? "ఇన్వాయిస్లలో ప్రకటనలను తీసివేయండి" : 
         language === 'ml' ? "ഇൻവോയ്സുകളിൽ നിന്ന് പരസ്യങ്ങൾ നീക്കം ചെയ്യുക" : 
         language === 'kn' ? "ಇನ್ವಾಯ್ಸ್‌ಗಳಿಂದ ಜಾಹೀರಾತುಗಳನ್ನು ತೆಗೆದುಹಾಕಿ" : 
         language === 'hi' ? "इनवॉइस से विज्ञापन हटाएं" : 
         "Remove advertisement on invoices"]: true
      }
    },
    {
      id: "gold",
      name: "POS Gold",
      badge: language === 'ta' ? "தங்கம்" : 
             language === 'te' ? "గోల్డ్" : 
             language === 'ml' ? "ഗോൾഡ്" : 
             language === 'kn' ? "ಗೋಲ್ಡ್" : 
             language === 'hi' ? "गोल्ड" : 
             "Gold",
      originalPrice: 6999,
      discountedPrice: 3699,
      monthlyPrice: 308.25,
      popular: true,
      features: {
        [language === 'ta' ? "சாதனங்களில் தரவை ஒத்திசைக்கவும்" : 
         language === 'te' ? "పరికరాలలో డేటాను సమకాలీకరించండి" : 
         language === 'ml' ? "ഉപകരണങ്ങളിൽ ഡാറ്റ സമന്വയിപ്പിക്കുക" : 
         language === 'kn' ? "ಸಾಧನಗಳಲ್ಲಿ ಡೇಟಾವನ್ನು ಸಿಂಕ್ರೊನೈಸ್ ಮಾಡಿ" : 
         language === 'hi' ? "डिवाइसों में डेटा सिंक करें" : 
         "Sync data across devices"]: true,
        
        [language === 'ta' ? "பல நிறுவனங்களை உருவாக்கவும்" : 
         language === 'te' ? "బహుళ కంపెనీలను సృష్టించండి" : 
         language === 'ml' ? "ഒന്നിലധികം കമ്പനികൾ സൃഷ്ടിക്കുക" : 
         language === 'kn' ? "ಬಹು ಕಂಪನಿಗಳನ್ನು ರಚಿಸಿ" : 
         language === 'hi' ? "एकाधिक कंपनियां बनाएं" : 
         "Create multiple companies"]: language === 'ta' ? "5 நிறுவனங்கள்" : 
         language === 'te' ? "5 కంపెనీలు" : 
         language === 'ml' ? "5 കമ്പനികൾ" : 
         language === 'kn' ? "5 ಕಂಪನಿಗಳು" : 
         language === 'hi' ? "5 कंपनियां" : 
         "5 companies",
        
        [language === 'ta' ? "E-way பில்களை உருவாக்கவும்" : 
         language === 'te' ? "E-way బిల్లులను రూపొందించండి" : 
         language === 'ml' ? "E-way ബില്ലുകൾ സൃഷ്ടിക്കുക" : 
         language === 'kn' ? "E-way ಬಿಲ್ಲುಗಳನ್ನು ರಚಿಸಿ" : 
         language === 'hi' ? "ई-वे बिल जनरेट करें" : 
         "Generate E-way Bills"]: language === 'ta' ? "வரம்பில்லா" : 
         language === 'te' ? "అపరిమిత" : 
         language === 'ml' ? "അപരിധിയില്ലാത്ത" : 
         language === 'kn' ? "ಅನಿಯಮಿತ" : 
         language === 'hi' ? "असीमित" : 
         "unlimited",
        
        [language === 'ta' ? "இன்வாய்ஸ்களில் விளம்பரங்களை அகற்றவும்" : 
         language === 'te' ? "ఇన్వాయిస్లలో ప్రకటనలను తీసివేయండి" : 
         language === 'ml' ? "ഇൻവോയ്സുകളിൽ നിന്ന് പരസ്യങ്ങൾ നീക്കം ചെയ്യുക" : 
         language === 'kn' ? "ಇನ್ವಾಯ್ಸ್‌ಗಳಿಂದ ಜಾಹೀರಾತುಗಳನ್ನು ತೆಗೆದುಹಾಕಿ" : 
         language === 'hi' ? "इनवॉइस से विज्ञापन हटाएं" : 
         "Remove advertisement on invoices"]: true
      }
    }
  ];

  const allFeatures = [
    {
      category: language === 'ta' ? "அம்சங்கள்" : 
                language === 'te' ? "లక్షణాలు" : 
                language === 'ml' ? "സവിശേഷതകൾ" : 
                language === 'kn' ? "ವೈಶಿಷ್ಟ್ಯಗಳು" : 
                language === 'hi' ? "फीचर्स" : 
                "Features",
      features: [
        { 
          name: language === 'ta' ? "சாதனங்களில் தரவை ஒத்திசைக்கவும்" : 
                language === 'te' ? "పరికరాలలో డేటాను సమకాలీకరించండి" : 
                language === 'ml' ? "ഉപകരണങ്ങളിൽ ഡാറ്റ സമന്വയിപ്പിക്കുക" : 
                language === 'kn' ? "ಸಾಧನಗಳಲ್ಲಿ ಡೇಟಾವನ್ನು ಸಿಂಕ್ರೊನೈಸ್ ಮಾಡಿ" : 
                language === 'hi' ? "डिवाइसों में डेटा सिंक करें" : 
                "Sync data across devices", 
          free: false,
          silver: true, 
          gold: true 
        },
        { 
          name: language === 'ta' ? "பல நிறுவனங்களை உருவாக்கவும்" : 
                language === 'te' ? "బహుళ కంపెనీలను సృష్టించండి" : 
                language === 'ml' ? "ഒന്നിലധികം കമ്പനികൾ സൃഷ്ടിക്കുക" : 
                language === 'kn' ? "ಬಹು ಕಂಪನಿಗಳನ್ನು ರಚಿಸಿ" : 
                language === 'hi' ? "एकाधिक कंपनियां बनाएं" : 
                "Create multiple companies", 
          free: language === 'ta' ? "1 நிறுவனம்" : 
                language === 'te' ? "1 కంపెనీ" : 
                language === 'ml' ? "1 കമ്പനി" : 
                language === 'kn' ? "1 ಕಂಪನಿ" : 
                language === 'hi' ? "1 कंपनी" : 
                "1 company",
          silver: language === 'ta' ? "3 நிறுவனங்கள்" : 
                  language === 'te' ? "3 కంపెనీలు" : 
                  language === 'ml' ? "3 കമ്പനികൾ" : 
                  language === 'kn' ? "3 ಕಂಪನಿಗಳು" : 
                  language === 'hi' ? "3 कंपनियां" : 
                  "3 companies", 
          gold: language === 'ta' ? "5 நிறுவனங்கள்" : 
                language === 'te' ? "5 కంపెనీలు" : 
                language === 'ml' ? "5 കമ്പനികൾ" : 
                language === 'kn' ? "5 ಕಂಪನಿಗಳು" : 
                language === 'hi' ? "5 कंपनियां" : 
                "5 companies" 
        },
        { 
          name: language === 'ta' ? "E-way பில்களை உருவாக்கவும்" : 
                language === 'te' ? "E-way బిల్లులను రూపొందించండి" : 
                language === 'ml' ? "E-way ബില്ലുകൾ സൃഷ്ടിക്കുക" : 
                language === 'kn' ? "E-way ಬಿಲ್ಲುಗಳನ್ನು ರಚಿಸಿ" : 
                language === 'hi' ? "ई-वे बिल जनरेट करें" : 
                "Generate E-way Bills", 
          free: false,
          silver: language === 'ta' ? "மாதத்திற்கு 10" : 
                  language === 'te' ? "నెలకు 10" : 
                  language === 'ml' ? "മാസത്തിൽ 10" : 
                  language === 'kn' ? "ತಿಂಗಳಿಗೆ 10" : 
                  language === 'hi' ? "महीने में 10" : 
                  "10 per month", 
          gold: language === 'ta' ? "வரம்பில்லா" : 
                language === 'te' ? "అపరిమిత" : 
                language === 'ml' ? "അപരിധിയില്ലാത്ത" : 
                language === 'kn' ? "ಅನಿಯಮಿತ" : 
                language === 'hi' ? "असीमित" : 
                "unlimited" 
        },
        { 
          name: language === 'ta' ? "நீக்கப்பட்ட பரிவர்த்தனைகளை மீட்டமைக்கவும்" : 
                language === 'te' ? "తొలగించబడిన లావాదేవీలను పునరుద్ధరించండి" : 
                language === 'ml' ? "ഇല്ലാതാക്കിയ ഇടപാടുകൾ പുനഃസ്ഥാപിക്കുക" : 
                language === 'kn' ? "ಅಳಿಸಿದ ವಹಿವಾಟುಗಳನ್ನು ಮರುಸ್ಥಾಪಿಸಿ" : 
                language === 'hi' ? "हटाई गई लेनदेन पुनर्स्थापित करें" : 
                "Restore deleted transactions", 
          free: false,
          silver: language === 'ta' ? "2 பரிவர்த்தனைகள்" : 
                  language === 'te' ? "2 లావాదేవీలు" : 
                  language === 'ml' ? "2 ഇടപാടുകൾ" : 
                  language === 'kn' ? "2 ವಹಿವಾಟುಗಳು" : 
                  language === 'hi' ? "2 लेनदेन" : 
                  "2 transactions", 
          gold: language === 'ta' ? "வரம்பில்லா" : 
                language === 'te' ? "అపరిమిత" : 
                language === 'ml' ? "അപരിധിയില്ലാത്ത" : 
                language === 'kn' ? "ಅನಿಯಮಿತ" : 
                language === 'hi' ? "असीमित" : 
                "unlimited" 
        },
        { 
          name: language === 'ta' ? "இன்வாய்ஸ்களில் விளம்பரங்களை அகற்றவும்" : 
                language === 'te' ? "ఇన్వాయిస్లలో ప్రకటనలను తీసివేయండி" : 
                language === 'ml' ? "ഇൻവോയ്സുകളിൽ നിന്ന് പരസ്യങ്ങൾ നീക്കം ചെയ്യുക" : 
                language === 'kn' ? "ಇನ್ವಾಯ್ಸ್‌ಗಳಿಂದ ಜಾಹೀರಾತುಗಳನ್ನು ತೆಗೆದುಹಾಕಿ" : 
                language === 'hi' ? "इनवॉइस से विज्ञापन हटाएं" : 
                "Remove advertisement on invoices", 
          silver: true, 
          gold: true 
        },
        { 
          name: language === 'ta' ? "பல விலை நிர்ணயம்" : 
                language === 'te' ? "బహుళ ధర నిర్ణయం" : 
                language === 'ml' ? "ഒന്നിലധികം വിലനിർണ്ണയം" : 
                language === 'kn' ? "ಬಹು ಬೆಲೆ ನಿಗದಿ" : 
                language === 'hi' ? "एकाधिक मूल्य निर्धारण" : 
                "Set multiple pricing for items", 
          silver: true, 
          gold: true 
        },
        { 
          name: language === 'ta' ? "பொருட்களை மொத்தமாக புதுப்பிக்கவும்" : 
                language === 'te' ? "సామగ్రిని స్థూలంగా నవీకరించండి" : 
                language === 'ml' ? "ഇനങ്ങൾ സ്ഥൂലമായി അപ്ഡേറ്റ് ചെയ്യുക" : 
                language === 'kn' ? "ಐಟಂಗಳನ್ನು ಬೃಹತ್ ಆಗಿ ನವೀಕರಿಸಿ" : 
                language === 'hi' ? "आइटम बल्क में अपडेट करें" : 
                "Update Items in bulk", 
          silver: true, 
          gold: true 
        },
        { 
          name: language === 'ta' ? "கட்சிகளுக்கு கிரெடிட் வரம்பு அமைக்கவும்" : 
                language === 'te' ? "పార్టీలకు క్రెడిట్ పరిమితిని సెట్ చేయండి" : 
                language === 'ml' ? "പാർട്ടികൾക്ക് ക്രെഡിറ്റ് ലിമിറ്റ് സജ്ജമാക്കുക" : 
                language === 'kn' ? "ಪಕ್ಷಗಳಿಗೆ ಕ್ರೆಡಿಟ್ ಮಿತಿಯನ್ನು ಹೊಂದಿಸಿ" : 
                language === 'hi' ? "पार्टियों के लिए क्रेडिट लिमिट सेट करें" : 
                "Set credit limit for parties", 
          silver: true, 
          gold: true 
        },
        { 
          name: language === 'ta' ? "நிலையான சொத்துக்களைச் சேர்க்கவும்" : 
                language === 'te' ? "స్థిర ఆస్తులను జోడించండి" : 
                language === 'ml' ? "നിശ്ചിത ആസ്തികൾ ചേർക്കുക" : 
                language === 'kn' ? "ಸ್ಥಿರ ಆಸ್ತಿಗಳನ್ನು ಸೇರಿಸಿ" : 
                language === 'hi' ? "फिक्स्ड एसेट्स जोड़ें" : 
                "Add Fixed Assets", 
          silver: true, 
          gold: true 
        },
        { 
          name: language === 'ta' ? "தானியங்கி கட்டண நினைவூட்டல்கள்" : 
                language === 'te' ? "ఆటోమేటిక్ పేమెంట్ రిమైండర్లు" : 
                language === 'ml' ? "ഓട്ടോമേറ്റഡ് പേമെന്റ് ഓർമ്മപ്പെടുത്തലുകൾ" : 
                language === 'kn' ? "ಸ್ವಯಂಚಾಲಿತ ಪಾವತಿ ಜ್ಞಾಪನೆಗಳು" : 
                language === 'hi' ? "ऑटोमेटेड पेमेंट रिमाइंडर्स" : 
                "Automate Payment Reminders", 
          silver: true, 
          gold: true 
        },
        { 
          name: language === 'ta' ? "பல ஆர்டர்களை ஒன்றிணைக்கவும்" : 
                language === 'te' ? "బహుళ ఆర్డర్లను కలపండి" : 
                language === 'ml' ? "ഒന്നിലധികം ഓർഡറുകൾ സംയോജിപ്പിക്കുക" : 
                language === 'kn' ? "ಬಹು ಆರ್ಡರ್‌ಗಳನ್ನು ಸಂಯೋಜಿಸಿ" : 
                language === 'hi' ? "एकाधिक ऑर्डर संयोजित करें" : 
                "Combine multiple orders/challans into one sale", 
          silver: true, 
          gold: true 
        },
        { 
          name: language === 'ta' ? "கணக்கியல் தொகுதி" : 
                language === 'te' ? "అకౌంటింగ్ మాడ్యూల్" : 
                language === 'ml' ? "അക്കൗണ്ടിംഗ് മൊഡ്യൂൾ" : 
                language === 'kn' ? "ಲೆಕ್ಕಪತ್ರ ಮಾಡ್ಯೂಲ್" : 
                language === 'hi' ? "अकाउंटिंग मॉड्यूल" : 
                "Accounting Module", 
          silver: true, 
          gold: true 
        },
        { 
          name: language === 'ta' ? "WhatsApp இணைப்பு" : 
                language === 'te' ? "WhatsApp కనెక్ట్" : 
                language === 'ml' ? "WhatsApp കണക്റ്റ്" : 
                language === 'kn' ? "WhatsApp ಕನೆಕ್ಟ್" : 
                language === 'hi' ? "WhatsApp कनेक्ट" : 
                "WhatsApp Connect", 
          silver: true, 
          gold: true 
        },
        { 
          name: language === 'ta' ? "Google சுயவிவர மேலாளர்" : 
                language === 'te' ? "Google ప్రొఫైల్ మేనేజర్" : 
                language === 'ml' ? "Google പ്രൊഫൈൽ മാനേജർ" : 
                language === 'kn' ? "Google ಪ್ರೊಫೈಲ್ ಮ್ಯಾನೇಜರ್" : 
                language === 'hi' ? "Google प्रोफाइल मैनेजर" : 
                "Google Profile Manager", 
          silver: true, 
          gold: true 
        }
      ]
    },
    {
      category: language === 'ta' ? "அறிக்கைகள்" : 
                language === 'te' ? "నివేదికలు" : 
                language === 'ml' ? "റിപ്പോർട്ടുകൾ" : 
                language === 'kn' ? "ವರದಿಗಳು" : 
                language === 'hi' ? "रिपोर्ट्स" : 
                "Reports",
      features: [
        { 
          name: language === 'ta' ? "இருப்பு sheet" : 
                language === 'te' ? "బ్యాలెన్స్ షీట్" : 
                language === 'ml' ? "ബാലൻസ് ഷീറ്റ്" : 
                language === 'kn' ? "ಬ್ಯಾಲೆನ್ಸ್ ಶೀಟ್" : 
                language === 'hi' ? "बैलेंस शीट" : 
                "Balance Sheet", 
          silver: true, 
          gold: true 
        },
        { 
          name: language === 'ta' ? "பில் வாரியான லாப மற்றும் நட்ட அறிக்கைகள்" : 
                language === 'te' ? "బిల్వైస్ ప్రాఫిట్ మరియు లాస్ నివేదికలు" : 
                language === 'ml' ? "ബിൽവൈസ് ലാഭനഷ്ട റിപ്പോർട്ടുകൾ" : 
                language === 'kn' ? "ಬಿಲ್ವೈಸ್ ಲಾಭ ಮತ್ತು ನಷ್ಟ ವರದಿಗಳು" : 
                language === 'hi' ? "बिलवाइज प्रॉफिट एंड लॉस रिपोर्ट्स" : 
                "Billwise Profit and Loss Reports", 
          silver: true, 
          gold: true 
        },
        { 
          name: language === 'ta' ? "கட்சி வாரியான லாப மற்றும் நட்ட அறிக்கை" : 
                language === 'te' ? "పార్టీవైస్ ప్రాఫిట్ మరియు లాస్ నివేదిక" : 
                language === 'ml' ? "പാർട്ടിവൈസ് ലാഭനഷ്ട റിപ്പോർട്ട്" : 
                language === 'kn' ? "ಪಾರ್ಟಿವೈಸ್ ಲಾಭ ಮತ್ತು ನಷ್ಟ ವರದಿ" : 
                language === 'hi' ? "पार्टीवाइज प्रॉफिट एंड लॉस रिपोर्ट" : 
                "Partywise Profit and Loss Report", 
          silver: true, 
          gold: true 
        },
        { 
          name: language === 'ta' ? "ஐட்டம் தொகுப்பு மற்றும் சீரியல் அறிக்கை" : 
                language === 'te' ? "ఐటెమ్ బ్యాచ్ మరియు సీరియల్ నివేదిక" : 
                language === 'ml' ? "ഇനം ബാച്ച്, സീരിയൽ റിപ്പോർട്ട്" : 
                language === 'kn' ? "ಐಟಂ ಬ್ಯಾಚ್ ಮತ್ತು ಸೀರಿಯಲ್ ವರದಿ" : 
                language === 'hi' ? "आइटम बैच और सीरियल रिपोर्ट" : 
                "Item Batch and Serial Report", 
          silver: true, 
          gold: true 
        }
      ]
    },
    {
      category: language === 'ta' ? "அமைப்புகள்" : 
                language === 'te' ? "సెట్టింగ్‌లు" : 
                language === 'ml' ? "ക്രമീകരണങ്ങൾ" : 
                language === 'kn' ? "ಸೆಟ್ಟಿಂಗ್‌ಗಳು" : 
                language === 'hi' ? "सेटिंग्स" : 
                "Settings",
      features: [
        { 
          name: language === 'ta' ? "இன்வாய்ஸ்களில் TCS சேர்க்கவும்" : 
                language === 'te' ? "ఇన్వాయిస్లలో TCSని జోడించండి" : 
                language === 'ml' ? "ഇൻവോയ്സുകളിൽ TCS ചേർക്കുക" : 
                language === 'kn' ? "ಇನ್ವಾಯ್ಸ್‌ಗಳಲ್ಲಿ TCS ಸೇರಿಸಿ" : 
                language === 'hi' ? "इनवॉइस पर TCS जोड़ें" : 
                "Add TCS on invoices", 
          silver: true, 
          gold: true 
        },
        { 
          name: language === 'ta' ? "ஒவ்வொரு கட்சிக்கும் வெவ்வேறு விகிதங்களை வைத்திருங்கள்" : 
                language === 'te' ? "ప్రతి పార్టీకి వేర్వేరు రేట్లను ఉంచండి" : 
                language === 'ml' ? "ഓരോ പാർട്ടിക്കും വ്യത്യസ്ത നിരക്കുകൾ സൂക്ഷിക്കുക" : 
                language === 'kn' ? "ಪ್ರತಿ ಪಕ್ಷಕ್ಕೆ ವಿಭಿನ್ನ ದರಗಳನ್ನು ಇರಿಸಿ" : 
                language === 'hi' ? "प्रत्येक पार्टी के लिए अलग-अलग दर रखें" : 
                "Keep different rates for each party", 
          silver: true, 
          gold: true 
        },
        { 
          name: language === 'ta' ? "பல நிறுவனங்களை உருவாக்கவும்" : 
                language === 'te' ? "బహుళ సంస్థలను సృష్టించండి" : 
                language === 'ml' ? "ഒന്നിലധികം ഫर्मുകൾ സൃഷ്ടിക്കുക" : 
                language === 'kn' ? "ಬಹು ಫರ್ಮ್‌ಗಳನ್ನು ರಚಿಸಿ" : 
                language === 'hi' ? "एकाधिक फर्म बनाएं" : 
                "Create Multiple Firms", 
          silver: language === 'ta' ? "3 நிறுவனங்கள்" : 
                  language === 'te' ? "3 సంస్థలు" : 
                  language === 'ml' ? "3 ഫം" : 
                  language === 'kn' ? "3 ಫರ್ಮ್‌ಗಳು" : 
                  language === 'hi' ? "3 फर्म" : 
                  "3 Firms", 
          gold: language === 'ta' ? "5 நிறுவனங்கள்" : 
                language === 'te' ? "5 సంస్థలు" : 
                language === 'ml' ? "5 ഫം" : 
                language === 'kn' ? "5 ಫರ್ಮ್‌ಗಳು" : 
                language === 'hi' ? "5 फर्म" : 
                "5 Firms" 
        },
        { 
          name: language === 'ta' ? "இன்வாய்ஸ்களில் லாபத்தை சரிபார்க்கவும்" : 
                language === 'te' ? "ఇన్వాయిస్లపై లాభాన్ని తనిఖీ చేయండి" : 
                language === 'ml' ? "ഇൻവോയ്സുകളിൽ ലാഭം പരിശോധിക്കുക" : 
                language === 'kn' ? "ಇನ್ವಾಯ್ಸ್‌ಗಳಲ್ಲಿ ಲಾಭವನ್ನು ಪರಿಶೀಲಿಸಿ" : 
                language === 'hi' ? "इनवॉइस पर प्रॉफिट चेक करें" : 
                "Check Profit on Invoices", 
          silver: true, 
          gold: true 
        },
        { 
          name: language === 'ta' ? "உள்ளீட்டு வரி கிரெடிட்டுடன் செலவுகளைச் சேர்க்கவும்" : 
                language === 'te' ? "ఇన్పుట్ టాక్స్ క్రెడిట్‌తో ఖర్చులను జోడించండి" : 
                language === 'ml' ? "ഇൻപുട്ട് ടാക്സ് ക്രെഡിറ്റ് ഉപയോഗിച്ച് ചെലവുകൾ ചേർക്കുക" : 
                language === 'kn' ? "ಇನ್ಪುಟ್ ಟ್ಯಾಕ್ಸ್ ಕ್ರೆಡಿಟ್‌ನೊಂದಿಗೆ ಖರ್ಚುಗಳನ್ನು ಸೇರಿಸಿ" : 
                language === 'hi' ? "इनपुट टैक्स क्रेडिट के साथ खर्चे जोड़ें" : 
                "Add Expenses with input tax credit", 
          silver: true, 
          gold: true 
        },
        { 
          name: language === 'ta' ? "பொருட்களுக்கு கூடுதல் புலங்களைச் சேர்க்கவும்" : 
                language === 'te' ? "ఐటెమ్‌లకు అదనపు ఫీల్డ్‌లను జోడించండి" : 
                language === 'ml' ? "ഇനങ്ങളിലേക്ക് അധിക ഫീൽഡുകൾ ചേർക്കുക" : 
                language === 'kn' ? "ಐಟಂ‌ಗಳಿಗೆ ಹೆಚ್ಚುವರಿ ಫೀಲ್ಡ್‌ಗಳನ್ನು ಸೇರಿಸಿ" : 
                language === 'hi' ? "आइटम में अतिरिक्त फील्ड जोड़ें" : 
                "Add additional fields to items", 
          silver: true, 
          gold: true 
        },
        { 
          name: language === 'ta' ? "சுயமாக பரிவர்த்தனை செய்தியை அனுப்பவும்" : 
                language === 'te' ? "స్వయంగా లావాదేవీ సందేశాన్ని పంపండి" : 
                language === 'ml' ? "സ്വയം ഇടപാട് സന്ദേശം അയയ്ക്കുക" : 
                language === 'kn' ? "ಸ್ವಯಂಗೆ ವಹಿವಾಟು ಸಂದೇಶವನ್ನು ಕಳುಹಿಸಿ" : 
                language === 'hi' ? "स्वयं को लेनदेन संदेश भेजें" : 
                "Send transaction message to self", 
          silver: true, 
          gold: true 
        },
        { 
          name: language === 'ta' ? "பரிவர்த்தனையைப் புதுப்பிக்கும் போது செய்தியை அனுப்பவும்" : 
                language === 'te' ? "ఏదైనా లావాదేవీని నవీకరించినప్పుడు సందేశాన్ని పంపండి" : 
                language === 'ml' ? "ഏതെങ്കിലും ഇടപാട് അപ്ഡേറ്റ് ചെയ്യുമ്പോൾ സന്ദേശം അയയ്ക്കുക" : 
                language === 'kn' ? "ಯಾವುದೇ ವಹಿವಾಟನ್ನು ನವೀಕರಿಸುವಾಗ ಸಂದೇಶವನ್ನು ಕಳುಹಿಸಿ" : 
                language === 'hi' ? "किसी भी लेनदेन अपडेट करने पर संदेश भेजें" : 
                "Send message on updating any transaction", 
          silver: true, 
          gold: true 
        },
        { 
          name: language === 'ta' ? "இன்வாய்ஸ்களில் TDS சேர்க்கவும்" : 
                language === 'te' ? "ఇన్వాయిస్లలో TDSని జోడించండి" : 
                language === 'ml' ? "ഇൻവോയ്സുകളിൽ TDS ചേർക്കുക" : 
                language === 'kn' ? "ಇನ್ವಾಯ್ಸ್‌ಗಳಲ್ಲಿ TDS ಸೇರಿಸಿ" : 
                language === 'hi' ? "इनवॉइस पर TDS जोड़ें" : 
                "Add TDS on invoices", 
          silver: true, 
          gold: true 
        },
        { 
          name: language === 'ta' ? "சேவை நினைவூட்டல்கள்" : 
                language === 'te' ? "సేవా రిమైండర్లు" : 
                language === 'ml' ? "സേവന ഓർമ്മപ്പെടുത്തലുകൾ" : 
                language === 'kn' ? "ಸೇವಾ ಜ್ಞಾಪನೆಗಳು" : 
                language === 'hi' ? "सेवा रिमाइंडर्स" : 
                "Service reminders", 
          silver: true, 
          gold: true 
        },
        { 
          name: language === 'ta' ? "பொருட்களுக்கான தனிப்பயன் புலங்களைச் சேர்க்கவும்" : 
                language === 'te' ? "ఐటెమ్‌ల కోసం కస్టమ్ ఫీల్డ్‌లను జోడించండి" : 
                language === 'ml' ? "ഇനങ്ങൾക്കായി കസ്റ്റം ഫീൽഡുകൾ ചേർക്കുക" : 
                language === 'kn' ? "ಐಟಂ‌ಗಳಿಗೆ ಕಸ್ಟಮ್ ಫೀಲ್ಡ್‌ಗಳನ್ನು ಸೇರಿಸಿ" : 
                language === 'hi' ? "आइटम के लिए कस्टम फील्ड जोड़ें" : 
                "Add Custom Fields for Items", 
          silver: true, 
          gold: true 
        }
      ]
    }
  ];

  const FeatureIcon = ({ available }) => {
    if (available === true) {
      return <FaCheck className="feature-icon check" />;
    } else if (available === false) {
      return <FaTimes className="feature-icon cross" />;
    }
    return <span className="feature-text">{available}</span>;
  };

  return (
    <div className="pricing-page">
      {/* Hero Section */}
      <section className="pricing-hero">
        <div className="container">
          <div className="hero-content">
            <h1>
              {language === 'ta' ? "எளிய விலைப்படுத்தல்" : 
               language === 'te' ? "సరళమైన ధర నిర్ణయం" : 
               language === 'ml' ? "ലളിതമായ വിലനിർണ്ണയം" : 
               language === 'kn' ? "ಸರಳ ಬೆಲೆ ನಿಗದಿ" : 
               language === 'hi' ? "सरल मूल्य निर्धारण" : 
               "Simple Pricing"}{" "}
              <span className="highlight">
                {language === 'ta' ? "அனைவருக்கும்" : 
                 language === 'te' ? "అందరికీ" : 
                 language === 'ml' ? "എല്ലാവർക്കും" : 
                 language === 'kn' ? "ಎಲ್ಲರಿಗೂ" : 
                 language === 'hi' ? "सभी के लिए" : 
                 "For Everyone"}
              </span>
            </h1>
            <p className="hero-subtitle">
              {language === 'ta' ? "உங்கள் வணிகத் தேவைகளுக்கு ஏற்ற விலைத் திட்டங்களைத் தேர்ந்தெடுக்கவும்" : 
               language === 'te' ? "మీ వ్యాపార అవసరాలకు అనుగుణంగా ధర పథకాలను ఎంచుకోండి" : 
               language === 'ml' ? "നിങ്ങളുടെ ബിസിനസ് ആവശ്യങ്ങൾക്ക് അനുയോജ്യമായ വിലപദ്ധതികൾ തിരഞ്ഞെടുക്കുക" : 
               language === 'kn' ? "ನಿಮ್ಮ ವ್ಯವಹಾರದ ಅಗತ್ಯಗಳಿಗೆ ಅನುಗುಣವಾದ ಬೆಲೆ ಯೋಜನೆಗಳನ್ನು ಆರಿಸಿ" : 
               language === 'hi' ? "अपनी व्यवसाय आवश्यकताओं के अनुरूप मूल्य योजनाएं चुनें" : 
               "Choose pricing plans that suit your business needs"}
            </p>
          </div>
        </div>
      </section>

      {/* Pricing Cards Section */}
      <section className="pricing-cards-section">
        <div className="container">
          <div className="pricing-cards">
            {plans.map((plan) => (
              <div
                key={plan.id}
                className={`pricing-card ${plan.popular ? 'popular' : ''} ${plan.isFree ? 'free-plan' : ''} ${activePlan === plan.id ? 'active' : ''}`}
                onClick={() => setActivePlan(plan.id)}
              >
                {plan.popular && (
                  <div className="popular-badge">
                    <FaCrown className="crown-icon" />
                    {language === 'ta' ? "மிகவும் பிரபலமானது" : 
                     language === 'te' ? "అత్యంత ప్రజాదరణ" : 
                     language === 'ml' ? "ഏറ്റവും ജനപ్రിയമായത്" : 
                     language === 'kn' ? "ಹೆಚ್ಚು ಜನಪ್ರಿಯ" : 
                     language === 'hi' ? "सबसे लोकप्रिय" : 
                     "Most Popular"}
                  </div>
                )}

                <div className="plan-header">
                  
                  <h3 className="plan-name">{plan.name}</h3>
                  
                  <div className="price-section">
                    {plan.isFree ? (
                      <>
                        <div className="free-price">
                          {language === 'ta' ? "இலவசம்" : 
                           language === 'te' ? "ఉచితం" : 
                           language === 'ml' ? "സൗജന്യം" : 
                           language === 'kn' ? "ಉಚಿತ" : 
                           language === 'hi' ? "मुफ्त" : 
                           "Free"}
                        </div>
                        <div className="free-subtitle">
                          {language === 'ta' ? "எப்போதும்" : 
                           language === 'te' ? "ఎప్పటికీ" : 
                           language === 'ml' ? "എന്നെന്നേക്കുമായി" : 
                           language === 'kn' ? "ಶಾಶ್ವತವಾಗಿ" : 
                           language === 'hi' ? "हमेशा के लिए" : 
                           "Forever"}
                        </div>
                      </>
                    ) : (
                      <>
                        <div className="original-price">₹{plan.originalPrice}</div>
                        <div className="discounted-price">₹{plan.discountedPrice}</div>
                        <div className="monthly-price">
                          ₹{plan.monthlyPrice}/
                          {language === 'ta' ? "மாதம்" : 
                           language === 'te' ? "నెల" : 
                           language === 'ml' ? "മാസം" : 
                           language === 'kn' ? "ತಿಂಗಳು" : 
                           language === 'hi' ? "महीना" : 
                           "month"}
                        </div>
                        <div className="savings-badge">
                          {language === 'ta' ? "சேமிப்பு" : 
                           language === 'te' ? "పొదుపు" : 
                           language === 'ml' ? "സമ്പാദ്യം" : 
                           language === 'kn' ? "ಉಳಿತಾಯ" : 
                           language === 'hi' ? "बचत" : 
                           "Save"} ₹{plan.originalPrice - plan.discountedPrice}
                        </div>
                      </>
                    )}
                  </div>

                  <button className={`cta-button ${plan.isFree ? 'free-button' : ''}`}>
                    {plan.isFree ? (
                      language === 'ta' ? "இலவசமாக தொடங்குங்கள்" : 
                      language === 'te' ? "ఉచితంగా ప్రారంభించండి" : 
                      language === 'ml' ? "സൗജന്യമായി ആരംഭിക്കുക" : 
                      language === 'kn' ? "ಉಚಿತವಾಗಿ ಪ್ರಾರಂಭಿಸಿ" : 
                      language === 'hi' ? "मुफ्त में शुरू करें" : 
                      "Start Free"
                    ) : (
                      <>
                        {language === 'ta' ? "பெறு" : 
                         language === 'te' ? "పొందండి" : 
                         language === 'ml' ? "നേടുക" : 
                         language === 'kn' ? "ಪಡೆಯಿರಿ" : 
                         language === 'hi' ? "प्राप्त करें" : 
                         "Get"} {plan.name}
                      </>
                    )}
                  </button>
                </div>

                <div className="features-list">
                  {Object.entries(plan.features).map(([feature, value]) => (
                    <div key={feature} className="feature-item">
                      <span className="feature-name">{feature}</span>
                      <div className="feature-icon-container">
                        {value === true ? (
                          <FaCheck className="feature-icon check" />
                        ) : value === false ? (
                          <FaTimes className="feature-icon cross" />
                        ) : (
                          <span className="feature-text">{value}</span>
                        )}
                      </div>
                    </div>
                  ))}
                  
                  <div className="more-features">
                    <button 
                      className="more-features-btn"
                      onClick={(e) => {
                        e.stopPropagation();
                        setShowAllFeatures(true);
                      }}
                    >
                      {language === 'ta' ? "அனைத்து அம்சங்களையும் காண்க" : 
                       language === 'te' ? "అన్ని లక్షణాలను వీక్షించండి" : 
                       language === 'ml' ? "എല്ലാ സവിശേഷതകളും കാണുക" : 
                       language === 'kn' ? "ಎಲ್ಲಾ ವೈಶಿಷ್ಟ್ಯಗಳನ್ನು ವೀಕ್ಷಿಸಿ" : 
                       language === 'hi' ? "सभी फीचर्स देखें" : 
                       "View All Features"}
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Feature Comparison Modal */}
      {showAllFeatures && (
        <div className="feature-modal-overlay" onClick={() => setShowAllFeatures(false)}>
          <div className="feature-modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>
                {language === 'ta' ? "அம்ச ஒப்பீடு" : 
                 language === 'te' ? "లక్షణాల పోలిక" : 
                 language === 'ml' ? "സവിശേഷതകളുടെ താരതമ്യം" : 
                 language === 'kn' ? "ವೈಶಿಷ್ಟ್ಯಗಳ ಹೋಲಿಕೆ" : 
                 language === 'hi' ? "फीचर तुलना" : 
                 "Feature Comparison"}
              </h2>
              <button 
                className="close-modal"
                onClick={() => setShowAllFeatures(false)}
              >
                <FaTimes />
              </button>
            </div>

            <div className="feature-comparison">
              <div className="comparison-header">
                <div className="feature-column">
                  <span>
                    {language === 'ta' ? "அம்சங்கள்" : 
                     language === 'te' ? "లక్షణాలు" : 
                     language === 'ml' ? "സവിശേഷതകൾ" : 
                     language === 'kn' ? "ವೈಶಿಷ್ಟ್ಯಗಳು" : 
                     language === 'hi' ? "फीचर्स" : 
                     "Features"}
                  </span>
                </div>
                <div className="plan-column free">
                  <span>
                    {language === 'ta' ? "இலவசம்" : 
                     language === 'te' ? "ఉచితం" : 
                     language === 'ml' ? "സൗജന്യം" : 
                     language === 'kn' ? "ಉಚಿತ" : 
                     language === 'hi' ? "मुफ्त" : 
                     "Free"}
                  </span>
                </div>
                <div className="plan-column silver">
                  <span>
                    {language === 'ta' ? "வெள்ளி" : 
                     language === 'te' ? "సిల్వర్" : 
                     language === 'ml' ? "സിൽവർ" : 
                     language === 'kn' ? "ಸಿಲ್ವರ್" : 
                     language === 'hi' ? "सिल्वर" : 
                     "Silver"}
                  </span>
                </div>
                <div className="plan-column gold">
                  <span>
                    {language === 'ta' ? "தங்கம்" : 
                     language === 'te' ? "గోల్డ్" : 
                     language === 'ml' ? "ഗോൾഡ്" : 
                     language === 'kn' ? "ಗೋಲ್ಡ್" : 
                     language === 'hi' ? "गोल्ड" : 
                     "Gold"}
                  </span>
                </div>
              </div>

              <div className="comparison-body">
                {allFeatures.map((section, sectionIndex) => (
                  <div key={sectionIndex} className="feature-section">
                    <div className="section-header">
                      <h4>{section.category}</h4>
                    </div>
                    {section.features.map((feature, featureIndex) => (
                      <div key={featureIndex} className="comparison-row">
                        <div className="feature-column">
                          <span className="feature-name">{feature.name}</span>
                        </div>
                        <div className="plan-column free">
                          <FeatureIcon available={feature.free !== undefined ? feature.free : false} />
                        </div>
                        <div className="plan-column silver">
                          <FeatureIcon available={feature.silver} />
                        </div>
                        <div className="plan-column gold">
                          <FeatureIcon available={feature.gold} />
                        </div>
                      </div>
                    ))}
                  </div>
                ))}
              </div>
            </div>

            <div className="modal-footer">
              <button 
                className="close-comparison-btn"
                onClick={() => setShowAllFeatures(false)}
              >
                {language === 'ta' ? "ஒப்பீட்டை மூடு" : 
                 language === 'te' ? "పోలికను మూసివేయండి" : 
                 language === 'ml' ? "താരതമ്യം അടയ്ക്കുക" : 
                 language === 'kn' ? "ಹೋಲಿಕೆಯನ್ನು ಮುಚ್ಚಿ" : 
                 language === 'hi' ? "तुलना बंद करें" : 
                 "Close Comparison"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}