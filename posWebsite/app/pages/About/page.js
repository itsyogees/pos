"use client";
import { useState, useEffect, useRef } from 'react';
import { FaDownload, FaWindows, FaApple, FaLinux, FaCheck, FaShoppingCart, FaBarcode, FaCalculator, FaPrint, FaWhatsapp,FaEdit, FaTrash, FaPlus, FaMinus, FaHistory,FaSearch ,FaFilter, FaBox, FaWifi, FaChartLine, FaFileInvoice, FaUsers ,FaShieldAlt , FaBell ,  } from "react-icons/fa";
import Image from "next/image";
import { useLanguage } from "../../contexts/LanguageContext";
import { useToast } from "../../contexts/ToastContext";
import "./About.scss";

export default function About() {
  const { t, language } = useLanguage();
  const { showToast } = useToast();
  const [downloadCounts, setDownloadCounts] = useState({
    windows: 1245,
    mac: 867,
    linux: 543,
    total: 2655
  });
  const [visibleSections, setVisibleSections] = useState(new Set());

  // Load stats from localStorage on component mount
  useEffect(() => {
    const savedCounts = localStorage.getItem('downloadCounts');
    if (savedCounts) setDownloadCounts(JSON.parse(savedCounts));
  }, []);

  // Save download counts to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem('downloadCounts', JSON.stringify(downloadCounts));
  }, [downloadCounts]);

  const handleOSDownload = (os) => {
    const imageFiles = {
      windows: 'windows.jpg',
      mac: 'mac.jpg', 
      linux: 'linux.jpg'
    };

    const filename = imageFiles[os];
    
    if (!filename) {
      showToast(t('downloadFailed'), "error");
      return;
    }

    // Update download counts
    setDownloadCounts(prev => ({
      ...prev,
      [os]: prev[os] + 1,
      total: prev.total + 1
    }));

    // Create download link
    const link = document.createElement('a');
    link.href = `/${filename}`;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    
    showToast(
      t('downloadStarted', { os: os.toUpperCase() }),
      "success"
    );
  };

  // Section refs for animations
  const salesSectionRef = useRef(null);
  const screenshotsSectionRef = useRef(null);
  const billsSectionRef = useRef(null);
  const reportsSectionRef = useRef(null);
  const downloadSectionRef = useRef(null);
const stockAdjustmentsSectionRef = useRef(null);
  // Intersection Observer for animations
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisibleSections(prev => new Set(prev).add(entry.target.id));
          }
        });
      },
      { threshold: 0.1, rootMargin: '-50px' }
    );

    const sections = [
      salesSectionRef.current,
      screenshotsSectionRef.current,
      billsSectionRef.current,
      reportsSectionRef.current,
      downloadSectionRef.current,
      stockAdjustmentsSectionRef.current
    ].filter(Boolean);

    sections.forEach((section, index) => {
      if (section) {
        section.id = `about-section-${index}`;
        observer.observe(section);
      }
    });

    return () => observer.disconnect();
  }, []);

  return (
    <div className="about-wrapper">
      {/* Hero Section */}
      <section className="about-hero-section">
        <div className="container">
          <div className="about-hero-container">
            <div className="about-hero-content">
              <h1 className="about-hero-title">
                {language === 'ta' ? "முழுமையான POS மேலாண்மை தீர்வு" : 
                 language === 'te' ? "సంపూర్ణ POS మేనేజ్మెంట్ సొల్యూషన్" : 
                 language === 'ml' ? "പൂർണ്ണമായ POS മാനേജ്മെന്റ് പരിഹാരം" : 
                 language === 'kn' ? "ಸಂಪೂರ್ಣ POS ನಿರ್ವಹಣೆ ಪರಿಹಾರ" : 
                 language === 'hi' ? "संपूर्ण POS प्रबंधन समाधान" : 
                 "Complete POS Management Solution"}
              </h1>
              <p className="about-hero-subtitle">
                {language === 'ta' ? "உங்கள் சில்லறை வணிகத்தை திறம்பட நிர்வகிக்கும் முழுமையான விண்டோஸ் பயன்பாடு. விற்பனை, சரக்கு, வாடிக்கையாளர் மற்றும் நிதி நிர்வாகத்தை ஒரே இடத்தில் ஒருங்கிணைக்கவும்." :
                 language === 'te' ? "మీ రిటెయిల్ వ్యాపారాన్ని సమర్థవంతంగా నిర్వహించడానికి సంపూర్ణ Windows అప్లికేషన్. విక్రయాలు, ఇన్వెంటరీ, కస్టమర్ మరియు ఆర్థిక నిర్వహణను ఒకే చోట ఏకీకృతం చేయండి." :
                 language === 'ml' ? "നിങ്ങളുടെ ചില്ലറവ്യാപാരം കാര്യക്ഷമമായി നിയന്ത്രിക്കുന്നതിനുള്ള പൂർണ്ണ Windows ആപ്ലിക്കേഷൻ. വിൽപ്പന, ഇൻവെന്ററി, ഉപഭോക്തൃ, ധനകാര്യ മാനേജ്മെന്റ് എന്നിവ ഒരേ സ്ഥലത്ത് ഏകീകരിക്കുക." :
                 language === 'kn' ? "ನಿಮ್ಮ ಚಿಲ್ಲರೆ ವ್ಯಾಪಾರವನ್ನು ಪರಿಣಾಮಕಾರಿಯಾಗಿ ನಿರ್ವಹಿಸಲು ಸಂಪೂರ್ಣ ವಿಂಡೋಸ್ ಅಪ್ಲಿಕೇಶನ್. ಮಾರಾಟ, ಇನ್ವೆಂಟರಿ, ಗ್ರಾಹಕ ಮತ್ತು ಹಣಕಾಸು ನಿರ್ವಹಣೆಯನ್ನು ಒಂದೇ ಸ್ಥಳದಲ್ಲಿ ಏಕೀಕರಿಸಿ." :
                 language === 'hi' ? "अपने खुदरा व्यवसाय को प्रभावी ढंग से प्रबंधित करने के लिए संपूर्ण विंडोज एप्लिकेशन। बिक्री, इन्वेंटरी, ग्राहक और वित्तीय प्रबंधन को एक स्थान पर एकीकृत करें।" :
                 "Complete Windows application to efficiently manage your retail business. Integrate sales, inventory, customer, and financial management in one place."}
              </p>
              
              <div className="hero-features">
                <div className="feature-grid">
                  <div className="feature-item">
                    <div className="feature-icon">📊</div>
                    <div className="feature-text">
                      <h4>
                        {language === 'ta' ? "உணர்திறன் டாஷ்போர்டு" : 
                         language === 'te' ? "ఇంట్యూటివ్ డాష్‌బోర్డ్" : 
                         language === 'ml' ? "ഇൻറ്യൂട്ടീവ് ഡാഷ്‌ബോർഡ്" : 
                         language === 'kn' ? "ಅಂತರ್ಬೋಧೆಯ ಡ್ಯಾಶ್‌ಬೋರ್ಡ್" : 
                         language === 'hi' ? "सहज डैशबोर्ड" : 
                         "Intuitive Dashboard"}
                      </h4>
                      <p>
                        {language === 'ta' ? "உங்கள் வணிக செயல்திறனின் உணர்திறன் மேலோட்டம்" :
                         language === 'te' ? "మీ వ్యాపార పనితీరు యొక్క ఇంట్యూటివ్ ఓవర్వ్యూ" :
                         language === 'ml' ? "നിങ്ങളുടെ ബിസിനസ്സ് പ്രകടനത്തിന്റെ ഇൻറ്യൂട്ടീവ് അവലോകനം" :
                         language === 'kn' ? "ನಿಮ್ಮ ವ್ಯವಹಾರದ ಕಾರ್ಯಕ್ಷಮತೆಯ ಅಂತರ್ಬೋಧೆಯ ಅವಲೋಕನ" :
                         language === 'hi' ? "आपके व्यवसाय प्रदर्शन का सहज अवलोकन" :
                         "Intuitive overview of your business performance"}
                      </p>
                    </div>
                  </div>
                  
                  <div className="feature-item">
                    <div className="feature-icon">📦</div>
                    <div className="feature-text">
                      <h4>
                        {language === 'ta' ? "உண்மை நேர சரக்கு" : 
                         language === 'te' ? "రియల్-టైమ్ ఇన్వెంటరీ" : 
                         language === 'ml' ? "റിയൽ-ടൈം ഇൻവെന്ററി" : 
                         language === 'kn' ? "ರಿಯಲ್-ಟೈಮ್ ಇನ್ವೆಂಟರಿ" : 
                         language === 'hi' ? "रियल-टाइम इन्वेंटरी" : 
                         "Real-time Inventory"}
                      </h4>
                      <p>
                        {language === 'ta' ? "நிகழ்நேர சரக்கு கண்காணிப்பு மற்றும் மேலாண்மை" :
                         language === 'te' ? "రియల్-టైమ్ స్టాక్ ట్రాకింగ్ మరియు మేనేజ్మెంట్" :
                         language === 'ml' ? "റിയൽ-ടൈം സ്റ്റോക്ക് ട്രാക്കിംഗ്, മാനേജ്മെന്റ്" :
                         language === 'kn' ? "ರಿಯಲ್-ಟೈಮ್ ಸ್ಟಾಕ್ ಟ್ರ್ಯಾಕಿಂಗ್ ಮತ್ತು ನಿರ್ವಹಣೆ" :
                         language === 'hi' ? "रीयल-टाइम स्टॉक ट्रैकिंग और प्रबंधन" :
                         "Real-time stock tracking and management"}
                      </p>
                    </div>
                  </div>
                  
                  <div className="feature-item">
                    <div className="feature-icon">💰</div>
                    <div className="feature-text">
                      <h4>
                        {language === 'ta' ? "விரைவான விற்பனை செயலாக்கம்" : 
                         language === 'te' ? "ఫాస్ట్ సేల్స్ ప్రాసెసింగ్" : 
                         language === 'ml' ? "വേഗത്തിലുള്ള വിൽപ്പന പ്രോസస്സിംഗ്" : 
                         language === 'kn' ? "ವೇಗದ ಮಾರಾಟ ಪ್ರಕ್ರಿಯೆ" : 
                         language === 'hi' ? "तेज़ बिक्री प्रसंस्करण" : 
                         "Fast Sales Processing"}
                      </h4>
                      <p>
                        {language === 'ta' ? "பார்கோடு ஸ்கேனிங் மற்றும் விரைவான கட்டணம்" :
                         language === 'te' ? "బార్‌కోడ్ స్కానింగ్ మరియు ఫాస్ట్ చెక్అవుట్" :
                         language === 'ml' ? "ബാർകോഡ് സ്കാനിംഗും വേഗത്തിലുള്ള ചെക്ക്‌ഔട്ടും" :
                         language === 'kn' ? "ಬಾರ್‌ಕೋಡ್ ಸ್ಕ್ಯಾನಿಂಗ್ ಮತ್ತು ತ್ವರಿತ ಚೆಕ್ಔಟ್" :
                         language === 'hi' ? "बारकोड स्कैनिंग और त्वरित चेकआउट" :
                         "Barcode scanning and fast checkout"}
                      </p>
                    </div>
                  </div>
                  
                  <div className="feature-item">
                    <div className="feature-icon">📋</div>
                    <div className="feature-text">
                      <h4>
                        {language === 'ta' ? "சரக்கு சரிசெய்தல்" : 
                         language === 'te' ? "ఇన్వెంటరీ అడజస్ట్మెంట్స్" : 
                         language === 'ml' ? "ഇൻവെന്ററി ക്രമീകരണങ്ങൾ" : 
                         language === 'kn' ? "ಇನ್ವೆಂಟರಿ ಸರಿಹೊಂದಿಕೆಗಳು" : 
                         language === 'hi' ? "इन्वेंटरी समायोजन" : 
                         "Inventory Adjustments"}
                      </h4>
                      <p>
                        {language === 'ta' ? "சரக்குகளை எளிதாக சரிசெய்தல் மற்றும் புதுப்பித்தல்" :
                         language === 'te' ? "ఇన్వెంటరీని సులభంగా సర్దుబాటు చేయడం మరియు నవీకరించడం" :
                         language === 'ml' ? "ഇൻവെന്ററി എളുപ്പത്തിൽ ക്രമീകരിക്കുകയും അപ്‌ഡേറ്റ് ചെയ്യുകയും" :
                         language === 'kn' ? "ಇನ್ವೆಂಟರಿಯನ್ನು ಸುಲಭವಾಗಿ ಹೊಂದಿಸುವುದು ಮತ್ತು ನವೀಕರಿಸುವುದು" :
                         language === 'hi' ? "इन्वेंटरी को आसानी से समायोजित और अपडेट करना" :
                         "Easily adjust and update inventory"}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="about-hero-visual">
              <div className="floating-image-container">
                <div className="gradient-border">
                  <Image
                    width={600}
                    height={400}
                    src="/assets/about-section1.png"
                    alt={language === 'ta' ? "POS அமைப்பு டாஷ்போர்டு" : 
                         language === 'te' ? "POS సిస్టమ్ డాష్‌బోర్డ్" : 
                         language === 'ml' ? "POS സിസ്റ്റം ഡാഷ്‌ബോർഡ్" : 
                         language === 'kn' ? "POS ವ್ಯವಸ್ಥೆಯ ಡ್ಯಾಶ್‌ಬೋರ್ಡ್" : 
                         language === 'hi' ? "POS सिस्टम डैशबोर्ड" : 
                         "POS System Dashboard"}
                    className="about-hero-image"
                    priority
                  />
                </div>
               
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* NEW: Sales Processing Section */}
      <section 
        className={`about-sales-section ${visibleSections.has('about-section-0') ? 'visible' : ''}`} 
        ref={salesSectionRef}
        id="about-section-0"
      >
        <div className="container">
          <div className="section-header">
            <h2>
              {language === 'ta' ? "விரைவான விற்பனை செயலாக்கம்" : 
               language === 'te' ? "వేగవంతమైన విక్రయ ప్రాసెసింగ్" : 
               language === 'ml' ? "വേഗത്തിലുള്ള വിൽപ്പന പ്രോസസ്സിംഗ്" : 
               language === 'kn' ? "ವೇಗದ ಮಾರಾಟ ಪ್ರಕ್ರಿಯೆ" : 
               language === 'hi' ? "तेज़ बिक्री प्रसंस्करण" : 
               "Fast Sales Processing"}
            </h2>
            <p>
              {language === 'ta' ? "பார்கோடு ஸ்கேனிங், விரைவான தேடல் மற்றும் பல பணம் செலுத்தும் விருப்பங்களுடன் விரைவான விற்பனை செயலாக்கம்" : 
               language === 'te' ? "బార్‌కోడ్ స్కానింగ్, త్వరిత శోధన మరియు బహుళ పేమెంట్ ఎంపికలతో వేగవంతమైన విక్రయ ప్రాసెసింగ్" : 
               language === 'ml' ? "ബാർകോഡ് സ്കാനിംഗ്, വേഗത്തിലുള്ള തിരയൽ, ഒന്നിലധികം പേയ്‌മെന്റ് ഓപ്ഷനുകൾ എന്നിവയുള്ള വേഗത്തിലുള്ള വിൽപ്പന പ്രോസസ്സിംഗ്" : 
               language === 'kn' ? "ಬಾರ್‌ಕೋಡ್ ಸ್ಕ್ಯಾನಿಂಗ್, ತ್ವರಿತ ಹುಡುಕಾಟ ಮತ್ತು ಬಹು ಪಾವತಿ ಆಯ್ಕೆಗಳೊಂದಿಗೆ ವೇಗದ ಮಾರಾಟ ಪ್ರಕ್ರಿಯೆ" : 
               language === 'hi' ? "बारकोड स्कैनिंग, त्वरित खोज और कई भुगतान विकल्पों के साथ तेज़ बिक्री प्रसंस्करण" : 
               "Fast sales processing with barcode scanning, quick search, and multiple payment options"}
            </p>
          </div>
          
          <div className="sales-grid">
            <div className="sales-card">
              <div className="sales-image-container">
                <Image
                  width={800}
                  height={600}
                  src="/assets/about-section2.png"
                  alt={language === 'ta' ? "விற்பனை இடைமுகம்" : 
                       language === 'te' ? "విక్రయ ఇంటర్ఫేస్" : 
                       language === 'ml' ? "വിൽപ്പന ഇന്റർഫേസ്" : 
                       language === 'kn' ? "ಮಾರಾಟ ಇಂಟರ್ಫೇಸ್" : 
                       language === 'hi' ? "बिक्री इंटरफ़ेस" : 
                       "Sales Interface"}
                  className="sales-image"
                  priority
                />
              </div>
              <div className="sales-content">
                <h3>
                  {language === 'ta' ? "சுலபமான விற்பனை இடைமுகம்" : 
                   language === 'te' ? "సులభ విక్రయ ఇంటర్ఫేస్" : 
                   language === 'ml' ? "എളുപ്പത്തിലുള്ള വിൽപ്പന ഇന്റർഫേസ്" : 
                   language === 'kn' ? "ಸುಲಭ ಮಾರಾಟ ಇಂಟರ್ಫೇಸ್" : 
                   language === 'hi' ? "आसान बिक्री इंटरफ़ेस" : 
                   "Easy Sales Interface"}
                </h3>
                
                <div className="sales-features-grid">
                  <div className="sales-feature">
                    <div className="feature-icon">
                      <FaBarcode />
                    </div>
                    <div className="feature-details">
                      <h4>{language === 'ta' ? "பார்கோடு ஸ்கேனிங்" : language === 'te' ? "బార్‌కోడ్ స్కానింగ్" : language === 'ml' ? "ബാർകോഡ് സ്കാനിംഗ്" : language === 'kn' ? "ಬಾರ್‌ಕೋಡ್ ಸ್ಕ್ಯಾನಿಂಗ್" : language === 'hi' ? "बारकोड स्कैनिंग" : "Barcode Scanning"}</h4>
                      <p>{language === 'ta' ? "பார்கோடு ஸ்கேனர் மூலம் விரைவான தயாரிப்பு சேர்க்கை" : language === 'te' ? "బార్‌కోడ్ స్కానర్ ద్వారా ఉత్పత్తులను వేగంగా జోడించడం" : language === 'ml' ? "ബാർകോഡ് സ്കാൻനർ ഉപയോഗിച്ച് ഉൽപ്പന്നങ്ങൾ വേഗത്തിൽ ചേർക്കുന്നു" : language === 'kn' ? "ಬಾರ್‌ಕೋಡ್ ಸ್ಕ್ಯಾನರ್ ಮೂಲಕ ಉತ್ಪನ್ನಗಳನ್ನು ತ್ವರಿತವಾಗಿ ಸೇರಿಸುವುದು" : language === 'hi' ? "बारकोड स्कैनर के माध्यम से उत्पादों को तेज़ी से जोड़ना" : "Quick product addition through barcode scanner"}</p>
                    </div>
                  </div>
                  
                  <div className="sales-feature">
                    <div className="feature-icon">
                      <FaCalculator />
                    </div>
                    <div className="feature-details">
                      <h4>{language === 'ta' ? "தானியங்கி கணக்கீடு" : language === 'te' ? "స్వయంచాలక గణన" : language === 'ml' ? "സ്വയംചാലക കണക്കുകൂട്ടൽ" : language === 'kn' ? "ಸ್ವಯಂಚಾಲಿತ ಲೆಕ್ಕಾಚಾರ" : language === 'hi' ? "स्वचालित गणना" : "Automatic Calculation"}</h4>
                      <p>{language === 'ta' ? "தொகை, வரி, தள்ளுபடி மற்றும் மொத்த தொகை தானாகவே கணக்கிடப்படுகிறது" : language === 'te' ? "మొత్తం, పన్ను, రాయితీ మరియు మొత్తం మొత్తం స్వయంచాలకంగా లెక్కించబడతాయి" : language === 'ml' ? "തുക, നികുതി, കിഴിവ്, ആകെ തുക എന്നിവ സ്വയം കണക്കാക്കുന്നു" : language === 'kn' ? "ಮೊತ್ತ, ತೆರಿಗೆ, ರಿಯಾಯಿತಿ ಮತ್ತು ಒಟ್ಟು ಮೊತ್ತವನ್ನು ಸ್ವಯಂಚಾಲಿತವಾಗಿ ಲೆಕ್ಕಹಾಕಲಾಗುತ್ತದೆ" : language === 'hi' ? "राशि, कर, छूट और कुल राशि स्वचालित रूप से गणना की जाती है" : "Amount, tax, discount and total amount automatically calculated"}</p>
                    </div>
                  </div>
                  
                  <div className ="sales-feature">
                    <div className="feature-icon">
                      <FaShoppingCart />
                    </div>
                    <div className="feature-details">
                      <h4>{language === 'ta' ? "கார்ட்டு மேலாண்மை" : language === 'te' ? "కార్ట్ నిర్వహణ" : language === 'ml' ? "കാർട്ട് മാനേജ്മെന്റ്" : language === 'kn' ? "ಕಾರ್ಟ್ ನಿರ್ವಹಣೆ" : language === 'hi' ? "कार्ट प्रबंधन" : "Cart Management"}</h4>
                      <p>{language === 'ta' ? "தொகுப்பு பொருட்களை எளிதாகச் சேர்க்க, நீக்க மற்றும் திருத்தவும்" : language === 'te' ? "కార్ట్ ఉత్పత్తులను సులభంగా జోడించండి, తీసివేయండి మరియు సవరించండి" : language === 'ml' ? "കാർട്ട് ഉൽപ്പന്നങ്ങൾ എളുപ്പത്തിൽ ചേർക്കുക, നീക്കംചെയ്യുക, എഡിറ്റുചെയ്യുക" : language === 'kn' ? "ಕಾರ್ಟ್ ಉತ್ಪನ್ನಗಳನ್ನು ಸುಲಭವಾಗಿ ಸೇರಿಸಿ, ತೆಗೆದುಹಾಕಿ ಮತ್ತು ಸಂಪಾದಿಸಿ" : language === 'hi' ? "कार्ट उत्पादों को आसानी से जोड़ें, निकालें और संपादित करें" : "Easily add, remove and edit cart products"}</p>
                    </div>
                  </div>
                  
                  <div className="sales-feature">
                    <div className="feature-icon">
                      <FaPrint />
                    </div>
                    <div className="feature-details">
                      <h4>{language === 'ta' ? "பில் அச்சிடுதல்" : language === 'te' ? "బిల్లు ప్రింటింగ్" : language === 'ml' ? "ബിൽ പ്രിന്റിംഗ്" : language === 'kn' ? "ಬಿಲ್ ಮುದ್ರಣ" : language === 'hi' ? "बिल प्रिंटिंग" : "Bill Printing"}</h4>
                      <p>{language === 'ta' ? "உடனடியாகப் பில்களை அச்சிட்டு வாடிக்கையாளருக்கு வழங்கவும்" : language === 'te' ? "బిల్లులను తక్షణంగా ముద్రించి కస్టమర్‌కు అందించండి" : language === 'ml' ? "ബില്ലുകൾ തൽക്ഷണം പ്രിന്റ് ചെയ്ത് ഉപഭോക്താവിന് നൽകുക" : language === 'kn' ? "ಬಿಲ್‌ಗಳನ್ನು ತಕ್ಷಣ ಮುದ್ರಿಸಿ ಗ್ರಾಹಕರಿಗೆ ನೀಡಿ" : language === 'hi' ? "बिलों को तुरंत प्रिंट करें और ग्राहक को दें" : "Instantly print bills and provide to customer"}</p>
                    </div>
                  </div>
                </div>
                 
              </div>
            </div>
          </div>
        </div>
      </section>
