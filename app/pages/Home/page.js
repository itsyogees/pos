"use client"
import { useState, useEffect, useRef } from 'react';
import { FaWindows, FaApple, FaDownload, FaRocket, FaCheck, FaArrowDown, FaDatabase, FaChartBar, FaWifi, FaMobile, FaFileInvoice, FaMoneyBillWave, FaShieldAlt, FaBox, FaCreditCard, FaUsers, FaLinux, FaStar, FaUser, FaHeart, FaAward, FaGlobe } from "react-icons/fa";
import Image from "next/image";
import "./Home.scss";

export default function Home() {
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
    setActiveFeature((prev) => (prev + 1) % 4); // 4 features total
  }, 5000); // Change every 5 seconds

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
      alert(`Thank you for your ${stars}-star rating!`);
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
      alert('Download failed: Image not found');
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
    
    alert(`Downloading ${filename} for ${os.toUpperCase()}`);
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

const benefits = [
  {
    icon: FaRocket,
    title: "Faster Billing",
    description: "Speed up checkout with quick item search, automatic calculations, and seamless invoice generation.",
    color: "#FF6B6B"
  },
  {
    icon: FaDatabase,
    title: "Real-Time Inventory Tracking",
    description: "Know exactly what's in stock, get low-stock alerts, and avoid over-ordering or stockouts.",
    color: "#4ECDC4"
  },
  {
    icon: FaChartBar,
    title: "Easy Sales Management",
    description: "Track daily, weekly, and monthly sales with clear reports to make smarter business decisions.",
    color: "#45B7D1"
  },
  {
    icon: FaUsers,
    title: "Customer Management",
    description: "Save customer details, purchase history, and offer personalized discounts or loyalty rewards.",
    color: "#96CEB4"
  },
  {
    icon: FaWifi,
    title: "Works Online & Offline",
    description: "Continue billing even without internet—data syncs automatically when you're online again.",
    color: "#FECA57"
  },
  {
    icon: FaMobile,
    title: "Multi-Device Support",
    description: "Use your POS on mobile, tablet, or desktop. Add staff with different permissions for better control.",
    color: "#FF9FF3"
  },
  {
    icon: FaFileInvoice,
    title: "GST/Tax-Ready Billing",
    description: "Generate GST invoices, apply taxes automatically, and download reports for filing.",
    color: "#54A0FF"
  },
  {
    icon: FaMoneyBillWave,
    title: "Expense Management",
    description: "Record expenses, track vendor payments, and manage purchase orders smoothly.",
    color: "#5FCF80"
  },
  {
    icon: FaShieldAlt,
    title: "Business Reports",
    description: "Access powerful dashboards and analytics to improve performance and boost profitability.",
    color: "#FF9F43"
  }
];

  const features = [
    {
      icon: FaChartBar,
      title: "Sales Analytics",
      description: "Real-time business insights and performance tracking"
    },
    {
      icon: FaBox,
      title: "Inventory Control",
      description: "Smart stock management with automatic alerts"
    },
    {
      icon: FaCreditCard,
      title: "Multiple Payments",
      description: "Support for all payment methods"
    },
    {
      icon: FaMobile,
      title: "Mobile Ready",
      description: "Access your business from anywhere"
    },
    {
      icon: FaUsers,
      title: "Customer CRM",
      description: "Build lasting customer relationships"
    },
    {
      icon: FaShieldAlt,
      title: "Data Security",
      description: "Enterprise-grade security and backup"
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

  const industryContent = {
    "Manufacturing": {
      title: "Manufacturing POS Software",
      description: "Manage custom orders, delivery charges, and variant tracking with our manufacturing POS software, designed for production and industrial businesses.",
      image: "/assets/manu.jpg"
    },
    "Service": {
      title: "Service Industry POS", 
      description: "Our service POS software is ideal for freelancers and service providers to create project-based invoices, manage advances, and track recurring clients.",
      image: "/assets/service.jpg"
    },
    "E-commerce": {
      title: "E-commerce POS System",
      description: "Seamlessly integrate online and offline sales. Monitor inventory across channels and generate unified reports with our multi-channel POS software.",
      image: "/assets/E-commerce.jpg"
    },
    "Beauty": {
      title: "Beauty & Salon POS",
      description: "From appointments to inventory, our beauty POS software helps salons and spas manage services, packages, and staff performance with complete compliance.",
      image: "/assets/beauty.jpg"
    },
    "Retail": {
      title: "Retail POS Software",
      description: "Perfect for stores of all sizes. Supports barcode-based billing, inventory tracking, customer management, and GST-compliant invoices.",
      image: "/assets/retail.jpg"
    },
    "Pharmaceuticals": {
      title: "Pharmacy POS System", 
      description: "Manage medicine inventory, expiry tracking, prescription billing, and regulatory compliance with our specialized pharmacy POS software.",
      image: "/assets/pharmacueticals.jpg"
    },
    "FMCG": {
      title: "FMCG & Restaurant POS",
      description: "Simplify high-volume billing with our FMCG POS software. Manage quick checkouts, bulk orders, and inventory for fast-moving consumer goods.",
      image: "/assets/fmcg.jpg"
    },
    "Textiles": {
      title: "Textile & Clothing POS",
      description: "Handle size, color, and style variations effortlessly. Track inventory, manage returns, and apply discounts with our textile POS software.",
      image: "/assets/textiles.jpg"
    },
    "Automotive": {
      title: "Automotive POS Solution",
      description: "Manage service packages, parts inventory, and customer visits with our automotive POS software designed for garages and car service centers.",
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
    setTimeout(() => setIsAutoPlaying(true), 10000); // Resume auto-play after 10 seconds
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
  return (
    <div className="home-wrapper">
      {/* Floating Download Button */}
      <div className={`floating-download-btn ${showFloatingButton ? 'visible' : ''} ${isScrolling ? 'scrolling' : ''}`}>
        <button 
          className="floating-btn"
          onClick={handleDownloadClick}
        >
          <FaDownload className="floating-btn-icon" />
          <span>Download Now</span>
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
                <span>#1 Billing Software</span>
              </div>
              
              <h1 className="hero-title">
                Make Bills in <span className="highlight">Seconds</span>, Grow Your Business Faster
              </h1>
              
              <p className="hero-subtitle">
                The most powerful, easy-to-use POS software trusted by {formatCount(userStats.totalUsers)}+ businesses. 
                Start billing professionally in minutes, not hours.
              </p>

            

              {/* Download Buttons */}
              <div className="download-buttons">
                <button className="download-btn primary" onClick={handleDownloadClick}>
                  <FaDownload className="btn-icon" />
                  <div className="btn-content">
                    <span className="btn-title">Download Free</span>
                    <span className="btn-subtitle">Windows, macOS, Linux • No credit card</span>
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
                    alt="POS Dashboard - Easy Billing Software"
                    className="dashboard-image"
                    priority
                  />
                </div>
                
                {/* Floating Elements */}
                <div className="floating-card sales-card">
                  <div className="card-icon">💰</div>
                  <div className="card-content">
                    <span className="card-value">₹12,458</span>
                    <span className="card-label">Today's Sales</span>
                  </div>
                </div>
                
                <div className="floating-card customers-card">
                  <div className="card-icon">👥</div>
                  <div className="card-content">
                    <span className="card-value">+24</span>
                    <span className="card-label">New Customers</span>
                  </div>
                </div>
                
                <div className="floating-card products-card">
                  <div className="card-icon">📦</div>
                  <div className="card-content">
                    <span className="card-value">1,247</span>
                    <span className="card-label">Products</span>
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
            <h2>Everything You Need to <span className="highlight-text">Run Your Business</span></h2>
            <p>Powerful features designed to simplify your operations and boost sales</p>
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
 
<section 
  className={`benefits-section ${visibleSections.has('section-2') ? 'visible' : ''}`} 
  ref={benefitsSectionRef}
  id="section-2"
>
  <div className="container">
    <div className="section-header">
      <h2>Why Choose <span className="highlight-text">Our POS System?</span></h2>
      <p>Powerful features that streamline your business operations and boost efficiency</p>
    </div>
    
    {/* Benefits Grid - Responsive Layout */}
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
        ref={ctaSectionRef}
        id="section-5"
      >
        <div className="container">
          <div className="cta-content">
            <h2>Ready to <span className="highlight-text">Transform Your Business?</span></h2>
            <p>Join <strong>{formatCount(userStats.totalUsers)}+ businesses</strong> using our POS application. Start your journey today!</p>
            
            {/* Combined Stats */}
            <div className="combined-stats">
              <div className="combined-stat">
                <FaUser className="stat-icon" />
                <div>
                  <span className="number">{formatCount(userStats.totalUsers)}+</span>
                  <span className="label">Users</span>
                </div>
              </div>
              <div className="combined-stat">
                <FaDownload className="stat-icon" />
                <div>
                  <span className="number">{formatCount(downloadCounts.total)}+</span>
                  <span className="label">Downloads</span>
                </div>
              </div>
              <div className="combined-stat">
                <FaStar className="stat-icon" />
                <div>
                  <span className="number">{ratings.average}</span>
                  <span className="label">Rating</span>
                </div>
              </div>
            </div>

            <div className="cta-download-options">
              <h3>Download Now - Free Forever</h3>
              <div className="cta-os-buttons">
                <button 
                  className="cta-os-btn windows"
                  onClick={() => handleOSDownload('windows')}
                >
                  <FaWindows className="cta-os-icon" />
                  <div className="cta-os-info">
                    <span className="cta-os-name">Windows</span>
                    <span className="cta-download-count">{downloadCounts.windows} downloads</span>
                  </div>
                </button>
                
                <button 
                  className="cta-os-btn mac"
                  onClick={() => handleOSDownload('mac')}
                >
                  <FaApple className="cta-os-icon" />
                  <div className="cta-os-info">
                    <span className="cta-os-name">macOS</span>
                    <span className="cta-download-count">{downloadCounts.mac} downloads</span>
                  </div>
                </button>
                
                <button 
                  className="cta-os-btn linux"
                  onClick={() => handleOSDownload('linux')}
                >
                  <FaLinux className="cta-os-icon" />
                  <div className="cta-os-info">
                    <span className="cta-os-name">Linux</span>
                    <span className="cta-download-count">{downloadCounts.linux} downloads</span>
                  </div>
                </button>
              </div>
            </div>

            <div className="cta-features">
              <div className="feature-highlight">
                <FaCheck className="feature-check" />
                <span>Free 30-day trial</span>
              </div>
              <div className="feature-highlight">
                <FaCheck className="feature-check" />
                <span>No credit card required</span>
              </div>
              <div className="feature-highlight">
                <FaCheck className="feature-check" />
                <span>Setup in 5 minutes</span>
              </div>
            </div>
          </div>
        </div>
      </section>
<section className="features-showcase-section">
  <div className="container">
    <div className="section-header">
      <h2>Why Choose <span className="highlight-text">Our POS System?</span></h2>
      <p>Comprehensive features designed to streamline your business operations</p>
    </div>

    <div className="features-showcase">
      {/* Left Side - Features List */}
      <div className="features-list">
        {[
          {
            number: 1,
            title: "Inventory Management",
            description: "Stay on top of your inventory levels, reducing wastage and ensuring products are always available.",
            image: "/assets/1.png"
          },
          {
            number: 2,
            title: "Multi-Device Sync",
            description: "Access your POS from multiple devices with real-time synchronization across all platforms.",
            image: "/assets/2.png"
          },
          {
            number: 3,
            title: "Customer Management",
            description: "Build lasting relationships with complete customer profiles and purchase history tracking.",
            image: "/assets/3.png"
          },
          {
            number: 4,
            title: "Hardware Compatibility",
            description: "Seamlessly integrates with a wide range of hardware, providing flexibility and choice for your business needs.",
            image: "/assets/4.png"
          }
        ].map((feature, index) => (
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
            {[
              "/assets/1.png",
              "/assets/2.png", 
              "/assets/3.png",
              "/assets/4.png"
            ].map((src, index) => (
              <Image
                key={index}
                width={600}
                height={450}
                src={src}
                alt={`Feature ${index + 1}`}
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
    <section className="industry-tabs-section">
      <div className="container">
        <div className="section-header">
          <h2>Industry-Specific <span className="highlight-text">POS Solutions</span></h2>
          <p>Tailored software solutions designed for your business type</p>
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
                  alt={industryContent[activeTab]?.title}
                  className="industry-image"
                  priority
                />
                <div className="image-overlay"></div>
              </div>
            </div>
            <div className="content-text">
              <div className="content-badge">Industry Solution</div>
              <h3>{industryContent[activeTab]?.title}</h3>
              <p>{industryContent[activeTab]?.description}</p>
              <div className="content-features">
                <div className="feature-item">
                  <span className="check-icon">✓</span>
                  <span>Customized for your industry</span>
                </div>
                <div className="feature-item">
                  <span className="check-icon">✓</span>
                  <span>GST compliant billing</span>
                </div>
                <div className="feature-item">
                  <span className="check-icon">✓</span>
                  <span>Inventory management</span>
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