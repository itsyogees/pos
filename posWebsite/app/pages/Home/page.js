"use client";
import { useState, useEffect, useRef } from 'react';
import { FaWindows, FaApple, FaDownload, FaRocket, FaCheck, FaArrowDown, FaDatabase, FaChartBar, FaWifi, FaMobile, FaFileInvoice, FaMoneyBillWave, FaShieldAlt, FaBox, FaCreditCard, FaUsers, FaLinux, FaStar, FaUser, FaHeart, FaAward, FaGlobe } from "react-icons/fa";
import Image from "next/image";
import { useLanguage } from "../../contexts/LanguageContext";
import { useToast } from "../../contexts/ToastContext";
import "./Home.scss";

export default function Home() {
  const { t, language } = useLanguage();
  const { showToast } = useToast();
  const [expandedBenefits, setExpandedBenefits] = useState([]);
  const [showFloatingButton, setShowFloatingButton] = useState(false);
  const [isScrolling, setIsScrolling] = useState(false);
  const [activeTab, setActiveTab] = useState("Manufacturing");
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const autoPlayRef = useRef(null);
  const [downloadCounts, setDownloadCounts] = useState({
    windows: 1245,
    mac: 867,
    linux: 543,
    total: 2655
  });
  const [userStats, setUserStats] = useState({
    totalUsers: 3250,
    activeUsers: 2892,
    newUsersToday: 23
  });
  const [ratings, setRatings] = useState({
    average: 4.8,
    totalReviews: 1247,
    stars: {
      5: 894,
      4: 287,
      3: 52,
      2: 8,
      1: 6
    }
  });
  const [visibleSections, setVisibleSections] = useState(new Set());
  const [activeFeature, setActiveFeature] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveFeature((prev) => (prev + 1) % 4);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const goToSlides = (index) => {
    setActiveFeature(index);
  };

  const heroSectionRef = useRef(null);
  const ctaSectionRef = useRef(null);
  const featuresSectionRef = useRef(null);
  const benefitsSectionRef = useRef(null);
  const ratingsSectionRef = useRef(null);
  const userStatsSectionRef = useRef(null);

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
      heroSectionRef.current,
      featuresSectionRef.current,
      benefitsSectionRef.current,
      ratingsSectionRef.current,
      userStatsSectionRef.current,
      ctaSectionRef.current
    ].filter(Boolean);

    sections.forEach((section, index) => {
      if (section) {
        section.id = `section-${index}`;
        observer.observe(section);
      }
    });

    return () => observer.disconnect();
  }, []);

  // Load all stats from localStorage on component mount
  useEffect(() => {
    const savedCounts = localStorage.getItem('downloadCounts');
    const savedUserStats = localStorage.getItem('userStats');
    const savedRatings = localStorage.getItem('ratings');

    if (savedCounts) setDownloadCounts(JSON.parse(savedCounts));
    if (savedUserStats) setUserStats(JSON.parse(savedUserStats));
    if (savedRatings) setRatings(JSON.parse(savedRatings));

    console.log('📊 All stats loaded successfully');
  }, []);

  // Save download counts to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem('downloadCounts', JSON.stringify(downloadCounts));
  }, [downloadCounts]);

  // Simulate user growth
  useEffect(() => {
    const updateUserStats = () => {
      setUserStats(prev => {
        const newUsers = Math.floor(Math.random() * 10) + 5;
        const newStats = {
          totalUsers: prev.totalUsers + newUsers,
          activeUsers: prev.activeUsers + Math.floor(newUsers * 0.7),
          newUsersToday: newUsers
        };
        localStorage.setItem('userStats', JSON.stringify(newStats));
        return newStats;
      });
    };

    const lastUpdate = localStorage.getItem('lastUserUpdate');
    const today = new Date().toDateString();
    
    if (!lastUpdate || lastUpdate !== today) {
      updateUserStats();
      localStorage.setItem('lastUserUpdate', today);
    }
  }, []);

  const simulateNewUser = () => {
    setUserStats(prev => {
      const newStats = {
        totalUsers: prev.totalUsers + 1,
        activeUsers: prev.activeUsers + 1,
        newUsersToday: prev.newUsersToday + 1
      };
      localStorage.setItem('userStats', JSON.stringify(newStats));
      return newStats;
    });
  };

  const submitRating = (stars) => {
    setRatings(prev => {
      const newRatings = {
        average: ((prev.average * prev.totalReviews) + stars) / (prev.totalReviews + 1),
        totalReviews: prev.totalReviews + 1,
        stars: {
          ...prev.stars,
          [stars]: prev.stars[stars] + 1
        }
      };
      
      newRatings.average = Math.round(newRatings.average * 10) / 10;
      localStorage.setItem('ratings', JSON.stringify(newRatings));
      showToast(
        language === 'ta' ? `${stars} நட்சத்திர மதிப்பீட்டிற்கு நன்றி!` :
        language === 'te' ? `${stars} నక్షత్ర రేటింగ్ కోసం ధన్యవాదాలు!` :
        language === 'ml' ? `${stars} നക്ഷത്ര റേറ്റിംഗിന് നന്ദി!` :
        language === 'kn' ? `${stars} ನಕ್ಷತ್ರ ರೇಟಿಂಗ್‌ಗಾಗಿ ಧನ್ಯವಾದಗಳು!` :
        language === 'hi' ? `${stars} स्टार रेटिंग के लिए धन्यवाद!` :
        `Thank you for your ${stars}-star rating!`,
        "success"
      );
      return newRatings;
    });
  };

  const toggleBenefit = (index) => {
    setExpandedBenefits(prev => 
      prev.includes(index) 
        ? prev.filter(i => i !== index)
        : [...prev, index]
    );
  };

  // Scroll detection and button visibility logic
  useEffect(() => {
    let scrollTimeout;

    const handleScroll = () => {
      setIsScrolling(true);
      
      if (scrollTimeout) clearTimeout(scrollTimeout);
      scrollTimeout = setTimeout(() => {
        setIsScrolling(false);
      }, 100);

      if (!heroSectionRef.current || !ctaSectionRef.current) return;

      const heroRect = heroSectionRef.current.getBoundingClientRect();
      const ctaRect = ctaSectionRef.current.getBoundingClientRect();
      const scrollY = window.scrollY;
      const windowHeight = window.innerHeight;

      const isPastHeroSection = scrollY > heroRect.height * 0.5;
      const isInCTASection = ctaRect.top <= windowHeight * 0.8;

      const shouldShowButton = isPastHeroSection && !isInCTASection;
      setShowFloatingButton(shouldShowButton);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (scrollTimeout) clearTimeout(scrollTimeout);
    };
  }, []);

  const scrollToSection = (sectionRef) => {
    sectionRef.current?.scrollIntoView({ 
      behavior: 'smooth',
      block: 'start'
    });
  };

  const handleDownloadClick = () => {
    scrollToSection(ctaSectionRef);
  };

  const handleOSDownload = (os) => {
    const imageFiles = {
      windows: 'windows.jpg',
      mac: 'mac.jpg', 
      linux: 'linux.jpg'
    };

    const filename = imageFiles[os];
    
    if (!filename) {
      showToast(
        language === 'ta' ? "பதிவிறக்கம் தோல்வியடைந்தது: படம் கிடைக்கவில்லை" :
        language === 'te' ? "డౌన్‌లోడ్ విఫలమైంది: చిత్రం కనుగొనబడలేదు" :
        language === 'ml' ? "ഡൗൺലോഡ് പരാജയപ്പെട്ടു: ചിത്രം കണ്ടെത്താനായില്ല" :
        language === 'kn' ? "ಡೌನ್‌ಲೋಡ್ ವಿಫಲವಾಗಿದೆ: ಚಿತ್ರ ಕಂಡುಬಂದಿಲ್ಲ" :
        language === 'hi' ? "डाउनलोड विफल: छवि नहीं मिली" :
        "Download failed: Image not found",
        "error"
      );
      return;
    }

    // Update download counts
    setDownloadCounts(prev => {
      const newCounts = {
        ...prev,
        [os]: prev[os] + 1,
        total: prev.total + 1
      };
      return newCounts;
    });

    // Simulate a new user when downloading
    simulateNewUser();

    // Create download link
    const link = document.createElement('a');
    link.href = `/${filename}`;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    
    showToast(
      language === 'ta' ? `${os.toUpperCase()}க்கான பதிவிறக்கம் தொடங்கப்பட்டது` :
      language === 'te' ? `${os.toUpperCase()} కోసం డౌన్‌లోడ్ ప్రారంభమైంది` :
      language === 'ml' ? `${os.toUpperCase()} നായുള്ള ഡൗൺലോഡ് ആരംഭിച്ചു` :
      language === 'kn' ? `${os.toUpperCase()} ಗಾಗಿ ಡೌನ್‌ಲೋಡ್ ಪ್ರಾರಂಭವಾಯಿತು` :
      language === 'hi' ? `${os.toUpperCase()} के लिए डाउनलोड शुरू हो गया` :
      `Download started for ${os.toUpperCase()}`,
      "success"
    );
  };

  // Format large numbers with K/M suffixes
  const formatCount = (count) => {
    if (count >= 1000000) {
      return (count / 1000000).toFixed(1) + 'M';
    }
    if (count >= 1000) {
      return (count / 1000).toFixed(1) + 'K';
    }
    return count.toString();
  };

  // Render star rating component
  const renderStarRating = (average, size = 'medium') => {
    const starSize = size === 'large' ? 24 : size === 'small' ? 14 : 18;
    const stars = [];
    
    for (let i = 1; i <= 5; i++) {
      stars.push(
        <FaStar
          key={i}
          size={starSize}
          className={i <= Math.floor(average) ? 'star filled' : 'star'}
        />
      );
    }
    
    return (
      <div className={`star-rating ${size}`}>
        <div className="stars-container">
          {stars}
        </div>
        <span className="rating-text">
          {average} ({formatCount(ratings.totalReviews)} reviews)
        </span>
      </div>
    );
  };

  // Benefits with translations
  const benefits = [
    {
      icon: FaRocket,
      title: t('fasterBilling'),
      description: t('fasterBillingDesc'),
      color: "#FF6B6B"
    },
    {
      icon: FaDatabase,
      title: t('inventoryTracking'),
      description: t('inventoryTrackingDesc'),
      color: "#4ECDC4"
    },
    {
      icon: FaChartBar,
      title: t('salesManagement'),
      description: t('salesManagementDesc'),
      color: "#45B7D1"
    },
    {
      icon: FaUsers,
      title: t('customerManagement'),
      description: t('customerManagementDesc'),
      color: "#96CEB4"
    }
  ];

  const features = [
    {
      icon: FaChartBar,
      title: t('salesAnalytics'),
      description: t('salesAnalyticsDesc')
    },
    {
      icon: FaBox,
      title: t('inventoryControl'),
      description: t('inventoryControlDesc')
    },
    {
      icon: FaCreditCard,
      title: t('multiplePayments'),
      description: t('multiplePaymentsDesc')
    },
    {
      icon: FaMobile,
      title: t('mobileReady'),
      description: t('mobileReadyDesc')
    }
  ];

  const industries = [
    "Manufacturing",
    "Service", 
    "E-commerce",
    "Beauty",
    "Retail",
    "Pharmaceuticals",
    "FMCG",
    "Textiles",
    "Automotive"
  ];

  // Fixed industry content with proper POS system names and descriptions
  const industryContent = {
    "Manufacturing": {
      title: "Manufacturing POS Software",
      description: "Streamline your manufacturing operations with comprehensive POS software that handles raw material tracking, production management, and distribution billing with GST compliance.",
      image: "/assets/manu.jpg"
    },
    "Service": {
      title: "Service Industry POS Software", 
      description: "Manage service-based businesses efficiently with POS software that handles appointment scheduling, service billing, technician management, and recurring payments.",
      image: "/assets/service.jpg"
    },
    "E-commerce": {
      title: "Multi-Store Retail POS Software",
      description: "Monitor all your branches using multi-store POS software. Centralize billing, transfer stock, and generate branch-wise sales reports with ease.",
      image: "/assets/E-commerce.jpg"
    },
    "Beauty": {
      title: "Salon POS Software",
      description: "From appointments to inventory, salon POS software helps beauty studios manage services, packages, and stylist performance with GST compliance.",
      image: "/assets/beauty.jpg"
    },
    "Retail": {
      title: "Retail POS Software",
      description: "Perfect for Kirana, electronics, and apparel stores. Supports barcode-based billing, inventory tracking, and GST-compliant invoices for all retail needs.",
      image: "/assets/retail.jpg"
    },
    "Pharmaceuticals": {
      title: "Pharmacy POS Software", 
      description: "Tailored for medical stores to manage prescriptions, expiry tracking, and GST invoicing with HSN codes for complete pharmacy management.",
      image: "/assets/pharmacueticals.jpg"
    },
    "FMCG": {
      title: "FMCG POS Software",
      description: "Comprehensive POS solutions for restaurants, cafeterias, bars, pizza outlets, and bakeries with quick billing, inventory management, and GST compliance.",
      image: "/assets/fmcg.jpg"
    },
    "Textiles": {
      title: "Clothing POS Software",
      description: "Supports size, color, and style variations. Track fast-moving inventory, handle returns, and apply seasonal discounts for clothing stores.",
      image: "/assets/textiles.jpg"
    },
    "Automotive": {
      title: "Car Wash POS Software", 
      description: "Manage car wash services with POS software that lets you bill for packages, track visits, and monitor employee performance from one smart dashboard.",
      image: "/assets/automotive.jpg"
    }
  };

  const slidesPerView = 4;
  const totalSlides = Math.ceil(industries.length / slidesPerView);

  useEffect(() => {
    if (isAutoPlaying) {
      autoPlayRef.current = setInterval(() => {
        setActiveTab((prevTab) => {
          const currentIndex = industries.indexOf(prevTab);
          const nextIndex = (currentIndex + 1) % industries.length;
          const nextSlideIndex = Math.floor(nextIndex / slidesPerView);
          setCurrentSlide(nextSlideIndex);
          return industries[nextIndex];
        });
      }, 4000);

      return () => clearInterval(autoPlayRef.current);
    }
  }, [isAutoPlaying, industries]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % totalSlides);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + totalSlides) % totalSlides);
  };

  const handleTabClick = (industry) => {
    setActiveTab(industry);
    setIsAutoPlaying(false);
    setTimeout(() => setIsAutoPlaying(true), 10000);
  };

  const goToSlide = (slideIndex) => {
    setCurrentSlide(slideIndex);
    const firstTabIndex = slideIndex * slidesPerView;
    setActiveTab(industries[firstTabIndex]);
    setIsAutoPlaying(false);
    setTimeout(() => setIsAutoPlaying(true), 8000);
  };

  const visibleIndustries = industries.slice(
    currentSlide * slidesPerView,
    (currentSlide + 1) * slidesPerView
  );

  const showPrevArrow = currentSlide > 0;
  const showNextArrow = currentSlide < totalSlides - 1;

  // Features showcase data with translations
  const showcaseFeatures = [
    {
      number: 1,
      title: language === 'ta' ? "சரக்கு மேலாண்மை" : 
             language === 'te' ? "ఇన్వెంటరీ నిర్వహణ" : 
             language === 'ml' ? "ഇൻവെന്ററി മാനേജ്മെന്റ്" : 
             language === 'kn' ? "ಇನ್ವೆಂಟರಿ ನಿರ್ವಹಣೆ" : 
             language === 'hi' ? "इन्वेंट्री प्रबंधन" : 
             "Inventory Management",
      description: language === 'ta' ? "உங்கள் சரக்கு நிலைகளைக் கண்காணித்து, வீணாவதைக் குறைத்து, பொருட்கள் எப்போதும் கிடைக்கும் என்பதை உறுதிப்படுத்துங்கள்." : 
                  language === 'te' ? "మీ ఇన్వెంటరీ స్థాయిలపై శ్రద్ధ వహించండి, వ్యర్థాన్ని తగ్గించండి మరియు ఉత్పత్తులు ఎల్లప్పుడూ అందుబాటులో ఉండేలా చూసుకోండి." : 
                  language === 'ml' ? "നിങ്ങളുടെ ഇൻവെന്ററി ലെവലുകൾ നിരീക്ഷിച്ച്, വ്യർത്ഥത കുറയ്ക്കുക, ഉൽപ്പന്നങ്ങൾ എല്ലായ്പ്പോഴും ലഭ്യമാണെന്ന് ഉറപ്പാക്കുക." : 
                  language === 'kn' ? "ನಿಮ್ಮ ಇನ್ವೆಂಟರಿ ಮಟ್ಟಗಳ ಮೇಲೆ ಕಣ್ಣಿಡಿ, ವ್ಯರ್ಥತೆಯನ್ನು ಕಡಿಮೆ ಮಾಡಿ ಮತ್ತು ಉತ್ಪನ್ನಗಳು ಯಾವಾಗಲೂ ಲಭ್ಯವಿರುವಂತೆ ಖಚಿತಪಡಿಸಿಕೊಳ್ಳಿ." : 
                  language === 'hi' ? "अपने इन्वेंट्री स्तरों पर नज़र रखें, बर्बादी कम करें, और सुनिश्चित करें कि उत्पाद हमेशा उपलब्ध रहें." : 
                  "Stay on top of your inventory levels, reducing wastage and ensuring products are always available.",
      image: "/assets/1.png"
    },
    {
      number: 2,
      title: language === 'ta' ? "பல சாதன ஒத்திசைவு" : 
             language === 'te' ? "మల్టీ-డివైస్ సమకాలీకరణ" : 
             language === 'ml' ? "മൾട്ടി-ഡിവൈസ് സമന്വയം" : 
             language === 'kn' ? "ಮಲ್ಟಿ-ಡಿವೈಸ್ ಸಿಂಕ್ರೊನೈಸೇಶನ್" : 
             language === 'hi' ? "मल्टी-डिवाइस सिंक्रनाइज़ेशन" : 
             "Multi-Device Sync",
      description: language === 'ta' ? "அனைத்து தளங்களிலும் நிகழ்நேர ஒத்திசைவுடன் பல சாதனங்களில் உங்கள் POSஐ அணுகவும்." : 
                  language === 'te' ? "అన్ని ప్లాట్ఫారమ్లలో రియల్-టైమ్ సమకాలీకరణతో బహుళ పరికరాల నుండి మీ POSని యాక్సెస్ చేయండి." : 
                  language === 'ml' ? "എല്ലാ പ്ലാറ്റ്ഫോമുകളിലും റിയൽ-ടൈം സമന്വയത്തോടെ ഒന്നിലധികം ഉപകരണങ്ങളിൽ നിന്ന് നിങ്ങളുടെ POS ആക്സസ് ചെയ്യുക." : 
                  language === 'kn' ? "ಎಲ್ಲಾ ವೇದಿಕೆಗಳಲ್ಲಿ ರಿಯಲ್-ಟೈಮ್ ಸಿಂಕ್ರೊನೈಸೇಶನ್‌ನೊಂದಿಗೆ ಬಹು ಸಾಧನಗಳಿಂದ ನಿಮ್ಮ POS ಅನ್ನು ಪ್ರವೇಶಿಸಿ." : 
                  language === 'hi' ? "एकाधिक उपकरणों से अपने पीओएस तक पहुंचें, सभी प्लेटफार्मों पर रीयल-टाइम सिंक्रनाइज़ेशन के साथ." : 
                  "Access your POS from multiple devices with real-time synchronization across all platforms.",
      image: "/assets/2.png"
    },
    {
      number: 3,
      title: language === 'ta' ? "வாடிக்கையாளர் மேலாண்மை" : 
             language === 'te' ? "కస్టమర్ మేనేజ్మెంట్" : 
             language === 'ml' ? "ഉപഭോക്തൃ മാനേജ്മെന്റ്" : 
             language === 'kn' ? "ಗ್ರಾಹಕ ನಿರ್ವಹಣೆ" : 
             language === 'hi' ? "ग्राहक प्रबंधन" : 
             "Customer Management",
      description: language === 'ta' ? "முழுமையான வாடிக்கையாளர் சுயவிவரங்கள் மற்றும் வாங்கிய வரலாறு கண்காணிப்புடன் நீடித்த உறவுகளை உருவாக்குங்கள்." : 
                  language === 'te' ? "పూర్తి కస్టమర్ ప్రొఫైల్స్ మరియు కొనుగోలు చరిత్ర ట్రాకింగ్‌తో స్థిరమైన సంబంధాలను నిర్మించండి." : 
                  language === 'ml' ? "പൂർണ്ണമായ ഉപഭോക്തൃ പ്രൊഫൈലുകളും വാങ്ങൽ ചരിത്ര ട്രാക്കിംഗും ഉപയോഗിച്ച് സ്ഥിരമായ ബന്ധങ്ങൾ നിർമ്മിക്കുക." : 
                  language === 'kn' ? "ಪೂರ್ಣ ಗ್ರಾಹಕ ಪ್ರೊಫೈಲ್‌ಗಳು ಮತ್ತು ಖರೀದಿ ಇತಿಹಾಸ ಟ್ರ್ಯಾಕಿಂಗ್‌ನೊಂದಿಗೆ ಸ್ಥಿರ ಸಂಬಂಧಗಳನ್ನು ನಿರ್ಮಿಸಿ." : 
                  language === 'hi' ? "पूर्ण ग्राहक प्रोफाइल और खरीद इतिहास ट्रैकिंग के साथ स्थायी संबंध बनाएं." : 
                  "Build lasting relationships with complete customer profiles and purchase history tracking.",
      image: "/assets/3.png"
    },
    {
      number: 4,
      title: language === 'ta' ? "வன்பொருள் இணக்கத்தன்மை" : 
             language === 'te' ? "హార్డ్వేర్ అనుకూలత" : 
             language === 'ml' ? "ഹാർഡ്‌വെയർ അനുയോജ്യത" : 
             language === 'kn' ? "ಹಾರ್ಡ್‌ವೇರ್ ಹೊಂದಾಣಿಕೆ" : 
             language === 'hi' ? "हार्डवेयर संगतता" : 
             "Hardware Compatibility",
      description: language === 'ta' ? "பரந்த அளவிலான வன்பொருட்களுடன் மென்மையாக ஒருங்கிணைக்கிறது, உங்கள் வணிகத் தேவைகளுக்கு நெகிழ்வுத்தன்மை மற்றும் தேர்வுகளை வழங்குகிறது." : 
                  language === 'te' ? "విస్తృత శ్రేణి హార్డ్వేర్‌తో సీమ్లెస్‌గా ఇంటిగ్రేట్ అవుతుంది, మీ బిజినెస్ అవసరాలకు ఫ్లెక్సిబిలిటీ మరియు ఎంపికలను అందిస్తుంది." : 
                  language === 'ml' ? "വിശാലമായ ഹാർഡ്‌വെയർ ശ്രേണിയുമായി സീംലെസ് ആയി സംയോജിപ്പിക്കുന്നു, നിങ്ങളുടെ ബിസിനസ്സ് ആവശ്യങ്ങൾക്ക് വഴക്കവും ഓപ്ഷനുകളും നൽകുന്നു." : 
                  language === 'kn' ? "ವಿಶಾಲ ಹಾರ್ಡ್‌ವೇರ್ ಶ್ರೇಣಿಯೊಂದಿಗೆ ನಿರರ್ಗಳವಾಗಿ ಸಂಯೋಜಿಸುತ್ತದೆ, ನಿಮ್ಮ ವ್ಯವಸಾಯ ಅಗತ್ಯಗಳಿಗೆ ನಮ್ಯತೆ ಮತ್ತು ಆಯ್ಕೆಗಳನ್ನು ಒದಗಿಸುತ್ತದೆ." : 
                  language === 'hi' ? "व्यापक हार्डवेयर रेंज के साथ सहजता से एकीकृत होता है, आपकी व्यवसाय आवश्यकताओं के लिए लचीलापन और विकल्प प्रदान करता है." : 
                  "Seamlessly integrates with a wide range of hardware, providing flexibility and choice for your business needs.",
      image: "/assets/4.png"
    }
  ];

  return (
    <div className="home-wrapper">
      {/* Floating Download Button */}
      <div className={`floating-download-btn ${showFloatingButton ? 'visible' : ''} ${isScrolling ? 'scrolling' : ''}`}>
        <button 
          className="floating-btn"
          onClick={handleDownloadClick}
        >
          <FaDownload className="floating-btn-icon" />
          <span>{t('downloadFree')}</span>
        </button>
      </div>

      {/* HERO SECTION */}
      <section 
        className={`hero-section ${visibleSections.has('section-0') ? 'visible' : ''}`} 
        ref={heroSectionRef}
        id="section-0"
      >
        <div className="container">
          <div className="hero-container">
            {/* Left Side - Content */}
            <div className="hero-content">
              <div className="hero-badge">
                <FaRocket className="badge-icon" />
                <span>#1 {t('fasterBilling')}</span>
              </div>
              
              <h1 
                className="hero-title"
                dangerouslySetInnerHTML={{ 
                  __html: t('heroTitle') 
                }}
              />
              
              <p 
                className="hero-subtitle"
                dangerouslySetInnerHTML={{ 
                  __html: t('heroSubtitle', { count: formatCount(userStats.totalUsers) }) 
                }}
              />

              {/* Download Buttons */}
              <div className="download-buttons">
                <button className="download-btn primary" onClick={handleDownloadClick}>
                  <FaDownload className="btn-icon" />
                  <div className="btn-content">
                    <span className="btn-title">{t('downloadFree')}</span>
                    <span className="btn-subtitle">{t('noCreditCard')}</span>
                  </div>
                </button>
                
                <div className="os-buttons-grid">
                  <button 
                    className="os-download-btn windows"
                    onClick={() => handleOSDownload('windows')}
                  >
                    <FaWindows className="os-icon" />
                    <div className="os-content">
                      <span className="os-name">Windows</span>
                    </div>
                  </button>
                  
                  <button 
                    className="os-download-btn mac"
                    onClick={() => handleOSDownload('mac')}
                  >
                    <FaApple className="os-icon" />
                    <div className="os-content">
                      <span className="os-name">macOS</span>
                    </div>
                  </button>
                  
                  <button 
                    className="os-download-btn linux"
                    onClick={() => handleOSDownload('linux')}
                  >
                    <FaLinux className="os-icon" />
                    <div className="os-content">
                      <span className="os-name">Linux</span>
                    </div>
                  </button>
                </div>
              </div>
            </div>

            {/* Right Side - Image */}
            <div className="hero-visual">
              <div className="dashboard-container">
                {/* Main Dashboard Image */}
                <div className="main-dashboard">
                  <Image
                    width={600}
                    height={450}
                    src="/assets/home-section1.png"
                    alt="POS System Dashboard showing billing interface, sales analytics, and inventory management"
                    className="dashboard-image"
                    priority
                  />
                </div>
                
                {/* Floating Elements */}
                <div className="floating-card sales-card">
                  <div className="card-icon">💰</div>
                  <div className="card-content">
                    <span className="card-value">₹12,458</span>
                    <span className="card-label">
                      {t('todaySales')}
                    </span>
                  </div>
                </div>
                
                <div className="floating-card customers-card">
                  <div className="card-icon">👥</div>
                  <div className="card-content">
                    <span className="card-value">+24</span>
                    <span className="card-label">
                      {t('newCustomers')}
                    </span>
                  </div>
                </div>
                
                <div className="floating-card products-card">
                  <div className="card-icon">📦</div>
                  <div className="card-content">
                    <span className="card-value">1,247</span>
                    <span className="card-label">
                      {t('products')}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURES SECTION */}
      <section 
        className={`features-section ${visibleSections.has('section-1') ? 'visible' : ''}`} 
        ref={featuresSectionRef}
        id="section-1"
      >
        <div className="container">
          <div className="section-header">
            <h2 dangerouslySetInnerHTML={{ __html: t('featuresTitle') }} />
            <p>{t('featuresSubtitle')}</p>
          </div>
          <div className="features-grid">
            {features.map((feature, index) => (
              <div 
                key={index} 
                className="feature-card"
              >
                <div className="feature-icon">
                  <feature.icon size={32} />
                </div>
                <h3>{feature.title}</h3>
                <p>{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* BENEFITS SECTION */}
      <section 
        className={`benefits-section ${visibleSections.has('section-2') ? 'visible' : ''}`} 
        ref={benefitsSectionRef}
        id="section-2"
      >
        <div className="container">
          <div className="section-header">
            <h2 dangerouslySetInnerHTML={{ __html: t('benefitsTitle') }} />
            <p>{t('benefitsSubtitle')}</p>
          </div>
          
          <div className="benefits-grid-responsive">
            {benefits.map((benefit, index) => (
              <div 
                key={index} 
                className="benefit-card-responsive"
              >
                <div 
                  className="benefit-icon-responsive"
                  style={{ 
                    backgroundColor: `${benefit.color}15`, 
                    color: benefit.color 
                  }}
                >
                  <benefit.icon size={20} />
                </div>
                <div className="benefit-content-responsive">
                  <h3>{benefit.title}</h3>
                  <p>{benefit.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA SECTION */}
      <section 
        className={`cta-section ${visibleSections.has('section-5') ? 'visible' : ''}`} 
        id="section-5"
      >
        <div className="container">
          <div className="cta-content">
            <h2 dangerouslySetInnerHTML={{ __html: t('ctaTitle') }} />
            <p dangerouslySetInnerHTML={{ __html: t('ctaSubtitle', { count: formatCount(userStats.totalUsers) }) }} />
            
            {/* Combined Stats */}
            <div className="combined-stats">
              <div className="combined-stat">
                <FaUser className="stat-icon" />
                <div>
                  <span className="number">{formatCount(userStats.totalUsers)}+</span>
                  <span className="label">{t('users')}</span>
                </div>
              </div>
              <div className="combined-stat">
                <FaDownload className="stat-icon" />
                <div>
                  <span className="number">{formatCount(downloadCounts.total)}+</span>
                  <span className="label">{t('downloads')}</span>
                </div>
              </div>
              <div className="combined-stat">
                <FaStar className="stat-icon" />
                <div>
                  <span className="number">{ratings.average}</span>
                  <span className="label">{t('rating')}</span>
                </div>
              </div>
            </div>

            <div className="cta-download-options">
              <h3>
                {language === 'ta' ? 'இப்போது பதிவிறக்கவும் - எப்போதும் இலவசம்' : 
                 language === 'te' ? 'ఇప్పుడే డౌన్లోడ్ చేయండి - ఎప్పటికీ ఉచితం' : 
                 language === 'ml' ? 'ഇപ്പോൾ ഡൗൺലോഡ് ചെയ്യുക - എന്നെന്നേക്കുമായി സൗജന്യം' : 
                 language === 'kn' ? 'ಈಗಲೇ ಡೌನ್‌ಲೋಡ್ ಮಾಡಿ - ಶಾಶ್ವತವಾಗಿ ಉಚಿತ' : 
                 language === 'hi' ? 'अभी डाउनलोड करें - हमेशा के लिए मुफ्त' : 
                 'Download Now - Free Forever'}
              </h3>
              <div className="cta-os-buttons">
                <button 
                  className="cta-os-btn windows"
                  onClick={() => handleOSDownload('windows')}
                >
                  <FaWindows className="cta-os-icon" />
                  <div className="cta-os-info">
                    <span className="cta-os-name">Windows</span>
                    <span className="cta-download-count">{downloadCounts.windows} {t('downloads').toLowerCase()}</span>
                  </div>
                </button>
                
                <button 
                  className="cta-os-btn mac"
                  onClick={() => handleOSDownload('mac')}
                >
                  <FaApple className="cta-os-icon" />
                  <div className="cta-os-info">
                    <span className="cta-os-name">macOS</span>
                    <span className="cta-download-count">{downloadCounts.mac} {t('downloads').toLowerCase()}</span>
                  </div>
                </button>
                
                <button 
                  className="cta-os-btn linux"
                  onClick={() => handleOSDownload('linux')}
                >
                  <FaLinux className="cta-os-icon" />
                  <div className="cta-os-info">
                    <span className="cta-os-name">Linux</span>
                    <span className="cta-download-count">{downloadCounts.linux} {t('downloads').toLowerCase()}</span>
                  </div>
                </button>
              </div>
            </div>

            <div className="cta-features">
              <div className="feature-highlight">
                <FaCheck className="feature-check" />
                <span>{t('freeTrial')}</span>
              </div>
              <div className="feature-highlight">
                <FaCheck className="feature-check" />
                <span>{t('noCardRequired')}</span>
              </div>
              <div className="feature-highlight">
                <FaCheck className="feature-check" />
                <span>{t('quickSetup')}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURES SHOWCASE SECTION */}
      <section className="features-showcase-section">
        <div className="container">
          <div className="section-header">
            <h2 dangerouslySetInnerHTML={{ __html: t('showcaseTitle') }} />
            <p>{t('showcaseSubtitle')}</p>
          </div>

          <div className="features-showcase">
            {/* Left Side - Features List */}
            <div className="features-list">
              {showcaseFeatures.map((feature, index) => (
                <div 
                  key={index}
                  className={`feature-item ${activeFeature === index ? 'active' : ''}`}
                  onClick={() => goToSlides(index)}
                >
                  <div className="feature-number">{feature.number}</div>
                  <div className="feature-content">
                    <h3>{feature.title}</h3>
                    <p>{feature.description}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Right Side - Image Slider */}
            <div className="features-visual">
              <div className="image-slider-container">
                <div className="slider-wrapper">
                  {showcaseFeatures.map((feature, index) => (
                    <Image
                      key={index}
                      width={600}
                      height={450}
                      src={feature.image}
                      alt={`${feature.title} - ${feature.description.substring(0, 60)}...`}
                      className={`slider-image ${activeFeature === index ? 'active' : ''}`}
                      priority={index === 0}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* INDUSTRY TABS SECTION */}
      <section className="industry-tabs-section" 
        ref={ctaSectionRef}>
        <div className="container">
          <div className="section-header">
            <h2 dangerouslySetInnerHTML={{ __html: t('industryTitle') }} />
            <p>{t('industrySubtitle')}</p>
          </div>

          {/* Tabs Slider */}
          <div className="tabs-slider-container">
            <button 
              className={`slider-arrow prev-arrow ${!showPrevArrow ? 'hidden' : ''}`}
              onClick={prevSlide}
              aria-label="Previous industries"
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                <path d="M15 18L9 12L15 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>

            <div className="tabs-slider">
              <div className="tabs-track">
                {visibleIndustries.map((industry) => (
                  <button
                    key={industry}
                    className={`industry-tab ${activeTab === industry ? 'active' : ''}`}
                    onClick={() => handleTabClick(industry)}
                  >
                    <span className="tab-text">{industry}</span>
                    {activeTab === industry && <div className="active-indicator"></div>}
                  </button>
                ))}
              </div>
            </div>

            <button 
              className={`slider-arrow next-arrow ${!showNextArrow ? 'hidden' : ''}`}
              onClick={nextSlide}
              aria-label="Next industries"
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                <path d="M9 18L15 12L9 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
          </div>

          {/* Content Display */}
          <div className="industry-content-wrapper">
            <div className="industry-content">
              <div className="content-image">
                <div className="image-container">
                  <Image
                    width={600}
                    height={400}
                    src={industryContent[activeTab]?.image || "/assets/default.jpg"}
                    alt={`${industryContent[activeTab]?.title || 'Industry Solution'} - POS system for ${activeTab} industry`}
                    className="industry-image"
                    priority
                  />
                  <div className="image-overlay"></div>
                </div>
              </div>
              <div className="content-text">
                <div className="content-badge">{t('industrySolution')}</div>
                <h3>{industryContent[activeTab]?.title}</h3>
                <p>{industryContent[activeTab]?.description}</p>
                <div className="content-features">
                  <div className="feature-item">
                    <span className="check-icon">✓</span>
                    <span>
                      {language === 'ta' ? "உங்கள் தொழிற்துறைக்கு தனிப்பயனாக்கப்பட்டது" : 
                       language === 'te' ? "మీ పరిశ్రమకు అనుకూలీకరించబడింది" : 
                       language === 'ml' ? "നിങ്ങളുടെ വ്യവസായത്തിനായി ഇഷ്ടാനുസൃതമാക്കി" : 
                       language === 'kn' ? "ನಿಮ್ಮ ಉದ್ಯಮಕ್ಕೆ ಅನುಕೂಲವಾಗುವಂತೆ ಮಾಡಲಾಗಿದೆ" : 
                       language === 'hi' ? "आपके उद्योग के लिए अनुरूपित" : 
                       "Customized for your industry"}
                    </span>
                  </div>
                  <div className="feature-item">
                    <span className="check-icon">✓</span>
                    <span>
                      {language === 'ta' ? "ஜிஎஸ்டி இணக்க பில்லிங்" : 
                       language === 'te' ? "GST అనుకూల బిల్లింగ్" : 
                       language === 'ml' ? "GST അനുയോജ്യമായ ബില്ലിംഗ്" : 
                       language === 'kn' ? "GST ಅನುಸರಣೆಯ ಬಿಲ್ಲಿಂಗ್" : 
                       language === 'hi' ? "जीएसटी अनुपालन बिलिंग" : 
                       "GST compliant billing"}
                    </span>
                  </div>
                  <div className="feature-item">
                    <span className="check-icon">✓</span>
                    <span>
                      {language === 'ta' ? "சரக்கு மேலாண்மை" : 
                       language === 'te' ? "ఇన్వెంటరీ నిర్వహణ" : 
                       language === 'ml' ? "ഇൻവെന്ററി മാനേജ്മെന്റ്" : 
                       language === 'kn' ? "ಇನ್ವೆಂಟರಿ ನಿರ್ವಹಣೆ" : 
                       language === 'hi' ? "इन्वेंट्री प्रबंधन" : 
                       "Inventory management"}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}