<section 
  className={`about-stock-adjustments-section ${visibleSections.has('about-section-5') ? 'visible' : ''}`} 
  ref={stockAdjustmentsSectionRef}
  id="about-section-5"
>
  <div className="container">
    <div className="section-header">
      <h2>
        {language === 'ta' ? "சரக்கு சரிசெய்தல்" : 
         language === 'te' ? "ఇన్వెంటరీ సర్దుబాటు" : 
         language === 'ml' ? "ഇൻവെന്ററി ക്രമീകരണം" : 
         language === 'kn' ? "ಇನ್ವೆಂಟರಿ ಸರಿಹೊಂದಿಕೆ" : 
         language === 'hi' ? "इन्वेंटरी समायोजन" : 
         "Stock Adjustments"}
      </h2>
      <p>
        {language === 'ta' ? "உங்கள் சரக்குகளை எளிதாகச் சரிசெய்தல் மற்றும் புதுப்பித்தல்" : 
         language === 'te' ? "మీ ఇన్వెంటరీని సులభంగా సర్దుబాటు చేయడం మరియు నవీకరించడం" : 
         language === 'ml' ? "നിങ്ങളുടെ ഇൻവെന്ററി എളുപ്പത്തിൽ ക്രമീകരിക്കുകയും അപ്‌ഡേറ്റ് ചെയ്യുകയും" : 
         language === 'kn' ? "ನಿಮ್ಮ ಇನ್ವೆಂಟರಿಯನ್ನು ಸುಲಭವಾಗಿ ಹೊಂದಿಸುವುದು ಮತ್ತು ನವೀಕರಿಸುವುದು" : 
         language === 'hi' ? "अपनी इन्वेंटरी को आसानी से समायोजित और अपडेट करना" : 
         "Easily adjust and update your inventory"}
      </p>
    </div>
    
    <div className="stock-adjustments-grid">
      {/* Left side - Content */}
      <div className="stock-adjustments-content">
        <div className="adjustment-demo-card">
        
          <div className="adjustment-features">
            <div className="feature-item">
              <div className="feature-icon">📊</div>
              <div className="feature-text">
                <h4>
                  {language === 'ta' ? "எளிதான சரிசெய்தல்" : 
                   language === 'te' ? "సులభ సర్దుబాటు" : 
                   language === 'ml' ? "എളുപ്പത്തിലുള്ള ക്രമീകരണം" : 
                   language === 'kn' ? "ಸುಲಭ ಹೊಂದಾಣಿಕೆ" : 
                   language === 'hi' ? "आसान समायोजन" : 
                   "Easy Adjustment"}
                </h4>
                <p>
                  {language === 'ta' ? "சரக்கு அளவை உள்ளீடு செய்து தானாகவே கணக்கிடப்படுகிறது" : 
                   language === 'te' ? "స్టాక్ పరిమాణాన్ని నమోదు చేసి స్వయంచాలకంగా లెక్కించబడుతుంది" : 
                   language === 'ml' ? "സ്റ്റോക്ക് അളവ് നൽകി സ്വയം കണക്കാക്കുന്നു" : 
                   language === 'kn' ? "ಸ್ಟಾಕ್ ಪ್ರಮಾಣವನ್ನು ನಮೂದಿಸಿ ಸ್ವಯಂಚಾಲಿತವಾಗಿ ಲೆಕ್ಕಹಾಕುತ್ತದೆ" : 
                   language === 'hi' ? "स्टॉक मात्रा दर्ज करें और स्वचालित रूप से गणना करता है" : 
                   "Enter stock quantity and automatically calculated"}
                </p>
              </div>
            </div>
            
            <div className="feature-item">
              <div className="feature-icon">📱</div>
              <div className="feature-text">
                <h4>
                  {language === 'ta' ? "நிகழ்நேர புதுப்பிப்பு" : 
                   language === 'te' ? "రియల్-టైమ్ అప్‌డేట్" : 
                   language === 'ml' ? "റിയൽ-ടൈം അപ്‌ഡേറ്റ്" : 
                   language === 'kn' ? "ರಿಯಲ್-ಟೈಮ್ ನವೀಕರಣ" : 
                   language === 'hi' ? "रीयल-टाइम अपडेट" : 
                   "Real-time Update"}
                </h4>
                <p>
                  {language === 'ta' ? "சரிசெய்தல் உடனடியாக அனைத்து அமைப்புகளிலும் பிரதிபலிக்கிறது" : 
                   language === 'te' ? "సర్దుబాటు తక్షణం అన్ని వ్యవస్థలలో ప్రతిబింబిస్తుంది" : 
                   language === 'ml' ? "ക്രമീകരണം തൽക്ഷണം എല്ലാ സിസ്റ്റങ്ങളിലും പ്രതിഫലിക്കുന്നു" : 
                   language === 'kn' ? "ಹೊಂದಾಣಿಕೆಯು ತಕ್ಷಣ ಎಲ್ಲಾ ವ್ಯವಸ್ಥೆಗಳಲ್ಲಿ ಪ್ರತಿಬಿಂಬಿಸುತ್ತದೆ" : 
                   language === 'hi' ? "समायोजन तुरंत सभी प्रणालियों में प्रतिबिंबित होता है" : 
                   "Adjustment reflects instantly in all systems"}
                </p>
              </div>
            </div>
            
            <div className="feature-item">
              <div className="feature-icon">🔒</div>
              <div className="feature-text">
                <h4>
                  {language === 'ta' ? "பாதுகாப்பு கணக்குகள்" : 
                   language === 'te' ? "భద్రతా లెక్కింపు" : 
                   language === 'ml' ? "സുരക്ഷാ അക്കൗണ്ടിംഗ്" : 
                   language === 'kn' ? "ಭದ್ರತಾ ಲೆಕ್ಕಪತ್ರ" : 
                   language === 'hi' ? "सुरक्षा लेखांकन" : 
                   "Security Accounting"}
                </h4>
                <p>
                  {language === 'ta' ? "எல்லா சரிசெய்தல்களும் கணக்கு வைக்கப்பட்டு கண்காணிக்கப்படுகின்றன" : 
                   language === 'te' ? "అన్ని సర్దుబాట్లు లెక్కించబడతాయి మరియు ట్రాక్ చేయబడతాయి" : 
                   language === 'ml' ? "എല്ലാ ക്രമീകരണങ്ങളും അക്കൗണ്ട് ചെയ്യപ്പെടുകയും ട്രാക്ക് ചെയ്യപ്പെടുകയും ചെയ്യുന്നു" : 
                   language === 'kn' ? "ಎಲ್ಲಾ ಹೊಂದಾಣಿಕೆಗಳನ್ನು ಲೆಕ್ಕಹಾಕಲಾಗುತ್ತದೆ ಮತ್ತು ಟ್ರ್ಯಾಕ್ ಮಾಡಲಾಗುತ್ತದೆ" : 
                   language === 'hi' ? "सभी समायोजनों को लेखांकित और ट्रैक किया जाता है" : 
                   "All adjustments are accounted for and tracked"}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Right side - Image */}
    
     <div className="stock-adjustments-image">
  <div className="image-container">
    <div className="gradient-border">
      <Image
        width={600}
        height={500}
        src="/assets/about-section-3.png"
        alt={language === 'ta' ? "சரக்கு சரிசெய்தல் டாஷ்போர்டு" : 
             language === 'te' ? "ఇన్వెంటరీ సర్దుబాటు డాష్‌బోర్డ్" : 
             language === 'ml' ? "ഇൻവെന്ററി ക്രമീകരണം ഡാഷ്‌ബോർഡ്" : 
             language === 'kn' ? "ಇನ್ವೆಂಟರಿ ಸರಿಹೊಂದಿಕೆ ಡ್ಯಾಶ್‌ಬೋರ್ಡ್" : 
             language === 'hi' ? "इन्वेंटरी समायोजन डैशबोर्ड" : 
             "Stock Adjustments Dashboard"}
        className="adjustment-image"
        priority
      />
    </div>
    
    
    <div className="floating-element floating-2"></div>
    <div className="floating-element floating-3"></div>
  </div>
  
  
