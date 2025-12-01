"use client";
import { useState } from "react";
import { FaShoppingCart, FaBarcode, FaReceipt, FaChartLine, FaBox, FaUsers, FaCreditCard, FaMobileAlt, FaCloud, FaShieldAlt } from "react-icons/fa";
import Image from "next/image";
import { useLanguage } from "../../contexts/LanguageContext";
import "./Pos.scss";

export default function Pos() {
  const { t, language } = useLanguage();
  const [activeFeature, setActiveFeature] = useState(0);

  const features = [
    {
      icon: FaShoppingCart,
      title: language === 'ta' ? "விரைவான பில்லிங்" :
             language === 'te' ? "వేగవంతమైన బిల్లింగ్" :
             language === 'ml' ? "വേഗത്തിലുള്ള ബില്ലിംഗ്" :
             language === 'kn' ? "ವೇಗದ ಬಿಲ್ಲಿಂಗ್" :
             language === 'hi' ? "तेज़ बिलिंग" :
             "Fast Billing",
      description: language === 'ta' ? "வாடிக்கையாளர்களுக்கு விரைவாக சேவை செய்யுங்கள். பார்கோடு ஸ்கேனிங் மற்றும் விரைவான தேடலுடன் வினாடிகளில் பில் உருவாக்குங்கள்." :
                  language === 'te' ? "కస్టమర్‌లకు వేగంగా సేవ చేయండి. బార్‌కోడ్ స్కానింగ్ మరియు త్వరిత శోధనతో సెకన్లలో బిల్లులు సృష్టించండి." :
                  language === 'ml' ? "ഉപഭോക്താക്കൾക്ക് വേഗത്തിൽ സേവനം നൽകുക. ബാർകോഡ് സ്കാനിംഗും വേഗത്തിലുള്ള തിരയലും ഉപയോഗിച്ച് സെക്കൻഡുകൾക്കുള്ളിൽ ബില്ലുകൾ സൃഷ്ടിക്കുക." :
                  language === 'kn' ? "ಗ್ರಾಹಕರಿಗೆ ವೇಗವಾಗಿ ಸೇವೆ ಸಲ್ಲಿಸಿ. ಬಾರ್‌ಕೋಡ್ ಸ್ಕ್ಯಾನಿಂಗ್ ಮತ್ತು ತ್ವರಿತ ಹುಡುಕಾಟದೊಂದಿಗೆ ಸೆಕೆಂಡುಗಳಲ್ಲಿ ಬಿಲ್ಲುಗಳನ್ನು ರಚಿಸಿ." :
                  language === 'hi' ? "ग्राहकों को तेज़ी से सेवा दें। बारकोड स्कैनिंग और त्वरित खोज के साथ सेकंडों में बिल बनाएं।" :
                  "Serve customers quickly. Create bills in seconds with barcode scanning and quick search.",
      image: "/assets/home-section1.png"
    },
    {
      icon: FaBox,
      title: language === 'ta' ? "சரக்கு மேலாண்மை" :
             language === 'te' ? "ఇన్వెంటరీ నిర్వహణ" :
             language === 'ml' ? "ഇൻവെന്ററി മാനേജ്മെന്റ്" :
             language === 'kn' ? "ಇನ್ವೆಂಟರಿ ನಿರ್ವಹಣೆ" :
             language === 'hi' ? "इन्वेंटरी प्रबंधन" :
             "Inventory Management",
      description: language === 'ta' ? "நிகழ்நேர சரக்கு கண்காணிப்பு. குறைந்த பங்கு எச்சரிக்கைகள் மற்றும் தானியங்கி மறுநிரப்புதல்." :
                  language === 'te' ? "రియల్-టైమ్ ఇన్వెంటరీ ట్రాకింగ్. తక్కువ స్టాక్ అలర్ట్‌లు మరియు ఆటోమేటిక్ రీస్టాకింగ్." :
                  language === 'ml' ? "റിയൽ-ടൈം ഇൻവെന്ററി ട്രാക്കിംഗ്. കുറഞ്ഞ സ്റ്റോക്ക് അലേർട്ടുകളും ഓട്ടോമാറ്റിക് റീസ്റ്റോക്കിംഗും." :
                  language === 'kn' ? "ರಿಯಲ್-ಟೈಮ್ ಇನ್ವೆಂಟರಿ ಟ್ರ್ಯಾಕಿಂಗ್. ಕಡಿಮೆ ಸ್ಟಾಕ್ ಎಚ್ಚರಿಕೆಗಳು ಮತ್ತು ಸ್ವಯಂಚಾಲಿತ ಮರುಸ್ಟಾಕಿಂಗ್." :
                  language === 'hi' ? "रीयल-टाइम इन्वेंटरी ट्रैकिंग। कम स्टॉक अलर्ट और स्वचालित रीस्टॉकिंग।" :
                  "Real-time inventory tracking. Low stock alerts and automatic restocking.",
      image: "/assets/home-section2.jpg"
    },
    {
      icon: FaChartLine,
      title: language === 'ta' ? "விற்பனை அறிக்கைகள்" :
             language === 'te' ? "విక్రయ నివేదికలు" :
             language === 'ml' ? "വിൽപ്പന റിപ്പോർട്ടുകൾ" :
             language === 'kn' ? "ಮಾರಾಟ ವರದಿಗಳು" :
             language === 'hi' ? "बिक्री रिपोर्ट" :
             "Sales Reports",
      description: language === 'ta' ? "விரிவான விற்பனை அறிக்கைகள் மற்றும் பகுப்பாய்வு. உங்கள் வணிக செயல்திறனைப் புரிந்து கொள்ளுங்கள்." :
                  language === 'te' ? "వివరణాత్మక విక్రయ నివేదికలు మరియు విశ్లేషణ. మీ వ్యాపార పనితీరును అర్థం చేసుకోండి." :
                  language === 'ml' ? "വിശദമായ വിൽപ്പന റിപ്പോർട്ടുകളും വിശകലനവും. നിങ്ങളുടെ ബിസിനസ്സ് പ്രകടനം മനസ്സിലാക്കുക." :
                  language === 'kn' ? "ವಿವರವಾದ ಮಾರಾಟ ವರದಿಗಳು ಮತ್ತು ವಿಶ್ಲೇಷಣೆ. ನಿಮ್ಮ ವ್ಯವಹಾರದ ಕಾರ್ಯಕ್ಷಮತೆಯನ್ನು ಅರ್ಥಮಾಡಿಕೊಳ್ಳಿ." :
                  language === 'hi' ? "विस्तृत बिक्री रिपोर्ट और विश्लेषण। अपने व्यवसाय के प्रदर्शन को समझें।" :
                  "Detailed sales reports and analytics. Understand your business performance.",
      image: "/assets/home-section1.png"
    },
    {
      icon: FaUsers,
      title: language === 'ta' ? "வாடிக்கையாளர் மேலாண்மை" :
             language === 'te' ? "కస్టమర్ మేనేజ్మెంట్" :
             language === 'ml' ? "ഉപഭോക്തൃ മാനേജ്മെന്റ്" :
             language === 'kn' ? "ಗ್ರಾಹಕ ನಿರ್ವಹಣೆ" :
             language === 'hi' ? "ग्राहक प्रबंधन" :
             "Customer Management",
      description: language === 'ta' ? "வாடிக்கையாளர் விவரங்கள், வாங்கிய வரலாறு மற்றும் விசுவாச திட்டங்களை நிர்வகிக்கவும்." :
                  language === 'te' ? "కస్టమర్ వివరాలు, కొనుగోలు చరిత్ర మరియు విశ్వాస కార్యక్రమాలను నిర్వహించండి." :
                  language === 'ml' ? "ഉപഭോക്തൃ വിശദാംശങ്ങൾ, വാങ്ങൽ ചരിത്രം, വിശ്വസ്തത പ്രോഗ്രാമുകൾ നിര്‍വഹിക്കുക." :
                  language === 'kn' ? "ಗ್ರಾಹಕ ವಿವರಗಳು, ಖರೀದಿ ಇತಿಹಾಸ ಮತ್ತು ನಿಷ್ಠಾ ಕಾರ್ಯಕ್ರಮಗಳನ್ನು ನಿರ್ವಹಿಸಿ." :
                  language === 'hi' ? "ग्राहक विवरण, खरीद इतिहास और लॉयल्टी कार्यक्रम प्रबंधित करें।" :
                  "Manage customer details, purchase history, and loyalty programs.",
      image: "/assets/home-section2.jpg"
    }
  ];

  const benefits = [
    {
      icon: FaBarcode,
      title: language === 'ta' ? "பார்கோடு ஸ்கேனிங்" :
             language === 'te' ? "బార్‌కోడ్ స్కానింగ్" :
             language === 'ml' ? "ബാർകോഡ് സ്കാനിംഗ്" :
             language === 'kn' ? "ಬಾರ್‌ಕೋಡ್ ಸ್ಕ್ಯಾನಿಂಗ್" :
             language === 'hi' ? "बारकोड स्कैनिंग" :
             "Barcode Scanning"
    },
    {
      icon: FaReceipt,
      title: language === 'ta' ? "GST இணக்க பில்லிங்" :
             language === 'te' ? "GST అనుకూల బిల్లింగ్" :
             language === 'ml' ? "GST അനുയോജ്യമായ ബില്ലിംഗ്" :
             language === 'kn' ? "GST ಅನುಸರಣೆಯ ಬಿಲ್ಲಿಂಗ್" :
             language === 'hi' ? "GST अनुपालन बिलिंग" :
             "GST Compliant Billing"
    },
    {
      icon: FaCreditCard,
      title: language === 'ta' ? "பல பணம் செலுத்தும் முறைகள்" :
             language === 'te' ? "బహుళ పేమెంట్ పద్ధతులు" :
             language === 'ml' ? "ഒന്നിലധികം പേയ്‌മെന്റ് രീതികൾ" :
             language === 'kn' ? "ಬಹು ಪಾವತಿ ವಿಧಾನಗಳು" :
             language === 'hi' ? "एकाधिक भुगतान विधियां" :
             "Multiple Payment Methods"
    },
    {
      icon: FaMobileAlt,
      title: language === 'ta' ? "மொபைல் அணுகல்" :
             language === 'te' ? "మొబైల్ యాక్సెస్" :
             language === 'ml' ? "മൊബൈൽ ആക്സസ്" :
             language === 'kn' ? "ಮೊಬೈಲ್ ಪ್ರವೇಶ" :
             language === 'hi' ? "मोबाइल एक्सेस" :
             "Mobile Access"
    },
    {
      icon: FaCloud,
      title: language === 'ta' ? "கிளவுட் சேமிப்பு" :
             language === 'te' ? "క్లౌడ్ నిల్వ" :
             language === 'ml' ? "ക്ലൗഡ് സംഭരണം" :
             language === 'kn' ? "ಕ್ಲೌಡ್ ಸಂಗ್ರಹಣೆ" :
             language === 'hi' ? "क्लाउड स्टोरेज" :
             "Cloud Storage"
    },
    {
      icon: FaShieldAlt,
      title: language === 'ta' ? "பாதுகாப்பு" :
             language === 'te' ? "భద్రత" :
             language === 'ml' ? "സുരക്ഷ" :
             language === 'kn' ? "ಭದ್ರತೆ" :
             language === 'hi' ? "सुरक्षा" :
             "Security"
    }
  ];

  return (
    <div className="pos-page">
      {/* Hero Section */}
      <section className="pos-hero">
        <div className="container">
          <div className="hero-content">
            <h1>
              {language === 'ta' ? "POS அமைப்பு" :
               language === 'te' ? "POS సిస్టమ్" :
               language === 'ml' ? "POS സിസ്റ്റം" :
               language === 'kn' ? "POS ವ್ಯವಸ್ಥೆ" :
               language === 'hi' ? "POS सिस्टम" :
               "POS System"}
            </h1>
            <p>
              {language === 'ta' ? "உங்கள் வணிகத்திற்கான முழுமையான பிஓஎஸ் தீர்வு" :
               language === 'te' ? "మీ వ్యాపారానికి సంపూర్ణ POS పరిష్కారం" :
               language === 'ml' ? "നിങ്ങളുടെ ബിസിനസ്സിനായുള്ള സമഗ്രമായ POS പരിഹാരം" :
               language === 'kn' ? "ನಿಮ್ಮ ವ್ಯವಸ್ಥೆಗಾಗಿ ಸಂಪೂರ್ಣ POS ಪರಿಹಾರ" :
               language === 'hi' ? "आपके व्यवसाय के लिए संपूर्ण POS समाधान" :
               "Complete POS Solution for Your Business"}
            </p>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="pos-features">
        <div className="container">
          <div className="features-showcase">
            <div className="features-list">
              {features.map((feature, index) => (
                <div
                  key={index}
                  className={`feature-item ${activeFeature === index ? 'active' : ''}`}
                  onClick={() => setActiveFeature(index)}
                >
                  <div className="feature-icon">
                    <feature.icon />
                  </div>
                  <div className="feature-content">
                    <h3>{feature.title}</h3>
                    <p>{feature.description}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="feature-visual">
              <div className="image-container">
                <Image
                  width={600}
                  height={400}
                  src={features[activeFeature].image}
                  alt={features[activeFeature].title}
                  className="feature-image"
                  priority
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Grid */}
      <section className="pos-benefits">
        <div className="container">
          <h2>
            {language === 'ta' ? "முக்கிய அம்சங்கள்" :
             language === 'te' ? "ప్రధాన లక్షణాలు" :
             language === 'ml' ? "പ്രധാന സവിശേഷതകൾ" :
             language === 'kn' ? "ಮುಖ್ಯ ವೈಶಿಷ್ಟ್ಯಗಳು" :
             language === 'hi' ? "मुख्य विशेषताएं" :
             "Key Features"}
          </h2>
          <div className="benefits-grid">
            {benefits.map((benefit, index) => (
              <div key={index} className="benefit-card">
                <div className="benefit-icon">
                  <benefit.icon />
                </div>
                <h3>{benefit.title}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}