</div>
  
    </div>
  </div>
</section>
<section className="about-business-features-section">
  <div className="container">
    <div className="section-header">
      <h2>
        {language === 'ta' ? "வணிகத்தை எளிதாக்குங்கள்" : 
         language === 'te' ? "వ్యాపారాన్ని సులభతరం చేయండి" : 
         language === 'ml' ? "ബിസിനസ്സ് എളുപ്പമാക്കുക" : 
         language === 'kn' ? "ವ್ಯಾಪಾರವನ್ನು ಸುಲಭಗೊಳಿಸಿ" : 
         language === 'hi' ? "व्यवसाय को आसान बनाएं" : 
         "Simplify Your Business Operations"}
      </h2>
      <p>
        {language === 'ta' ? "எங்கள் POS கணினி மூலம் உங்கள் வணிகத்தை மேம்படுத்துங்கள்" : 
         language === 'te' ? "మా POS సిస్టమ్‌తో మీ వ్యాపారాన్ని మెరుగుపరచండి" : 
         language === 'ml' ? "ഞങ്ങളുടെ POS സിസ്റ്റം ഉപയോഗിച്ച് നിങ്ങളുടെ ബിസിനസ്സ് മെച്ചപ്പെടുത്തുക" : 
         language === 'kn' ? "ನಮ್ಮ POS ವ್ಯವಸ್ಥೆಯೊಂದಿಗೆ ನಿಮ್ಮ ವ್ಯವಹಾರವನ್ನು ಸುಧಾರಿಸಿ" : 
         language === 'hi' ? "हमारे POS सिस्टम के साथ अपने व्यवसाय को बढ़ाएं" : 
         "Elevate your business with our comprehensive POS system"}
      </p>
    </div>
    
    <div className="business-features-grid">
      {/* Left side - Content */}
      <div className="business-features-content">
        <div className="features-highlight-card">
         
          
          <div className="features-list">
            <div className="feature-item">
            
              <div className="feature-text">
                <h4>
                  {language === 'ta' ? "GST இணக்கத்தன்மை" : 
                   language === 'te' ? "GST అనుకూలత" : 
                   language === 'ml' ? "GST അനുയോജ്യത" : 
                   language === 'kn' ? "GST ಅನುಸರಣೆ" : 
                   language === 'hi' ? "GST अनुकूलता" : 
                   "GST Compatibility"}
                </h4>
                <p>
                  {language === 'ta' ? "முழுமையான GST இணக்கத்துடன் எளிதாக வணிகம் செய்யுங்கள்" : 
                   language === 'te' ? "పూర్తి GST అనుకూలతతో సులభంగా వ్యాపారం చేయండి" : 
                   language === 'ml' ? "പൂർണ്ണ GST അനുയോജ്യതയോടെ എളുപ്പത്തിൽ ബിസിനസ്സ് നടത്തുക" : 
                   language === 'kn' ? "ಸಂಪೂರ್ಣ GST ಅನುಸರಣೆಯೊಂದಿಗೆ ಸುಲಭವಾಗಿ ವ್ಯಾಪಾರ ಮಾಡಿ" : 
                   language === 'hi' ? "पूर्ण GST अनुकूलता के साथ आसानी से व्यवसाय करें" : 
                   "Become GST compatible effortlessly"}
                </p>
              </div>
            </div>
            
            <div className="feature-item">
              
              <div className="feature-text">
                <h4>
                  {language === 'ta' ? "ஒருங்கிணைந்த கட்சி மேலாண்மை" : 
                   language === 'te' ? "ఏకీకృత పార్టీ నిర్వహణ" : 
                   language === 'ml' ? "ഏകീകൃത പാർട്ടി മാനേജ്മെന്റ്" : 
                   language === 'kn' ? "ಏಕೀಕೃತ ಪಾರ್ಟಿ ನಿರ್ವಹಣೆ" : 
                   language === 'hi' ? "एकीकृत पार्टी प्रबंधन" : 
                   "Unified Party Management"}
                </h4>
                <p>
                  {language === 'ta' ? "ஒரே இடத்தில் அனைத்து கட்சிகளையும் நிர்வகித்து வணிகத்தை எளிதாக்குங்கள்" : 
                   language === 'te' ? "అన్ని పార్టీలను ఒకే చోట నిర్వహించి వ్యాపారాన్ని సులభతరం చేయండి" : 
                   language === 'ml' ? "എല്ലാ പാർട്ടികളും ഒരേ സ്ഥലത്ത് മാനേജ് ചെയ്ത് ബിസിനസ്സ് എളുപ്പമാക്കുക" : 
                   language === 'kn' ? "ಎಲ್ಲಾ ಪಕ್ಷಗಳನ್ನು ಒಂದೇ ಸ್ಥಳದಲ್ಲಿ ನಿರ್ವಹಿಸಿ ವ್ಯಾಪಾರವನ್ನು ಸುಲಭಗೊಳಿಸಿ" : 
                   language === 'hi' ? "सभी पार्टियों को एक स्थान पर प्रबंधित करके व्यवसाय को आसान बनाएं" : 
                   "Manage all parties in one single place and market business much easily"}
                </p>
              </div>
            </div>
            
            <div className="feature-item">
               
              <div className="feature-text">
                <h4>
                  {language === 'ta' ? "நிகழ்நேர செயல்திறன் பார்வை" : 
                   language === 'te' ? "రియల్-టైమ్ పనితీరు వీక్షణ" : 
                   language === 'ml' ? "റിയൽ-ടൈം പ്രകടന കാഴ്ച" : 
                   language === 'kn' ? "ರಿಯಲ್-ಟೈಮ್ ಕಾರ್ಯಕ್ಷಮತೆ ನೋಟ" : 
                   language === 'hi' ? "रीयल-टाइम प्रदर्शन दृश्य" : 
                   "Real-time Performance View"}
                </h4>
                <p>
                  {language === 'ta' ? "உங்கள் வணிகம் எவ்வாறு செயல்படுகிறது என்பதை உடனடியாகக் காண்க" : 
                   language === 'te' ? "మీ వ్యాపారం ఎలా పని చేస్తుందో తక్షణమే వీక్షించండి" : 
                   language === 'ml' ? "നിങ്ങളുടെ ബിസിനസ്സ് എങ്ങനെ പ്രകടനം നടത്തുന്നുവെന്ന് തൽക്ഷണം കാണുക" : 
                   language === 'kn' ? "ನಿಮ್ಮ ವ್ಯವಹಾರವು ಹೇಗೆ ಕಾರ್ಯನಿರ್ವಹಿಸುತ್ತಿದೆ ಎಂದು ತಕ್ಷಣ ವೀಕ್ಷಿಸಿ" : 
                   language === 'hi' ? "अपने व्यवसाय का प्रदर्शन तुरंत देखें" : 
                   "View how business is performing instantly"}
                </p>
              </div>
            </div>
            
            <div className="feature-item">
              
              <div className="feature-text">
                <h4>
                  {language === 'ta' ? "தனிப்பயனாக்கப்பட்ட இன்வாய்ஸ்கள்" : 
                   language === 'te' ? "వ్యక్తిగతీకరించిన ఇన్వాయిస్‌లు" : 
                   language === 'ml' ? "വ്യക്തിഗതമാക്കിയ ഇൻവോയ്സുകൾ" : 
                   language === 'kn' ? "ವೈಯಕ್ತಿಕಗೊಳಿಸಿದ ಇನ್ವಾಯ್ಸ್‌ಗಳು" : 
                   language === 'hi' ? "व्यक्तिगत चालान" : 
                   "Customized Invoices"}
                </h4>
                <p>
                  {language === 'ta' ? "தனிப்பயனாக்கப்பட்ட இன்வாய்ஸ்களை உருவாக்கி, அச்சிட்டு, பகிரவும்" : 
                   language === 'te' ? "వ్యక్తిగతీకరించిన ఇన్వాయిస్‌లను సృష్టించండి, ముద్రించండి మరియు భాగస్వామ్యం చేయండి" : 
                   language === 'ml' ? "വ്യക്തിഗതമാക്കിയ ഇൻവോയ്സുകൾ സൃഷ്ടിക്കുക, പ്രിന്റ് ചെയ്യുക, പങ്കിടുക" : 
                   language === 'kn' ? "ವೈಯಕ್ತಿಕಗೊಳಿಸಿದ ಇನ್ವಾಯ್ಸ್‌ಗಳನ್ನು ರಚಿಸಿ, ಮುದ್ರಿಸಿ ಮತ್ತು ಹಂಚಿಕೊಳ್ಳಿ" : 
                   language === 'hi' ? "व्यक्तिगत चालान बनाएं, प्रिंट करें और साझा करें" : 
                   "Create, print/share customized invoices"}
                </p>
              </div>
            </div>
            
            <div className="feature-item">
            
              <div className="feature-text">
                <h4>
                  {language === 'ta' ? "தானியங்கி காப்புப்பிரதி" : 
                   language === 'te' ? "స్వయంచాలక బ్యాకప్" : 
                   language === 'ml' ? "സ്വയംചാലക ബാക്കപ്പ്" : 
                   language === 'kn' ? "ಸ್ವಯಂಚಾಲಿತ ಬ್ಯಾಕಪ್" : 
                   language === 'hi' ? "स्वचालित बैकअप" : 
                   "Auto Backup"}
                </h4>
                <p>
                  {language === 'ta' ? "தானியங்கி காப்புப்பிரதியை அமைத்து வணிகக் கணக்கியல் தரவைப் பாதுகாக்கவும்" : 
                   language === 'te' ? "స్వయంచాలక బ్యాకప్‌ను సెటప్ చేసి వ్యాపార లెక్కింపు డేటాను రక్షించండి" : 
                   language === 'ml' ? "സ്വയംചാലക ബാക്കപ്പ് സജ്ജമാക്കി ബിസിനസ്സ് അക്കൗണ്ടിംഗ് ഡാറ്റ സംരക്ഷിക്കുക" : 
                   language === 'kn' ? "ಸ್ವಯಂಚಾಲಿತ ಬ್ಯಾಕಪ್ ಅನ್ನು ಹೊಂದಿಸಿ ಮತ್ತು ವ್ಯಾಪಾರ ಲೆಕ್ಕಪತ್ರದ ಡೇಟಾವನ್ನು ರಕ್ಷಿಸಿ" : 
                   language === 'hi' ? "स्वचालित बैकअप सेट करें और व्यवसाय लेखा डेटा को सुरक्षित रखें" : 
                   "Set up 'Auto Backup' and secure business accounting data"}
                </p>
              </div>
            </div>
            
            <div className="feature-item">
             
              <div className="feature-text">
                <h4>
                  {language === 'ta' ? "காலாவதி பொருட்கள் கண்காணிப்பு" : 
                   language === 'te' ? "గడువు ముగిసిన వస్తువుల ట్రాకింగ్" : 
                   language === 'ml' ? "കാലഹരണപ്പെട്ട ഇനങ്ങളുടെ ട്രാക്കിംഗ്" : 
                   language === 'kn' ? "ಮುಕ್ತಾಯಗೊಂಡ ಐಟಂಗಳ ಟ್ರ್ಯಾಕಿಂಗ್" : 
                   language === 'hi' ? "समाप्त वस्तुओं की ट्रैकिंग" : 
                   "Expired Items Tracking"}
                </h4>
                <p>
                  {language === 'ta' ? "காலாவதியான பொருட்களை கட்ட எண்கள் மூலம் எளிதாகக் கண்காணிக்கவும்" : 
                   language === 'te' ? "బ్యాచ్ నంబర్ల ద్వారా గడువు ముగిసిన వస్తువులను సులభంగా ట్రాక్ చేయండి" : 
                   language === 'ml' ? "ബാച്ച് നമ്പറുകൾ വഴി കാലഹരണപ്പെട്ട ഇനങ്ങൾ എളുപ്പത്തിൽ ട്രാക്കുചെയ്യുക" : 
                   language === 'kn' ? "ಬ್ಯಾಚ್ ಸಂಖ್ಯೆಗಳ ಮೂಲಕ ಮುಕ್ತಾಯಗೊಂಡ ಐಟಂಗಳನ್ನು ಸುಲಭವಾಗಿ ಟ್ರ್ಯಾಕ್ ಮಾಡಿ" : 
                   language === 'hi' ? "बैच संख्याओं के माध्यम से समाप्त वस्तुओं को आसानी से ट्रैक करें" : 
                   "Track expired items easily by batch numbers"}
                </p>
              </div>
            </div>
            
            <div className="feature-item">
              
              <div className="feature-text">
                <h4>
                  {language === 'ta' ? "தானியங்கி கட்டண நினைவூட்டல்கள்" : 
                   language === 'te' ? "స్వయంచాలక చెల్లింపు రిమైండర్‌లు" : 
                   language === 'ml' ? "സ്വയംചാലക പേയ്‌മെന്റ് റിമൈൻഡറുകൾ" : 
                   language === 'kn' ? "ಸ್ವಯಂಚಾಲಿತ ಪಾವತಿ ಜ್ಞಾಪನೆಗಳು" : 
                   language === 'hi' ? "स्वचालित भुगतान अनुस्मारक" : 
                   "Automatic Payment Reminders"}
                </h4>
                <p>
                  {language === 'ta' ? "காலப்போக்கில் கட்டண நினைவூட்டல்களை தானாக அமைக்கவும்" : 
                   language === 'te' ? "కాలానుగుణంగా చెల్లింపు రిమైండర్‌లను స్వయంచాలకంగా సెటప్ చేయండి" : 
                   language === 'ml' ? "സമയത്തിനനുസരിച്ച് പേയ്‌മെന്റ് റിമൈൻഡറുകൾ സ്വയം സജ്ജമാക്കുക" : 
                   language === 'kn' ? "ಸಮಯಕ್ಕೆ ಪಾವತಿ ಜ್ಞಾಪನೆಗಳನ್ನು ಸ್ವಯಂಚಾಲಿತವಾಗಿ ಹೊಂದಿಸಿ" : 
                   language === 'hi' ? "समय पर भुगतान अनुस्मारक स्वचालित रूप से सेट करें" : 
                   "Set automatic payment reminders"}
                </p>
              </div>
            </div>
            
            <div className="feature-item">
             
              <div className="feature-text">
                <h4>
                  {language === 'ta' ? "ஆஃப்லைன் இயக்க முறை" : 
                   language === 'te' ? "ఆఫ్‌లైన్ ఆపరేషన్ మోడ్" : 
                   language === 'ml' ? "ഓഫ്‌ലൈൻ പ്രവർത്തന മോഡ്" : 
                   language === 'kn' ? "ಆಫ್‌ಲೈನ್ ಕಾರ್ಯನಿರ್ವಹಣೆ ಮೋಡ್" : 
                   language === 'hi' ? "ऑफलाइन ऑपरेशन मोड" : 
                   "Offline Operation Mode"}
                </h4>
                <p>
                  {language === 'ta' ? "இணைய இணைப்பு இல்லாமல் வணிகக் கணக்கியல் மென்பொருளை இயக்கவும்" : 
                   language === 'te' ? "ఇంటర్నెట్ కనెక్షన్ లేకుండా వ్యాపార అకౌంటింగ్ సాఫ్ట్‌వేర్‌ను ఆపరేట్ చేయండి" : 
                   language === 'ml' ? "ഇന്റർനെറ്റ് കണക്ഷൻ ഇല്ലാതെ ബിസിനസ്സ് അക്കൗണ്ടിംഗ് സോഫ്റ്റ്വെയർ പ്രവർത്തിപ്പിക്കുക" : 
                   language === 'kn' ? "ಇಂಟರ್ನೆಟ್ ಸಂಪರ್ಕವಿಲ್ಲದೆ ವ್ಯಾಪಾರ ಲೆಕ್ಕಪತ್ರದ ತಂತ್ರಾಂಶವನ್ನು ಕಾರ್ಯನಿರ್ವಹಿಸಿ" : 
                   language === 'hi' ? "इंटरनेट कनेक्शन के बिना व्यवसाय लेखा सॉफ्टवेयर चलाएं" : 
                   "Do business accounting software offline without internet"}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Right side - Image */}
      <div className="business-features-image">
        <div className="image-container">
          <div className="gradient-border">
            <Image
              width={600}
              height={600}
              src="/assets/about-section-5.jpg"
              alt={language === 'ta' ? "வணிக மேலாண்மை அம்சங்கள்" : 
                   language === 'te' ? "వ్యాపార నిర్వహణ లక్షణాలు" : 
                   language === 'ml' ? "ബിസിനസ്സ് മാനേജ്മെന്റ് സവിശേഷതകൾ" : 
                   language === 'kn' ? "ವ್ಯಾಪಾರ ನಿರ್ವಹಣೆ ವೈಶಿಷ್ಟ್ಯಗಳು" : 
                   language === 'hi' ? "व्यवसाय प्रबंधन सुविधाएं" : 
                   "Business Management Features"}
              className="features-image"
              priority
            />
          </div>
          
      
          
       
        </div>
      </div>
    </div>
  </div>
</section>
      {/* Product Screenshots Section */}
      <section 
        className={`about-screenshots-section ${visibleSections.has('about-section-1') ? 'visible' : ''}`} 
        ref={screenshotsSectionRef}
        id="about-section-1"
      >
        <div className="container">
          <div className="section-header">
            <h2>
              {language === 'ta' ? "தயாரிப்பு திரைக்காட்சிகள்" : 
               language === 'te' ? "ఉత్పత్తి స్క్రీన్‌షాట్‌లు" : 
               language === 'ml' ? "ഉൽപ്പന്ന സ്ക്രീൻഷോട്ടുകൾ" : 
               language === 'kn' ? "ಉತ್ಪನ್ನ ಸ್ಕ್ರೀನ್‌ಶಾಟ್‌ಗಳು" : 
               language === 'hi' ? "उत्पाद स्क्रीनशॉट" : 
               "Product Screenshots"}
            </h2>
            <p>
              {language === 'ta' ? "எங்கள் POS அமைப்பின் முக்கிய அம்சங்களின் திரைக்காட்சிகள்" : 
               language === 'te' ? "మా POS సిస్టమ్ యొక్క ముఖ్యమైన లక్షణాల స్క్రీన్‌షాట్‌లు" : 
               language === 'ml' ? "ഞങ്ങളുടെ POS സിസ്റ്റത്തിന്റെ പ്രധാന സവിശേഷതകളുടെ സ്ക്രീൻഷോട്ടുകൾ" : 
               language === 'kn' ? "ನಮ್ಮ POS ವ್ಯವಸ್ಥೆಯ ಪ್ರಮುಖ ವೈಶಿಷ್ಟ್ಯಗಳ ಸ್ಕ್ರೀನ್‌ಶಾಟ್‌ಗಳು" : 
               language === 'hi' ? "हमारे POS सिस्टम की मुख्य विशेषताओं के स्क्रीनशॉट" : 
               "Screenshots of key features of our POS system"}
            </p>
          </div>
          <div className="screenshots-grid">
            <div className="screenshot-card">
              <div className="screenshot-image-container">
                <Image
                  width={600}
                  height={400}
                  src="/assets/home-section1.png"
                  alt={language === 'ta' ? "டாஷ்போர்டு திரைக்காட்சி" : language === 'te' ? "డాష్‌బోర్డ్ స్క్రీన్‌షాట్" : language === 'ml' ? "ഡാഷ്‌ബോർഡ് സ്ക്രീൻഷോട്ട്" : language === 'kn' ? "ಡ್ಯಾಶ್‌ಬೋರ್ಡ್ ಸ್ಕ್ರೀನ್‌ಶಾಟ್" : language === 'hi' ? "डैशबोर्ड स्क्रीनशॉट" : "Dashboard Screenshot"}
                  className="screenshot-image"
                  priority
                />
              </div>
              <div className="screenshot-content">
                <h3>
                  {language === 'ta' ? "டாஷ்போர்டு மேலாண்மை" : 
                   language === 'te' ? "డాష్‌బోర్డ్ నిర్వహణ" : 
                   language === 'ml' ? "ഡാഷ്‌ബോർഡ് മാനേജ്മെന്റ്" : 
                   language === 'kn' ? "ಡ್ಯಾಶ್‌ಬೋರ್ಡ್ ನಿರ್ವಹಣೆ" : 
                   language === 'hi' ? "डैशबोर्ड प्रबंधन" : 
                   "Dashboard Management"}
                </h3>
                <p>
                  {language === 'ta' ? "உங்கள் வணிகத்தின் ஒட்டுமொத்த செயல்திறனை ஒரே இடத்தில் கண்காணிக்கவும். விற்பனை, சரக்கு, வாடிக்கையாளர்கள் மற்றும் பலவற்றின் நிகழ்நேர புள்ளிவிவரங்களைப் பார்க்கவும்." :
                   language === 'te' ? "మీ వ్యాపారం యొక్క మొత్తం పనితీరును ఒకే చోట ట్రాక్ చేయండి. విక్రయాలు, ఇన్వెంటరీ, కస్టమర్‌లు మరియు మరిన్ని వాటి రియల్-టైమ్ గణాంకాలను వీక్షించండి." :
                   language === 'ml' ? "നിങ്ങളുടെ ബിസിനസ്സിന്റെ മൊത്തം പ്രകടനം ഒരേ സ്ഥലത്ത് ട്രാക്ക് ചെയ്യുക. വിൽപ്പന, ഇൻവെന്ററി, ഉപഭോക്താക്കൾ എന്നിവയുടെ റിയൽ-ടൈം സ്ഥിതിവിവരക്കണക്കുകൾ കാണുക." :
                   language === 'kn' ? "ನಿಮ್ಮ ವ್ಯವಹಾರದ ಒಟ್ಟಾರೆ ಕಾರ್ಯಕ್ಷಮತೆಯನ್ನು ಒಂದೇ ಸ್ಥಳದಲ್ಲಿ ಟ್ರ್ಯಾಕ್ ಮಾಡಿ. ಮಾರಾಟ, ಇನ್ವೆಂಟರಿ, ಗ್ರಾಹಕರು ಮತ್ತು ಹೆಚ್ಚಿನವುಗಳ ರಿಯಲ್-ಟೈಮ್ ಅಂಕಿಅಂಶಗಳನ್ನು ವೀಕ್ಷಿಸಿ." :
                   language === 'hi' ? "अपने व्यवसाय के समग्र प्रदर्शन को एक स्थान पर ट्रैक करें। बिक्री, इन्वेंटरी, ग्राहकों और अधिक के रीयल-टाइम आंकड़े देखें।" :
                   "Track your business's overall performance in one place. View real-time statistics of sales, inventory, customers, and more."}
                </p>
              </div>
            </div>
            <div className="screenshot-card">
              <div className="screenshot-image-container">
                <Image
                  width={600}
                  height={400}
                  src="/assets/home-section2.jpg"
                  alt={language === 'ta' ? "சரக்கு மேலாண்மை திரைக்காட்சி" : language === 'te' ? "ఇన్వెంటరీ నిర్వహణ స్క్రీన్‌షాట్" : language === 'ml' ? "ഇൻവെന്ററി മാനേജ്മെന്റ് സ്ക്രീൻഷോട്ട്" : language === 'kn' ? "ಇನ್ವೆಂಟರಿ ನಿರ್ವಹಣೆ ಸ್ಕ್ರೀನ್‌ಶಾಟ್" : language === 'hi' ? "इन्वेंटरी प्रबंधन स्क्रीनशॉट" : "Inventory Management Screenshot"}
                  className="screenshot-image"
                />
              </div>
              <div className="screenshot-content">
                <h3>
                  {language === 'ta' ? "சரக்கு மேலாண்மை" : 
                   language === 'te' ? "ఇన్వెంటరీ నిర్వహణ" : 
                   language === 'ml' ? "ഇൻവെന്ററി മാനేజ్మెంట్" : 
                   language === 'kn' ? "ಇನ್ವೆಂಟರಿ ನಿರ್ವಹಣೆ" : 
                   language === 'hi' ? "इन्वेंटरी प्रबंधन" : 
                   "Inventory Management"}
                </h3>
                <p>
                  {language === 'ta' ? "உங்கள் சரக்குகளை திறம்பட நிர்வகிக்கவும். நிகழ்நேர சரக்கு கண்காணிப்பு, குறைந்த பங்கு எச்சரிக்கைகள் மற்றும் தானியங்கி மறுநிரப்புதல்." :
                   language === 'te' ? "మీ ఇన్వెంటరీని సమర్థవంతంగా నిర్వహించండి. రియల్-టైమ్ స్టాక్ ట్రాకింగ్, తక్కువ స్టాక్ అలర్ట్‌లు మరియు ఆటోమేటిక్ రీస్టాకింగ్." :
                   language === 'ml' ? "നിങ്ങളുടെ ഇൻവെന്ററി ഫലപ്രദമായി നിര്‍വഹിക്കുക. റിയൽ-ടൈം സ്റ്റോക്ക് ട്രാക്കിംഗ്, കുറഞ്ഞ സ്റ്റോക്ക് അലേർട്ടുകൾ, ഓട്ടോമാറ്റിക് റീസ്റ്റോക്കിംഗ്." :
                   language === 'kn' ? "ನಿಮ್ಮ ಇನ್ವೆಂಟರಿಯನ್ನು ಪರಿಣಾಮಕಾರಿಯಾಗಿ ನಿರ್ವಹಿಸಿ. ರಿಯಲ್-ಟೈಮ್ ಸ್ಟಾಕ್ ಟ್ರ್ಯಾಕಿಂಗ್, ಕಡಿಮೆ ಸ್ಟಾಕ್ ಎಚ್ಚರಿಕೆಗಳು ಮತ್ತು ಸ್ವಯಂಚಾಲಿತ ಮರುಸ್ಟಾಕಿಂಗ್." :
                   language === 'hi' ? "अपनी इन्वेंटरी को प्रभावी ढंग से प्रबंधित करें। रीयल-टाइम स्टॉक ट्रैकिंग, कम स्टॉक अलर्ट और स्वचालित रीस्टॉकिंग।" :
                   "Manage your inventory effectively. Real-time stock tracking, low stock alerts, and automatic restocking."}
                </p>
              </div>
            </div>
            <div className="screenshot-card">
              <div className="screenshot-image-container">
                <Image
                  width={600}
                  height={400}
                  src="/assets/1.png"
                  alt={language === 'ta' ? "விற்பனை செயலாக்கம் திரைக்காட்சி" : language === 'te' ? "విక్రయ ప్రాసెసింగ్ స్క్రీన్‌షాట్" : language === 'ml' ? "വിൽപ്പന പ്രോസസ്സിംഗ് സ്ക്രീൻഷോട്ട്" : language === 'kn' ? "ಮಾರಾಟ ಪ್ರಕ್ರಿಯೆ ಸ್ಕ್ರೀನ್‌ಶಾಟ್" : language === 'hi' ? "बिक्री प्रसंस्करण स्क्रीनशॉट" : "Sales Processing Screenshot"}
                  className="screenshot-image"
                />
              </div>
              <div className="screenshot-content">
                <h3>
                  {language === 'ta' ? "விற்பனை செயலாக்கம்" : 
                   language === 'te' ? "విక్రయ ప్రాసెసింగ్" : 
                   language === 'ml' ? "വിൽപ്പന പ്രോസസ്സിംഗ്" : 
                   language === 'kn' ? "ಮಾರಾಟ ಪ್ರಕ್ರಿಯೆ" : 
                   language === 'hi' ? "बिक्री प्रसंस्करण" : 
                   "Sales Processing"}
                </h3>
                <p>
                  {language === 'ta' ? "விரைவான மற்றும் திறமையான விற்பனை செயலாக்கம். பார்கோடு ஸ்கேனிங், விரைவான தேடல் மற்றும் பல பணம் செலுத்தும் விருப்பங்கள்." :
                   language === 'te' ? "వేగవంతమైన మరియు సమర్థవంతమైన విక్రయ ప్రాసెసింగ్. బార్‌కోడ్ స్కానింగ్, త్వరిత శోధన మరియు బహుళ పేమెంట్ ఎంపికలు." :
                   language === 'ml' ? "വേഗത്തിലുള്ളതും കാര്യക്ഷമവുമായ വിൽപ്പന പ്രോസസ്സിംഗ്. ബാർകോഡ് സ്കാനിംഗ്, വേഗത്തിലുള്ള തിരയൽ, ഒന്നിലധികം പേയ്‌മെന്റ് ഓപ്ഷനുകൾ." :
                   language === 'kn' ? "ವೇಗದ ಮತ್ತು ಸಮರ್ಥ ಮಾರಾಟ ಪ್ರಕ್ರಿಯೆ. ಬಾರ್‌ಕೋಡ್ ಸ್ಕ್ಯಾನಿಂಗ್, ತ್ವರಿತ ಹುಡುಕಾಟ ಮತ್ತು ಬಹು ಪಾವತಿ ಆಯ್ಕೆಗಳು." :
                   language === 'hi' ? "तेज़ और कुशल बिक्री प्रसंस्करण। बारकोड स्कैनिंग, त्वरित खोज और कई भुगतान विकल्प।" :
                   "Fast and efficient sales processing. Barcode scanning, quick search, and multiple payment options."}
                </p>
              </div>
            </div>
            <div className="screenshot-card">
              <div className="screenshot-image-container">
                <Image
                  width={600}
                  height={400}
                  src="/assets/2.png"
                  alt={language === 'ta' ? "வாடிக்கையாளர் மேலாண்மை திரைக்காட்சி" : language === 'te' ? "కస్టమర్ నిర్వహణ స్క్రీన్‌షాట్" : language === 'ml' ? "ഉപഭോക്തൃ മാനేജ്മെന്റ് സ്ക്രീൻഷോട്ട്" : language === 'kn' ? "ಗ್ರಾಹಕ ನಿರ್ವಹಣೆ ಸ್ಕ್ರೀನ್‌ಶಾಟ್" : language === 'hi' ? "ग्राहक प्रबंधन स्क्रीनशॉट" : "Customer Management Screenshot"}
                  className="screenshot-image"
                />
              </div>
              <div className="screenshot-content">
                <h3>
                  {language === 'ta' ? "வாடிக்கையாளர் மேலாண்மை" : 
                   language === 'te' ? "కస్టమర్ నిర్వహణ" : 
                   language === 'ml' ? "ഉപഭോക്തൃ മാനేజ്മെంట్" : 
                   language === 'kn' ? "ಗ್ರಾಹಕ ನಿರ್ವಹಣೆ" : 
                   language === 'hi' ? "ग्राहक प्रबंधन" : 
                   "Customer Management"}
                </h3>
                <p>
                  {language === 'ta' ? "வாடிக்கையாளர் விவரங்கள், வாங்கிய வரலாறு மற்றும் விசுவாச திட்டங்களை நிர்வகிக்கவும். தனிப்பயனாக்கப்பட்ட சேவை மற்றும் மேம்பட்ட வாடிக்கையாளர் உறவுகளை உருவாக்கவும்." :
                   language === 'te' ? "కస్టమర్ వివరాలు, కొనుగోలు చరిత్ర మరియు విశ్వాస కార్యక్రమాలను నిర్వహించండి. వ్యక్తిగత సేవ మరియు మెరుగైన కస్టమర్ సంబంధాలను నిర్మించండి." :
                   language === 'ml' ? "ഉപഭോക്തൃ വിശദാംശങ്ങൾ, വാങ്ങൽ ചരിത്രം, വിശ്വസ്തത പ്രോഗ്രാമുകൾ നിര്‍വഹിക്കുക. വ്യക്തിഗത സേവനവും മെച്ചപ്പെട്ട ഉപഭോക്തൃ ബന്ധങ്ങളും നിർമ്മിക്കുക." :
                   language === 'kn' ? "ಗ್ರಾಹಕ ವಿವರಗಳು, ಖರೀದಿ ಇತಿಹಾಸ, ನಿಷ್ಠಾ ಕಾರ್ಯಕ್ರಮಗಳನ್ನು ನಿರ್ವಹಿಸಿ. ವೈಯಕ್ತಿಕ ಸೇವೆ ಮತ್ತು ಸುಧಾರಿತ ಗ್ರಾಹಕ ಸಂಬಂಧಗಳನ್ನು ನಿರ್ಮಿಸಿ." :
                   language === 'hi' ? "ग्राहक विवरण, खरीद इतिहास और लॉयल्टी कार्यक्रम प्रबंधित करें। व्यक्तिगत सेवा और बेहतर ग्राहक संबंध बनाएं।" :
                   "Manage customer details, purchase history, and loyalty programs. Build personalized service and enhanced customer relationships."}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>


      {/* Bill Images Section */}
      <section 
        className={`about-bills-section ${visibleSections.has('about-section-2') ? 'visible' : ''}`} 
        ref={billsSectionRef}
        id="about-section-2"
      >
        <div className="container">
          <div className="section-header">
            <h2>
              {language === 'ta' ? "பில் மற்றும் இன்வாய்ஸ்" : 
               language === 'te' ? "బిల్లులు మరియు ఇన్వాయిస్" : 
               language === 'ml' ? "ബില്ലുകളും ഇൻവോയ്സുകളും" : 
               language === 'kn' ? "ಬಿಲ್ಲುಗಳು ಮತ್ತು ಇನ್ವಾಯ್ಸ್‌ಗಳು" : 
               language === 'hi' ? "बिल और चालान" : 
               "Bills & Invoices"}
            </h2>
            <p>
              {language === 'ta' ? "தொழில்முறை மற்றும் GST இணக்க பில்கள் மற்றும் இன்வாய்ஸ்களை உருவாக்கவும்" : 
               language === 'te' ? "ప్రొఫెషనల్ మరియు GST అనుకూల బిల్లులు మరియు ఇన్వాయిస్‌లను సృష్టించండి" : 
               language === 'ml' ? "പ്രൊഫഷണലും GST അനുയോജ്യവുമായ ബില്ലുകളും ഇൻവോയ്സുകളും സൃഷ്ടിക്കുക" : 
               language === 'kn' ? "ವೃತ್ತಿಪರ ಮತ್ತು GST ಅನುಸರಣೆಯ ಬಿಲ್ಲುಗಳು ಮತ್ತು ಇನ್ವಾಯ್ಸ್‌ಗಳನ್ನು ರಚಿಸಿ" : 
               language === 'hi' ? "पेशेवर और GST अनुपालन बिल और चालान बनाएं" : 
               "Create professional and GST compliant bills and invoices"}
            </p>
          </div>
          <div className="bills-grid">
            <div className="bill-card">
              <div className="bill-image-container">
                <Image
                  width={600}
                  height={800}
                  src="/assets/3.png"
                  alt={language === 'ta' ? "GST இன்வாய்ஸ்" : language === 'te' ? "GST ఇన్వాయిస్" : language === 'ml' ? "GST ഇൻവോയ്സ്" : language === 'kn' ? "GST ಇನ್ವಾಯ್ಸ್" : language === 'hi' ? "GST चालान" : "GST Invoice"}
                  className="bill-image"
                />
              </div>
              <div className="bill-content">
                <h3>
                  {language === 'ta' ? "GST இணக்க இன்வாய்ஸ்" : 
                   language === 'te' ? "GST అనుకూల ఇన్వాయిస్" : 
                   language === 'ml' ? "GST അനുയോജ്യമായ ഇൻവോയ്സ്" : 
                   language === 'kn' ? "GST ಅನುಸರಣೆಯ ಇನ್ವಾಯ್ಸ್" : 
                   language === 'hi' ? "GST अनुपालन चालान" : 
                   "GST Compliant Invoice"}
                </h3>
                <p>
                  {language === 'ta' ? "முழுமையான GST இணக்க இன்வாய்ஸ்களை உருவாக்கவும். HSN/SAC குறியீடுகள், வரி விவரங்கள் மற்றும் சட்டபூர்வமான தேவைகளை உள்ளடக்கியது." :
                   language === 'te' ? "పూర్తి GST అనుకూల ఇన్వాయిస్‌లను సృష్టించండి. HSN/SAC కోడ్‌లు, పన్ను వివరాలు మరియు చట్టపరమైన అవసరాలను కలిగి ఉంటుంది." :
                   language === 'ml' ? "പൂർണ്ണമായ GST അനുയോജ്യമായ ഇൻവോയ്സുകൾ സൃഷ്ടിക്കുക. HSN/SAC കോഡുകൾ, നികുതി വിശദാംശങ്ങൾ, നിയമപരമായ ആവശ്യകതകൾ എന്നിവ ഉൾപ്പെടുന്നു." :
                   language === 'kn' ? "ಪೂರ್ಣ GST ಅನುಸರಣೆಯ ಇನ್ವಾಯ್ಸ್‌ಗಳನ್ನು ರಚಿಸಿ. HSN/SAC ಕೋಡ್‌ಗಳು, ತೆರಿಗೆ ವಿವರಗಳು ಮತ್ತು ಕಾನೂನು ಅಗತ್ಯಗಳನ್ನು ಒಳಗೊಂಡಿದೆ." :
                   language === 'hi' ? "पूर्ण GST अनुपालन चालान बनाएं। HSN/SAC कोड, कर विवरण और कानूनी आवश्यकताएं शामिल हैं।" :
                   "Create fully GST compliant invoices. Includes HSN/SAC codes, tax details, and legal requirements."}
                </p>
                <ul className="bill-features">
                  <li><FaCheck /> {language === 'ta' ? "HSN/SAC குறியீடுகள்" : language === 'te' ? "HSN/SAC కోడ్‌లు" : language === 'ml' ? "HSN/SAC കോഡുകൾ" : language === 'kn' ? "HSN/SAC ಕೋಡ್‌ಗಳು" : language === 'hi' ? "HSN/SAC कोड" : "HSN/SAC Codes"}</li>
                  <li><FaCheck /> {language === 'ta' ? "தானியங்கி வரி கணக்கீடு" : language === 'te' ? "ఆటోమేటిక్ పన్ను గణన" : language === 'ml' ? "ഓട്ടോമാറ്റിക് നികുതി കണക്കുകൂട്ടൽ" : language === 'kn' ? "ಸ್ವಯಂಚಾಲಿತ ತೆರಿಗೆ ಲೆಕ್ಕಾಚಾರ" : language === 'hi' ? "स्वचालित कर गणना" : "Automatic Tax Calculation"}</li>
                  <li><FaCheck /> {language === 'ta' ? "E-way பில் உருவாக்கம்" : language === 'te' ? "E-way బిల్లు జనరేషన్" : language === 'ml' ? "E-way ബിൽ ജനറേഷൻ" : language === 'kn' ? "E-way ಬಿಲ್ ಜನರೇಷನ್" : language === 'hi' ? "ई-वे बिल जनरेशन" : "E-way Bill Generation"}</li>
                  <li><FaCheck /> {language === 'ta' ? "PDF மற்றும் அச்சிடுதல்" : language === 'te' ? "PDF మరియు ప్రింటింగ్" : language === 'ml' ? "PDF, പ്രിന്റിംഗ്" : language === 'kn' ? "PDF ಮತ್ತು ಮುದ್ರಣ" : language === 'hi' ? "PDF और प्रिंटिंग" : "PDF & Printing"}</li>
                </ul>
              </div>
            </div>
            <div className="bill-card">
              <div className="bill-image-container">
                <Image
                  width={600}
                  height={800}
                  src="/assets/4.png"
                  alt={language === 'ta' ? "விற்பனை பில்" : language === 'te' ? "విక్రయ బిల్" : language === 'ml' ? "വിൽപ്പന ബിൽ" : language === 'kn' ? "ಮಾರಾಟ ಬಿಲ್" : language === 'hi' ? "बिक्री बिल" : "Sales Bill"}
                  className="bill-image"
                />
              </div>
              <div className="bill-content">
                <h3>
                  {language === 'ta' ? "விற்பனை பில்" : 
                   language === 'te' ? "విక్రయ బిల్" : 
                   language === 'ml' ? "വിൽപ്പന ബിൽ" : 
                   language === 'kn' ? "ಮಾರಾಟ ಬಿಲ್" : 
                   language === 'hi' ? "बिक्री बिल" : 
                   "Sales Bill"}
                </h3>
                <p>
                  {language === 'ta' ? "விரைவான மற்றும் திறமையான விற்பனை பில்களை உருவாக்கவும். தயாரிப்பு விவரங்கள், விலை, தள்ளுபடிகள் மற்றும் மொத்த தொகை தானாகவே கணக்கிடப்படுகிறது." :
                   language === 'te' ? "వేగవంతమైన మరియు సమర్థవంతమైన విక్రయ బిల్లులను సృష్టించండి. ఉత్పత్తి వివరాలు, ధర, రాయితీలు మరియు మొత్తం మొత్తం స్వయంచాలకంగా లెక్కించబడతాయి." :
                   language === 'ml' ? "വേഗത്തിലുള്ളതും കാര്യക്ഷമവുമായ വിൽപ്പന ബില്ലുകൾ സൃഷ്ടിക്കുക. ഉൽപ്പന്ന വിശദാംശങ്ങൾ, വില, കിഴിവുകൾ, ആകെ തുക എന്നിവ സ്വയം കണക്കാക്കുന്നു." :
                   language === 'kn' ? "ವೇಗದ ಮತ್ತು ಸಮರ್ಥ ಮಾರಾಟ ಬಿಲ್ಲುಗಳನ್ನು ರಚಿಸಿ. ಉತ್ಪನ್ನ ವಿವರಗಳು, ಬೆಲೆ, ರಿಯಾಯಿತಿಗಳು ಮತ್ತು ಒಟ್ಟು ಮೊತ್ತವನ್ನು ಸ್ವಯಂಚಾಲಿತವಾಗಿ ಲೆಕ್ಕಹಾಕಲಾಗುತ್ತದೆ." :
                   language === 'hi' ? "तेज़ और कुशल बिक्री बिल बनाएं। उत्पाद विवरण, मूल्य, छूट और कुल राशि स्वचालित रूप से गणना की जाती है।" :
                   "Create fast and efficient sales bills. Product details, prices, discounts, and total amount are automatically calculated."}
                </p>
                <ul className="bill-features">
                  <li><FaCheck /> {language === 'ta' ? "விரைவான பில் உருவாக்கம்" : language === 'te' ? "వేగవంతమైన బిల్లు జనరేషన్" : language === 'ml' ? "വേഗത്തിലുള്ള ബിൽ ജനറേഷൻ" : language === 'kn' ? "ವೇಗದ ಬಿಲ್ ಜನರೇಷನ್" : language === 'hi' ? "तेज़ बिल जनरेशन" : "Fast Bill Generation"}</li>
                  <li><FaCheck /> {language === 'ta' ? "தானியங்கி கணக்கீடுகள்" : language === 'te' ? "ఆటోమేటిక్ లెక్కలు" : language === 'ml' ? "ഓട്ടോമാറ്റിക് കണക്കുകൂട്ടലുകൾ" : language === 'kn' ? "ಸ್ವಯಂಚಾಲಿತ ಲೆಕ್ಕಾಚಾರಗಳು" : language === 'hi' ? "स्वचालित गणना" : "Automatic Calculations"}</li>
                  <li><FaCheck /> {language === 'ta' ? "பல பணம் செலுத்தும் விருப்பங்கள்" : language === 'te' ? "బహుళ పేమెంట్ ఎంపికలు" : language === 'ml' ? "ഒന്നിലധികം പേയ്‌മെന്റ് ഓപ്ഷനുകൾ" : language === 'kn' ? "ಬಹು ಪಾವತಿ ಆಯ್ಕೆಗಳು" : language === 'hi' ? "एकाधिक भुगतान विकल्प" : "Multiple Payment Options"}</li>
                  <li><FaCheck /> {language === 'ta' ? "வாடிக்கையாளர் விவரங்கள்" : language === 'te' ? "కస్టమర్ వివరాలు" : language === 'ml' ? "ഉപഭോക്തൃ വിശദാംശങ്ങൾ" : language === 'kn' ? "ಗ್ರಾಹಕ ವಿವರಗಳು" : language === 'hi' ? "ग्राहक विवरण" : "Customer Details"}</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Reports Section */}
      <section 
        className={`about-reports-section ${visibleSections.has('about-section-3') ? 'visible' : ''}`} 
        ref={reportsSectionRef}
        id="about-section-3"
      >
        <div className="container">
          <div className="section-header">
            <h2>
              {language === 'ta' ? "அறிக்கைகள் மற்றும் பகுப்பாய்வு" : 
               language === 'te' ? "నివేదికలు మరియు విశ్లేషణ" : 
               language === 'ml' ? "റിപ്പോർട്ടുകളും വിശ్లేషണവും" : 
               language === 'kn' ? "ವರದಿಗಳು ಮತ್ತು ವಿಶ್ಲೇಷಣೆ" : 
               language === 'hi' ? "रिपोर्ट और विश्लेषण" : 
               "Reports & Analytics"}
            </h2>
            <p>
              {language === 'ta' ? "உங்கள் வணிக செயல்திறனைப் புரிந்து கொள்ள விரிவான அறிக்கைகள் மற்றும் பகுப்பாய்வு" : 
               language === 'te' ? "మీ వ్యాపార పనితీరును అర్థం చేసుకోవడానికి వివరణాత్మక నివేదికలు మరియు విశ్లేషణ" : 
               language === 'ml' ? "നിങ്ങളുടെ ബിസിനസ്സ് പ്രകടനം മനസ്സിലാക്കാൻ വിശദമായ റിപ്പോർട്ടുകളും വിശ്ലേഷണവും" : 
               language === 'kn' ? "ನಿಮ್ಮ ವ್ಯವಹಾರದ ಕಾರ್ಯಕ್ಷಮತೆಯನ್ನು ಅರ್ಥಮಾಡಿಕೊಳ್ಳಲು ವಿವರವಾದ ವರದಿಗಳು ಮತ್ತು ವಿಶ್ಲೇಷಣೆ" : 
               language === 'hi' ? "अपने व्यवसाय के प्रदर्शन को समझने के लिए विस्तृत रिपोर्ट और विश्लेषण" : 
               "Comprehensive reports and analytics to understand your business performance"}
            </p>
          </div>
          <div className="reports-grid">
            <div className="report-card">
              <div className="report-image-container">
                <Image
                  width={800}
                  height={600}
                  src="/assets/5.png"
                  alt={language === 'ta' ? "விற்பனை அறிக்கை" : language === 'te' ? "విక్రయ నివేదిక" : language === 'ml' ? "വിൽപ്പന റിപ్పോർട്ട്" : language === 'kn' ? "ಮಾರಾಟ ವರದಿ" : language === 'hi' ? "बिक्री रिपोर्ट" : "Sales Report"}
                  className="report-image"
                />
              </div>
              <div className="report-content">
                <h3>
                  {language === 'ta' ? "விற்பனை அறிக்கைகள்" : 
                   language === 'te' ? "విక్రయ నివేదికలు" : 
                   language === 'ml' ? "വിൽപ്പന റിപ്പോർട്ടുകൾ" : 
                   language === 'kn' ? "ಮಾರಾಟ ವರದಿಗಳು" : 
                   language === 'hi' ? "बिक्री रिपोर्ट" : 
                   "Sales Reports"}
                </h3>
                <p>
                  {language === 'ta' ? "விரிவான விற்பனை அறிக்கைகள் - தினசரி, வாராந்திர, மாதாந்திர மற்றும் வருடாந்திர பகுப்பாய்வு. தயாரிப்பு-வாரியான, வகை-வாரியான மற்றும் வாடிக்கையாளர்-வாரியான அறிக்கைகள்." :
                   language === 'te' ? "వివరణాత్మక విక్రయ నివేదికలు - రోజువారీ, వారంవారం, నెలవారీ మరియు సంవత్సరంవారీ విశ్లేషణ. ఉత్పత్తి-వారీగా, వర్గం-వారీగా మరియు కస్టమర్-వారీగా నివేదికలు." :
                   language === 'ml' ? "വിശദമായ വിൽപ്പന റിപ്പോർട്ടുകൾ - ദൈനംദിന, ആഴ്ചതോറും, മാസംതോറും, വർഷംതോറും വിശ്ലേഷണം. ഉൽപ്പന്ന-വൈസ്, വിഭാഗ-വൈസ്, ഉപഭോക്തൃ-വൈസ് റിപ്പോർട്ടുകൾ." :
                   language === 'kn' ? "ವಿವರವಾದ ಮಾರಾಟ ವರದಿಗಳು - ದೈನಂದಿನ, ವಾರಕ್ಕೆ, ಮಾಸಿಕ ಮತ್ತು ವಾರ್ಷಿಕ ವಿಶ್ಲೇಷಣೆ. ಉತ್ಪನ್ನ-ವೈಸ್, ವರ್ಗ-ವೈಸ್ ಮತ್ತು ಗ್ರಾಹಕ-ವೈಸ್ ವರದಿಗಳು." :
                   language === 'hi' ? "विस्तृत बिक्री रिपोर्ट - दैनिक, साप्ताहिक, मासिक और वार्षिक विश्लेषण। उत्पाद-वार, श्रेणी-वार और ग्राहक-वार रिपोर्ट।" :
                   "Detailed sales reports - daily, weekly, monthly, and yearly analysis. Product-wise, category-wise, and customer-wise reports."}
                </p>
                <ul className="report-features">
                  <li><FaCheck /> {language === 'ta' ? "தினசரி/வாராந்திர/மாதாந்திர அறிக்கைகள்" : language === 'te' ? "రోజువారీ/వారంవారం/నెలవారీ నివేదికలు" : language === 'ml' ? "ദൈനംദിന/ആഴ്ചതോറും/മാസംതോറും റിപ്പോർട്ടുകൾ" : language === 'kn' ? "ದೈನಂದಿನ/ವಾರಕ್ಕೆ/ಮಾಸಿಕ ವರದಿಗಳು" : language === 'hi' ? "दैनिक/साप्ताहिक/मासिक रिपोर्ट" : "Daily/Weekly/Monthly Reports"}</li>
                  <li><FaCheck /> {language === 'ta' ? "தயாரிப்பு-வாரியான பகுப்பாய்வு" : language === 'te' ? "ఉత్పత్తి-వారీగా విశ్లేషణ" : language === 'ml' ? "ഉൽപ്പന്ന-വൈസ് വിശ്ലേഷണം" : language === 'kn' ? "ಉತ್ಪನ್ನ-ವೈಸ್ ವಿಶ್ಲೇಷಣೆ" : language === 'hi' ? "उत्पाद-वार विश्लेषण" : "Product-wise Analysis"}</li>
                  <li><FaCheck /> {language === 'ta' ? "விற்பனை வரைபடங்கள் மற்றும் விளக்கப்படங்கள்" : language === 'te' ? "విక్రయ గ్రాఫ్‌లు మరియు చార్ట్‌లు" : language === 'ml' ? "വിൽപ്പന ഗ്രാഫുകളും ചാർട്ടുകളും" : language === 'kn' ? "ಮಾರಾಟ ಗ್ರಾಫ್‌ಗಳು ಮತ್ತು ಚಾರ್ಟ್‌ಗಳು" : language === 'hi' ? "बिक्री ग्राफ और चार्ट" : "Sales Graphs & Charts"}</li>
                </ul>
              </div>
            </div>
            <div className="report-card">
              <div className="report-image-container">
                <Image
                  width={800}
                  height={600}
                  src="/assets/6.png"
                  alt={language === 'ta' ? "லாபம் மற்றும் நட்ட அறிக்கை" : language === 'te' ? "లాభం మరియు నష్టం నివేదిక" : language === 'ml' ? "ലാഭനഷ്ട റിപ్పോർട്ട്" : language === 'kn' ? "ಲಾಭ ಮತ್ತು ನಷ್ಟ ವರದಿ" : language === 'hi' ? "लाभ और हानि रिपोर्ट" : "Profit & Loss Report"}
                  className="report-image"
                />
              </div>
              <div className="report-content">
                <h3>
                  {language === 'ta' ? "லாபம் மற்றும் நட்ட அறிக்கை" : 
                   language === 'te' ? "లాభం మరియు నష్టం నివేదిక" : 
                   language === 'ml' ? "ലാഭനഷ്ട റിപ്പോർട്ട്" : 
                   language === 'kn' ? "ಲಾಭ ಮತ್ತು ನಷ್ಟ ವರದಿ" : 
                   language === 'hi' ? "लाभ और हानि रिपोर्ट" : 
                   "Profit & Loss Report"}
                </h3>
                <p>
                  {language === 'ta' ? "உங்கள் வணிகத்தின் நிதி ஆரோக்கியத்தைப் புரிந்து கொள்ள விரிவான P&L அறிக்கைகள். வருவாய், செலவுகள், லாபம் மற்றும் நட்டம் ஆகியவற்றின் விரிவான பகுப்பாய்வு." :
                   language === 'te' ? "మీ వ్యాపారం యొక్క ఆర్థిక ఆరోగ్యాన్ని అర్థం చేసుకోవడానికి వివరణాత్మక P&L నివేదికలు. రెవెన్యూ, ఖర్చులు, లాభం మరియు నష్టం యొక్క వివరణాత్మక విశ్లేషణ." :
                   language === 'ml' ? "നിങ്ങളുടെ ബിസിനസ്സിന്റെ സാമ്പത്തിക ആരോഗ്യം മനസ്സിലാക്കാൻ വിശദമായ P&L റിപ്പോർട്ടുകൾ. വരുമാനം, ചെലവുകൾ, ലാഭം, നഷ്ടം എന്നിവയുടെ വിശദമായ വിശ്ലേഷണം." :
                   language === 'kn' ? "ನಿಮ್ಮ ವ್ಯವಹಾರದ ಆರ್ಥಿಕ ಆರೋಗ್ಯವನ್ನು ಅರ್ಥಮಾಡಿಕೊಳ್ಳಲು ವಿವರವಾದ P&L ವರದಿಗಳು. ಆದಾಯ, ವೆಚ್ಚಗಳು, ಲಾಭ ಮತ್ತು ನಷ್ಟದ ವಿವರವಾದ ವಿಶ್ಲೇಷಣೆ." :
                   language === 'hi' ? "अपने व्यवसाय के वित्तीय स्वास्थ्य को समझने के लिए विस्तृत P&L रिपोर्ट। राजस्व, व्यय, लाभ और हानि का विस्तृत विश्लेषण।" :
                   "Comprehensive P&L reports to understand your business's financial health. Detailed analysis of revenue, expenses, profit, and loss."}
                </p>
                <ul className="report-features">
                  <li><FaCheck /> {language === 'ta' ? "வருவாய் மற்றும் செலவு பகுப்பாய்வு" : language === 'te' ? "రెవెన్యూ మరియు ఖర్చు విశ్లేషణ" : language === 'ml' ? "വരുമാനവും ചെലവും വിശ്ലേഷണം" : language === 'kn' ? "ಆದಾಯ ಮತ್ತು ವೆಚ್ಚ ವಿಶ್ಲೇಷಣೆ" : language === 'hi' ? "राजस्व और व्यय विश्लेषण" : "Revenue & Expense Analysis"}</li>
                  <li><FaCheck /> {language === 'ta' ? "கட்சி-வாரியான P&L" : language === 'te' ? "పార్టీ-వారీగా P&L" : language === 'ml' ? "പാർട്ടി-వൈస് P&L" : language === 'kn' ? "ಪಾರ್ಟಿ-ವೈಸ್ P&L" : language === 'hi' ? "पार्टी-वार P&L" : "Party-wise P&L"}</li>
                  <li><FaCheck /> {language === 'ta' ? "பில்-வாரியான லாபம்" : language === 'te' ? "బిల్-వారీగా లాభం" : language === 'ml' ? "ബിൽ-വൈസ് ലാഭം" : language === 'kn' ? "ಬಿಲ್-ವೈಸ್ ಲಾಭ" : language === 'hi' ? "बिल-वार लाभ" : "Bill-wise Profit"}</li>
                </ul>
              </div>
            </div>
            <div className="report-card">
              <div className="report-image-container">
                <Image
                  width={800}
                  height={600}
                  src="/assets/7.png"
                  alt={language === 'ta' ? "சரக்கு அறிக்கை" : language === 'te' ? "ఇన్వెంటరీ నివేదిక" : language === 'ml' ? "ഇൻവെന്ററി റിപ്പോർട്ട്" : language === 'kn' ? "ಇನ್ವೆಂಟರಿ ವರದಿ" : language === 'hi' ? "इन्वेंटरी रिपोर्ट" : "Inventory Report"}
                  className="report-image"
                />
              </div>
              <div className="report-content">
                <h3>
                  {language === 'ta' ? "சரக்கு அறிக்கைகள்" : 
                   language === 'te' ? "ఇన్వెంటరీ నివేదికలు" : 
                   language === 'ml' ? "ഇൻവെന്ററി റിപ്പോർട്ടുകൾ" : 
                   language === 'kn' ? "ಇನ್ವೆಂಟರಿ ವರದಿಗಳು" : 
                   language === 'hi' ? "इन्वेंटरी रिपोर्ट" : 
                   "Inventory Reports"}
                </h3>
                <p>
                  {language === 'ta' ? "உங்கள் சரக்கு நிலையைக் கண்காணிக்கவும். தற்போதைய சரக்கு, குறைந்த சரக்கு எச்சரிக்கைகள், விற்பனை வரலாறு மற்றும் சரக்கு மதிப்பு அறிக்கைகள்." :
                   language === 'te' ? "మీ ఇన్వెంటరీ స్థితిని ట్రాక్ చేయండి. ప్రస్తుత స్టాక్, తక్కువ స్టాక్ అలర్ట్‌లు, విక్రయ చరిత్ర మరియు స్టాక్ విలువ నివేదికలు." :
                   language === 'ml' ? "നിങ്ങളുടെ ഇൻവെന്ററി സ്ഥിതി ട്രാക്ക് ചെയ്യുക. നിലവിലുള്ള സ്റ്റോക്ക്, കുറഞ്ഞ സ്റ്റോക്ക് അലേർട്ടുകൾ, വിൽപ്പന ചരിത്രം, സ്റ്റോക്ക് മൂല്യം റിപ്പോർട്ടുകൾ." :
                   language === 'kn' ? "ನಿಮ್ಮ ಇನ್ವೆಂಟರಿ ಸ್ಥಿತಿಯನ್ನು ಟ್ರ್ಯಾಕ್ ಮಾಡಿ. ಪ್ರಸ್ತುತ ಸ್ಟಾಕ್, ಕಡಿಮೆ ಸ್ಟಾಕ್ ಎಚ್ಚರಿಕೆಗಳು, ಮಾರಾಟ ಇತಿಹಾಸ, ಸ್ಟಾಕ್ ಮೌಲ್ಯ ವರದಿಗಳು." :
                   language === 'hi' ? "अपनी इन्वेंटरी स्थिति को ट्रैक करें। वर्तमान स्टॉक, कम स्टॉक अलर्ट, बिक्री इतिहास और स्टॉक मूल्य रिपोर्ट।" :
                   "Track your inventory status. Current stock, low stock alerts, sales history, and stock value reports."}
                </p>
                <ul className="report-features">
                  <li><FaCheck /> {language === 'ta' ? "தற்போதைய சரக்கு அறிக்கை" : language === 'te' ? "ప్రస్తుత స్టాక్ నివేదిక" : language === 'ml' ? "നിലവിലുള്ള സ്റ്റോക്ക് റിപ്പോർട്ട്" : language === 'kn' ? "ಪ್ರಸ್ತುತ ಸ್ಟಾಕ್ ವರದಿ" : language === 'hi' ? "वर्तमान स्टॉक रिपोर्ट" : "Current Stock Report"}</li>
                  <li><FaCheck /> {language === 'ta' ? "குறைந்த சரக்கு எச்சரிக்கைகள்" : language === 'te' ? "తక్కువ స్టాక్ అలర్ట్‌లు" : language === 'ml' ? "കുറഞ്ഞ സ്റ്റോക്ക് അലേർട്ടുകൾ" : language === 'kn' ? "ಕಡಿಮೆ ಸ್ಟಾಕ್ ಎಚ್ಚರಿಕೆಗಳು" : language === 'hi' ? "कम स्टॉक अलर्ट" : "Low Stock Alerts"}</li>
                  <li><FaCheck /> {language === 'ta' ? "சரக்கு மதிப்பு பகுப்பாய்வு" : language === 'te' ? "స్టాక్ విలువ విశ్లేషణ" : language === 'ml' ? "സ്റ്റോക്ക് മൂല്യം വിശ്ലേഷണം" : language === 'kn' ? "ಸ್ಟಾಕ್ ಮೌಲ್ಯ ವಿಶ್ಲೇಷಣೆ" : language === 'hi' ? "स्टॉक मूल्य विश्लेषण" : "Stock Value Analysis"}</li>
                </ul>
              </div>
            </div>
            <div className="report-card">
              <div className="report-image-container">
                <Image
                  width={800}
                  height={600}
                  src="/assets/8.png"
                  alt={language === 'ta' ? "இருப்புநிலை அறிக்கை" : language === 'te' ? "బ్యాలెన్స్ షీట్ నివేదిక" : language === 'ml' ? "ബാലൻസ് ഷീറ്റ് റിപ്പോർട്ട്" : language === 'kn' ? "ಬ್ಯಾಲೆನ್ಸ್ ಶೀಟ್ ವರದಿ" : language === 'hi' ? "बैलेंस शीट रिपोर्ट" : "Balance Sheet Report"}
                  className="report-image"
                />
              </div>
              <div className="report-content">
                <h3>
                  {language === 'ta' ? "இருப்புநிலை அறிக்கை" : 
                   language === 'te' ? "బ్యాలెన్స్ షీట్" : 
                   language === 'ml' ? "ബാലൻസ് ഷീറ്റ്" : 
                   language === 'kn' ? "ಬ್ಯಾಲೆನ್ಸ್ ಶೀಟ್" : 
                   language === 'hi' ? "बैलेंस शीट" : 
                   "Balance Sheet"}
                </h3>
                <p>
                  {language === 'ta' ? "உங்கள் வணிகத்தின் நிதி நிலையைப் புரிந்து கொள்ள முழுமையான இருப்புநிலை அறிக்கைகள். சொத்துக்கள், பொறுப்புகள் மற்றும் பங்கு மூலதனத்தின் விரிவான பார்வை." :
                   language === 'te' ? "మీ వ్యాపారం యొక్క ఆర్థిక స్థితిని అర్థం చేసుకోవడానికి సంపూర్ణ బ్యాలెన్స్ షీట్ నివేదికలు. ఆస్తులు, బాధ్యతలు మరియు ఈక్విటీ మూలధనం యొక్క వివరణాత్మక వీక్షణ." :
                   language === 'ml' ? "നിങ്ങളുടെ ബിസിനസ്സിന്റെ സാമ്പത്തിക സ്ഥിതി മനസ്സിലാക്കാൻ സമഗ്രമായ ബാലൻസ് ഷീറ്റ് റിപ്പോർട്ടുകൾ. ആസ്തികൾ, ബാധ്യതകൾ, ഇക്വിറ്റി മൂലധനം എന്നിവയുടെ വിശദമായ കാഴ്ച." :
                   language === 'kn' ? "ನಿಮ್ಮ ವ್ಯವಹಾರದ ಆರ್ಥಿಕ ಸ್ಥಿತಿಯನ್ನು ಅರ್ಥಮಾಡಿಕೊಳ್ಳಲು ಸಂಪೂರ್ಣ ಬ್ಯಾಲೆನ್ಸ್ ಶೀಟ್ ವರದಿಗಳು. ಆಸ್ತಿಗಳು, ಹೊಣೆಗಾರಿಕೆಗಳು ಮತ್ತು ಇಕ್ವಿಟಿ ಬಂಡವಾಳದ ವಿವರವಾದ ನೋಟ." :
                   language === 'hi' ? "अपने व्यवसाय की वित्तीय स्थिति को समझने के लिए संपूर्ण बैलेंस शीट रिपोर्ट। संपत्ति, देनदारियों और इक्विटी पूंजी का विस्तृत दृश्य।" :
                   "Comprehensive balance sheet reports to understand your business's financial position. Detailed view of assets, liabilities, and equity capital."}
                </p>
                <ul className="report-features">
                  <li><FaCheck /> {language === 'ta' ? "சொத்துக்கள் மற்றும் பொறுப்புகள்" : language === 'te' ? "ఆస్తులు మరియు బాధ్యతలు" : language === 'ml' ? "ആസ്തികളും ബാധ്യതകളും" : language === 'kn' ? "ಆಸ್ತಿಗಳು ಮತ್ತು ಹೊಣೆಗಾರಿಕೆಗಳು" : language === 'hi' ? "संपत्ति और देनदारियां" : "Assets & Liabilities"}</li>
                  <li><FaCheck /> {language === 'ta' ? "பங்கு மூலதன பகுப்பாய்வு" : language === 'te' ? "ఈక్విటీ మూలధన విశ్లేషణ" : language === 'ml' ? "ഇക്വിറ്റി മൂലധന വിശ്ലేഷണം" : language === 'kn' ? "ಇಕ್ವಿಟಿ ಬಂಡವಾಳ ವಿಶ್ಲೇಷಣೆ" : language === 'hi' ? "इक्विटी पूंजी विश्लेषण" : "Equity Capital Analysis"}</li>
                  <li><FaCheck /> {language === 'ta' ? "நிதி ஆரோக்கியம் கண்காணிப்பு" : language === 'te' ? "ఆర్థిక ఆరోగ్యం ట్రాకింగ్" : language === 'ml' ? "സാമ്പത്തിക ആരോഗ്യം ട്രാക്കിംഗ്" : language === 'kn' ? "ಆರ್ಥಿಕ ಆರೋಗ್ಯ ಟ್ರ್ಯಾಕಿಂಗ್" : language === 'hi' ? "वित्तीय स्वास्थ्य ट्रैकिंग" : "Financial Health Tracking"}</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Download Section */}
      <section 
        className={`about-download-section ${visibleSections.has('about-section-4') ? 'visible' : ''}`} 
        ref={downloadSectionRef}
        id="about-section-4"
      >
        <div className="container">
          <div className="download-content">
            <h2>
              {language === 'ta' ? "இப்போது தொடங்குங்கள்" : 
               language === 'te' ? "ఇప్పుడే ప్రారంభించండి" : 
               language === 'ml' ? "ഇപ്പോൾ ആരംഭിക്കുക" : 
               language === 'kn' ? "ಈಗಲೇ ಪ್ರಾರಂಭಿಸಿ" : 
               language === 'hi' ? "अभी शुरू करें" : 
               "Get Started Now"}
            </h2>
            <p>
              {language === 'ta' ? "உங்கள் வணிகத்தை மேம்படுத்த எங்கள் POS அமைப்பை இலவசமாக பதிவிறக்கவும்" : 
               language === 'te' ? "మీ వ్యాపారాన్ని మెరుగుపరచడానికి మా POS సిస్టమ్‌ను ఉచితంగా డౌన్‌లోడ్ చేయండి" : 
               language === 'ml' ? "നിങ്ങളുടെ ബിസിനസ്സ് മെച്ചപ്പെടുത്താൻ ഞങ്ങളുടെ POS സിസ്റ്റം സൗജന്യമായി ഡൗൺലോഡ് ചെയ്യുക" : 
               language === 'kn' ? "ನಿಮ್ಮ ವ್ಯವಹಾರವನ್ನು ಸುಧಾರಿಸಲು ನಮ್ಮ POS ವ್ಯವಸ್ಥೆಯನ್ನು ಉಚಿತವಾಗಿ ಡೌನ್‌ಲೋಡ್ ಮಾಡಿ" : 
               language === 'hi' ? "अपने व्यवसाय को बेहतर बनाने के लिए हमारे POS सिस्टम को मुफ्त में डाउनलोड करें" : 
               "Download our POS system for free to enhance your business"}
            </p>
            <div className="download-options">
              <div className="download-buttons-grid">
                <button 
                  className="download-btn windows"
                  onClick={() => handleOSDownload('windows')}
                >
                  <FaWindows className="os-icon" />
                  <div className="os-info">
                    <span className="os-name">Windows</span>
                    <span className="download-count">{downloadCounts.windows} {language === 'ta' ? "பதிவிறக்கங்கள்" : language === 'te' ? "డౌన్‌లోడ్‌లు" : language === 'ml' ? "ഡൗൺലോഡുകൾ" : language === 'kn' ? "ಡೌನ್‌ಲೋಡ್‌ಗಳು" : language === 'hi' ? "डाउनलोड" : "downloads"}</span>
                  </div>
                </button>
                <button 
                  className="download-btn mac"
                  onClick={() => handleOSDownload('mac')}
                >
                  <FaApple className="os-icon" />
                  <div className="os-info">
                    <span className="os-name">macOS</span>
                    <span className="download-count">{downloadCounts.mac} {language === 'ta' ? "பதிவிறக்கங்கள்" : language === 'te' ? "డౌన్‌లోడ్‌లు" : language === 'ml' ? "ഡൗൺലോഡുകൾ" : language === 'kn' ? "ಡೌನ್‌ಲೋಡ್‌ಗಳು" : language === 'hi' ? "डाउनलोड" : "downloads"}</span>
                  </div>
                </button>
                <button 
                  className="download-btn linux"
                  onClick={() => handleOSDownload('linux')}
                >
                  <FaLinux className="os-icon" />
                  <div className="os-info">
                    <span className="os-name">Linux</span>
                    <span className="download-count">{downloadCounts.linux} {language === 'ta' ? "பதிவிறக்கங்கள்" : language === 'te' ? "డౌన్‌లోడ్‌లు" : language === 'ml' ? "ഡൗൺലോഡുകൾ" : language === 'kn' ? "ಡೌನ್‌ಲೋಡ್‌ಗಳು" : language === 'hi' ? "डाउनलोड" : "downloads"}</span>
                  </div>
                </button>
              </div>
            </div>
            <div className="download-features">
              <div className="feature-item">
                <FaCheck className="feature-check" />
                <span>
                  {language === 'ta' ? "30-நாள் இலவச சோதனை" : 
                   language === 'te' ? "30-రోజుల ఉచిత ట్రయల్" : 
                   language === 'ml' ? "30-ദിവസ സൗജന്യ ട്രയൽ" : 
                   language === 'kn' ? "30-ದಿನದ ಉಚಿತ ಟ್ರಯಲ್" : 
                   language === 'hi' ? "30-दिन का मुफ्त परीक्षण" : 
                   "30-day free trial"}
                </span>
              </div>
              <div className="feature-item">
                <FaCheck className="feature-check" />
                <span>
                  {language === 'ta' ? "கிரெடிட் கார்டு தேவையில்லை" : 
                   language === 'te' ? "క్రెడిట్ కార్డ్ అవసరం లేదు" : 
                   language === 'ml' ? "ക്രെഡിറ്റ് കാർഡ് ആവശ്യമില്ല" : 
                   language === 'kn' ? "ಕ್ರೆಡಿಟ್ ಕಾರ್ಡ್ ಅಗತ್ಯವಿಲ್ಲ" : 
                   language === 'hi' ? "क्रेडिट कार्ड की आवश्यकता नहीं" : 
                   "No credit card required"}
                </span>
              </div>
              <div className="feature-item">
                <FaCheck className="feature-check" />
                <span>
                  {language === 'ta' ? "5 நிமிடங்களில் அமைக்கவும்" : 
                   language === 'te' ? "5 నిమిషాల్లో సెటప్" : 
                   language === 'ml' ? "5 മിനിറ്റുകളിൽ സജ്ജമാക്കുക" : 
                   language === 'kn' ? "5 ನಿಮಿಷಗಳಲ್ಲಿ ಸೆಟಪ್" : 
                   language === 'hi' ? "5 मिनट में सेटअप" : 
                   "Setup in 5 minutes"}
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}