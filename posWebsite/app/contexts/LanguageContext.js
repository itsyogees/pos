"use client";
import React, { createContext, useContext, useState, useEffect } from 'react';

const LanguageContext = createContext();

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};

export const LanguageProvider = ({ children }) => {
  const [language, setLanguage] = useState('en');
  const [translations, setTranslations] = useState({});

  // Available languages - only Indian languages
  const languages = {
    en: { code: "en", name: "English", flag: "🇺🇸" },
    hi: { code: "hi", name: "हिन्दी", flag: "🇮🇳" },
    ta: { code: "ta", name: "தமிழ்", flag: "🇮🇳" },
    te: { code: "te", name: "తెలుగు", flag: "🇮🇳" },
    ml: { code: "ml", name: "മലയാളം", flag: "🇮🇳" },
    kn: { code: "kn", name: "ಕನ್ನಡ", flag: "🇮🇳" }
  };

  // Complete translation strings for all 6 languages
  const translationData = {
    en: {
      // Navbar
      appName: "POS System",
      home: "Home",
      about: "About",
      aboutProduct: "About Product",
      Pricing: "Pricing",
      contact: "Contact",
      Download: "Download",
      selectLanguage: "Select Language",
      
      // Hero Section
      heroTitle: "Make Bills in <span class='highlight'>Seconds</span>, Grow Your Business Faster",
      heroSubtitle: "The most powerful, easy-to-use POS software trusted by {{count}}+ businesses. Start billing professionally in minutes, not hours.",
      downloadFree: "Download Free",
      noCreditCard: "Windows, macOS, Linux ",
      
      // Features
      featuresTitle: "Everything You Need to <span class='highlight-text'>Run Your Business</span>",
      featuresSubtitle: "Powerful features designed to simplify your operations and boost sales",
      
      // Benefits
      benefitsTitle: "Why Choose <span class='highlight-text'>Our POS System?</span>",
      benefitsSubtitle: "Powerful features that streamline your business operations and boost efficiency",
      
      // CTA Section
      ctaTitle: "Ready to <span class='highlight-text'>Transform Your Business?</span>",
      ctaSubtitle: "Join <strong>{{count}}+ businesses</strong> using our POS application. Start your journey today!",
      users: "Users",
      downloads: "Downloads",
      rating: "Rating",
      freeTrial: "Free 30-day trial",
      noCardRequired: "No credit card required",
      quickSetup: "Setup in 5 minutes",
      
      // Features Showcase
      showcaseTitle: "Why Choose <span class='highlight-text'>Our POS System?</span>",
      showcaseSubtitle: "Comprehensive features designed to streamline your business operations",
      
      // Industry Solutions
      industryTitle: "Industry-Specific <span class='highlight-text'>POS Solutions</span>",
      industrySubtitle: "Tailored software solutions designed for your business type",
      industrySolution: "Industry Solution",
      
      // Common
      learnMore: "Learn More",
      free: "Free",
      tryNow: "Try Now",
      todaySales: "Today's Sales",
      newCustomers: "New Customers",
      products: "Products",
      
      // Benefits Details
      fasterBilling: "Faster Billing",
      fasterBillingDesc: "Speed up checkout with quick item search, automatic calculations, and seamless invoice generation.",
      inventoryTracking: "Real-Time Inventory Tracking",
      inventoryTrackingDesc: "Know exactly what's in stock, get low-stock alerts, and avoid over-ordering or stockouts.",
      salesManagement: "Easy Sales Management",
      salesManagementDesc: "Track daily, weekly, and monthly sales with clear reports to make smarter business decisions.",
      customerManagement: "Customer Management",
      customerManagementDesc: "Save customer details, purchase history, and offer personalized discounts or loyalty rewards.",
      multiDeviceSupport: "Multi-Device Support",
      multiDeviceSupportDesc: "Use your POS on mobile, tablet, or desktop. Add staff with different permissions for better control.",
      gstBilling: "GST/Tax-Ready Billing",
      gstBillingDesc: "Generate GST invoices, apply taxes automatically, and download reports for filing.",
      
      // Features Details
      salesAnalytics: "Sales Analytics",
      salesAnalyticsDesc: "Real-time business insights and performance tracking",
      inventoryControl: "Inventory Control",
      inventoryControlDesc: "Smart stock management with automatic alerts",
      multiplePayments: "Multiple Payments",
      multiplePaymentsDesc: "Support for all payment methods",
      mobileReady: "Mobile Ready",
      mobileReadyDesc: "Access your business from anywhere",
      customerCRM: "Customer CRM",
      customerCRMDesc: "Build lasting customer relationships",
      dataSecurity: "Data Security",
      dataSecurityDesc: "Enterprise-grade security and backup",
      
      // Industry Solutions
      manufacturingTitle: "Manufacturing POS Software",
      manufacturingDesc: "Manage custom orders, delivery charges, and variant tracking with our manufacturing POS software, designed for production and industrial businesses.",
      serviceTitle: "Service Industry POS",
      serviceDesc: "Our service POS software is ideal for freelancers and service providers to create project-based invoices, manage advances, and track recurring clients.",
      
      // About Product Page
      aboutProductTitle: "About Product",
      aboutProductSubtitle: "Comprehensive Overview of Our POS Product - Screenshots, Bills, and Reports",
      productScreenshotsTitle: "Product Screenshots",
      productScreenshotsSubtitle: "Explore the key features and interfaces of our POS system",
      dashboardManagement: "Dashboard Management",
      dashboardManagementDesc: "Track your business's overall performance in one place. View real-time statistics of sales, inventory, customers, and more.",
      inventoryManagement: "Inventory Management",
      inventoryManagementDesc: "Manage your inventory effectively. Real-time stock tracking, low stock alerts, and automatic restocking.",
      salesProcessing: "Sales Processing",
      salesProcessingDesc: "Fast and efficient sales processing. Barcode scanning, quick search, and multiple payment options.",
      customerManagement: "Customer Management",
      customerManagementDesc: "Manage customer details, purchase history, and loyalty programs. Build personalized service and enhanced customer relationships.",
      billsInvoicesTitle: "Bills & Invoices",
      billsInvoicesSubtitle: "Create professional and GST compliant bills and invoices",
      gstCompliantInvoice: "GST Compliant Invoice",
      gstCompliantInvoiceDesc: "Create fully GST compliant invoices. Includes HSN/SAC codes, tax details, and legal requirements.",
      salesBill: "Sales Bill",
      salesBillDesc: "Create fast and efficient sales bills. Product details, prices, discounts, and total amount are automatically calculated.",
      hsnSacCodes: "HSN/SAC Codes",
      automaticTaxCalculation: "Automatic Tax Calculation",
      ewayBillGeneration: "E-way Bill Generation",
      pdfPrinting: "PDF & Printing",
      fastBillGeneration: "Fast Bill Generation",
      automaticCalculations: "Automatic Calculations",
      multiplePaymentOptions: "Multiple Payment Options",
      customerDetails: "Customer Details",
      reportsAnalyticsTitle: "Reports & Analytics",
      reportsAnalyticsSubtitle: "Comprehensive reports and analytics to understand your business performance",
      salesReports: "Sales Reports",
      salesReportsDesc: "Detailed sales reports - daily, weekly, monthly, and yearly analysis. Product-wise, category-wise, and customer-wise reports.",
      profitLossReport: "Profit & Loss Report",
      profitLossReportDesc: "Comprehensive P&L reports to understand your business's financial health. Detailed analysis of revenue, expenses, profit, and loss.",
      inventoryReports: "Inventory Reports",
      inventoryReportsDesc: "Track your inventory status. Current stock, low stock alerts, sales history, and stock value reports.",
      balanceSheet: "Balance Sheet",
      balanceSheetDesc: "Comprehensive balance sheet reports to understand your business's financial position. Detailed view of assets, liabilities, and equity capital.",
      dailyWeeklyMonthlyReports: "Daily/Weekly/Monthly Reports",
      productWiseAnalysis: "Product-wise Analysis",
      salesGraphsCharts: "Sales Graphs & Charts",
      revenueExpenseAnalysis: "Revenue & Expense Analysis",
      partyWisePL: "Party-wise P&L",
      billWiseProfit: "Bill-wise Profit",
      currentStockReport: "Current Stock Report",
      lowStockAlerts: "Low Stock Alerts",
      stockValueAnalysis: "Stock Value Analysis",
      assetsLiabilities: "Assets & Liabilities",
      equityCapitalAnalysis: "Equity Capital Analysis",
      financialHealthTracking: "Financial Health Tracking",
      downloadStarted: "Download started for {{os}}",
      downloadFailed: "Download failed: Image not found",
      getStartedNow: "Get Started Now",
      getStartedDesc: "Download our POS system for free to enhance your business"
    },
    hi: {
      // Navbar
      appName: "पीओएस सिस्टम",
      home: "होम",
      about: "हमारे बारे में",
      aboutProduct: "उत्पाद के बारे में",
      Pricing: "मूल्य निर्धारण",
      contact: "संपर्क करें",
      Download: "डाउनलोड",
      selectLanguage: "भाषा चुनें",
      
      // Hero Section
      heroTitle: "<span class='highlight'>सेकंडों</span> में बिल बनाएं, अपने व्यवसाय को तेजी से बढ़ाएं",
      heroSubtitle: "सबसे शक्तिशाली, उपयोग में आसान पीओएस सॉफ्टवेयर जिस पर {{count}}+ व्यवसायों ने भरोसा किया है। मिनटों में पेशेवर तरीके से बिलिंग शुरू करें, घंटों में नहीं।",
      downloadFree: "मुफ्त डाउनलोड करें",
      noCreditCard: "Windows, macOS, Linux ",
      
      // Features
      featuresTitle: "आपके व्यवसाय को <span class='highlight-text'>चलाने के लिए आपको जो कुछ चाहिए</span>",
      featuresSubtitle: "शक्तिशाली सुविधाएं जो आपके संचालन को सरल बनाने और बिक्री बढ़ाने के लिए डिज़ाइन की गई हैं",
      
      // Benefits
      benefitsTitle: "क्यों चुनें <span class='highlight-text'>हमारी पीओएस प्रणाली?</span>",
      benefitsSubtitle: "शक्तिशाली सुविधाएं जो आपके व्यवसाय संचालन को सुव्यवस्थित करती हैं और दक्षता बढ़ाती हैं",
      
      // CTA Section
      ctaTitle: "तैयार हैं <span class='highlight-text'>अपने व्यवसाय को रूपांतरित करने के लिए?</span>",
      ctaSubtitle: "हमारे पीओएस एप्लिकेशन का उपयोग करने वाले <strong>{{count}}+ व्यवसायों</strong> में शामिल हों। आज ही अपनी यात्रा शुरू करें!",
      users: "उपयोगकर्ता",
      downloads: "डाउनलोड",
      rating: "रेटिंग",
      freeTrial: "30-दिन का निःशुल्क परीक्षण",
      noCardRequired: "क्रेडिट कार्ड की आवश्यकता नहीं",
      quickSetup: "5 मिनट में सेटअप",
      
      // Features Showcase
      showcaseTitle: "क्यों चुनें <span class='highlight-text'>हमारी पीओएस प्रणाली?</span>",
      showcaseSubtitle: "व्यापक सुविधाएं जो आपके व्यवसाय संचालन को सुव्यवस्थित करने के लिए डिज़ाइन की गई हैं",
      
      // Industry Solutions
      industryTitle: "उद्योग-विशिष्ट <span class='highlight-text'>पीओएस समाधान</span>",
      industrySubtitle: "आपके व्यवसाय प्रकार के लिए डिज़ाइन किए गए अनुरूप सॉफ्टवेयर समाधान",
      industrySolution: "उद्योग समाधान",
      
      // Common
      learnMore: "अधिक जानें",
      free: "मुफ्त",
      tryNow: "अभी आज़माएं",
      todaySales: "आज की बिक्री",
      newCustomers: "नए ग्राहक",
      products: "उत्पाद",
      
      // Benefits Details
      fasterBilling: "तेज बिलिंग",
      fasterBillingDesc: "त्वरित आइटम खोज, स्वचालित गणना और सहज चालान जनरेशन के साथ चेकआउट में तेजी लाएं.",
      inventoryTracking: "रीयल-टाइम इन्वेंट्री ट्रैकिंग",
      inventoryTrackingDesc: "स्टॉक में क्या है यह ठीक से जानें, कम स्टॉक अलर्ट प्राप्त करें, और ओवर-ऑर्डरिंग या स्टॉकआउट से बचें.",
      salesManagement: "आसान बिक्री प्रबंधन",
      salesManagementDesc: "स्मार्टर व्यवसाय निर्णय लेने के लिए स्पष्ट रिपोर्टों के साथ दैनिक, साप्ताहिक और मासिक बिक्री पर नज़र रखें.",
      customerManagement: "ग्राहक प्रबंधन",
      customerManagementDesc: "ग्राहक विवरण, खरीद इतिहास सहेजें, और व्यक्तिगत छूट या लॉयल्टी पुरस्कार प्रदान करें.",
      multiDeviceSupport: "मल्टी-डिवाइस सपोर्ट",
      multiDeviceSupportDesc: "मोबाइल, टैबलेट या डेस्कटॉप पर अपने पीओएस का उपयोग करें। बेहतर नियंत्रण के लिए विभिन्न अनुमतियों वाले स्टाफ जोड़ें.",
      gstBilling: "जीएसटी/टैक्स-रेडी बिलिंग",
      gstBillingDesc: "जीएसटी चालान जनरेट करें, स्वचालित रूप से टैक्स लागू करें, और फाइलिंग के लिए रिपोर्ट डाउनलोड करें.",
      
      // Features Details
      salesAnalytics: "बिक्री विश्लेषण",
      salesAnalyticsDesc: "रीयल-टाइम बिजनेस इनसाइट्स और परफॉर्मेंस ट्रैकिंग",
      inventoryControl: "इन्वेंट्री नियंत्रण",
      inventoryControlDesc: "स्वचालित अलर्ट के साथ स्मार्ट स्टॉक प्रबंधन",
      multiplePayments: "एकाधिक भुगतान",
      multiplePaymentsDesc: "सभी भुगतान विधियों के लिए समर्थन",
      mobileReady: "मोबाइल तैयार",
      mobileReadyDesc: "कहीं से भी अपने व्यवसाय तक पहुंचें",
      customerCRM: "ग्राहक सीआरएम",
      customerCRMDesc: "स्थायी ग्राहक संबंध बनाएं",
      dataSecurity: "डेटा सुरक्षा",
      dataSecurityDesc: "एंटरप्राइज-ग्रेड सुरक्षा और बैकअप",
      
      // Industry Solutions
      manufacturingTitle: "विनिर्माण पीओएस सॉफ्टवेयर",
      manufacturingDesc: "उत्पादन और औद्योगिक व्यवसायों के लिए डिज़ाइन किए गए हमारे विनिर्माण पीओएस सॉफ्टवेयर के साथ कस्टम ऑर्डर, डिलीवरी चार्ज और वेरिएंट ट्रैकिंग प्रबंधित करें.",
      serviceTitle: "सेवा उद्योग पीओएस",
      serviceDesc: "हमारा सर्विस पीओएस सॉफ्टवेयर फ्रीलांसर्स और सर्विस प्रोवाइडर्स के लिए आदर्श है जो प्रोजेक्ट-आधारित चालान बनाना, एडवांस प्रबंधित करना और आवर्ती ग्राहकों को ट्रैक करना चाहते हैं.",
      
      // About Product Page
      aboutProductTitle: "उत्पाद के बारे में",
      aboutProductSubtitle: "हमारे POS उत्पाद का विस्तृत अवलोकन - स्क्रीनशॉट, बिल और रिपोर्ट",
      productScreenshotsTitle: "उत्पाद स्क्रीनशॉट",
      productScreenshotsSubtitle: "हमारे POS सिस्टम की मुख्य विशेषताओं और इंटरफेस का अन्वेषण करें",
      dashboardManagement: "डैशबोर्ड प्रबंधन",
      dashboardManagementDesc: "अपने व्यवसाय के समग्र प्रदर्शन को एक स्थान पर ट्रैक करें। बिक्री, इन्वेंटरी, ग्राहकों और अधिक के रीयल-टाइम आंकड़े देखें।",
      inventoryManagement: "इन्वेंटरी प्रबंधन",
      inventoryManagementDesc: "अपनी इन्वेंटरी को प्रभावी ढंग से प्रबंधित करें। रीयल-टाइम स्टॉक ट्रैकिंग, कम स्टॉक अलर्ट और स्वचालित रीस्टॉकिंग।",
      salesProcessing: "बिक्री प्रसंस्करण",
      salesProcessingDesc: "तेज़ और कुशल बिक्री प्रसंस्करण। बारकोड स्कैनिंग, त्वरित खोज और कई भुगतान विकल्प।",
      customerManagement: "ग्राहक प्रबंधन",
      customerManagementDesc: "ग्राहक विवरण, खरीद इतिहास और लॉयल्टी कार्यक्रम प्रबंधित करें। व्यक्तिगत सेवा और बेहतर ग्राहक संबंध बनाएं।",
      billsInvoicesTitle: "बिल और चालान",
      billsInvoicesSubtitle: "पेशेवर और GST अनुपालन बिल और चालान बनाएं",
      gstCompliantInvoice: "GST अनुपालन चालान",
      gstCompliantInvoiceDesc: "पूर्ण GST अनुपालन चालान बनाएं। HSN/SAC कोड, कर विवरण और कानूनी आवश्यकताएं शामिल हैं।",
      salesBill: "बिक्री बिल",
      salesBillDesc: "तेज़ और कुशल बिक्री बिल बनाएं। उत्पाद विवरण, मूल्य, छूट और कुल राशि स्वचालित रूप से गणना की जाती है।",
      hsnSacCodes: "HSN/SAC कोड",
      automaticTaxCalculation: "स्वचालित कर गणना",
      ewayBillGeneration: "ई-वे बिल जनरेशन",
      pdfPrinting: "PDF और प्रिंटिंग",
      fastBillGeneration: "तेज़ बिल जनरेशन",
      automaticCalculations: "स्वचालित गणना",
      multiplePaymentOptions: "एकाधिक भुगतान विकल्प",
      customerDetails: "ग्राहक विवरण",
      reportsAnalyticsTitle: "रिपोर्ट और विश्लेषण",
      reportsAnalyticsSubtitle: "अपने व्यवसाय के प्रदर्शन को समझने के लिए विस्तृत रिपोर्ट और विश्लेषण",
      salesReports: "बिक्री रिपोर्ट",
      salesReportsDesc: "विस्तृत बिक्री रिपोर्ट - दैनिक, साप्ताहिक, मासिक और वार्षिक विश्लेषण। उत्पाद-वार, श्रेणी-वार और ग्राहक-वार रिपोर्ट।",
      profitLossReport: "लाभ और हानि रिपोर्ट",
      profitLossReportDesc: "अपने व्यवसाय के वित्तीय स्वास्थ्य को समझने के लिए संपूर्ण P&L रिपोर्ट। राजस्व, व्यय, लाभ और हानि का विस्तृत विश्लेषण।",
      inventoryReports: "इन्वेंटरी रिपोर्ट",
      inventoryReportsDesc: "अपनी इन्वेंटरी स्थिति को ट्रैक करें। वर्तमान स्टॉक, कम स्टॉक अलर्ट, बिक्री इतिहास और स्टॉक मूल्य रिपोर्ट।",
      balanceSheet: "बैलेंस शीट",
      balanceSheetDesc: "अपने व्यवसाय की वित्तीय स्थिति को समझने के लिए संपूर्ण बैलेंस शीट रिपोर्ट। संपत्ति, देनदारियों और इक्विटी पूंजी का विस्तृत दृश्य।",
      dailyWeeklyMonthlyReports: "दैनिक/साप्ताहिक/मासिक रिपोर्ट",
      productWiseAnalysis: "उत्पाद-वार विश्लेषण",
      salesGraphsCharts: "बिक्री ग्राफ और चार्ट",
      revenueExpenseAnalysis: "राजस्व और व्यय विश्लेषण",
      partyWisePL: "पार्टी-वार P&L",
      billWiseProfit: "बिल-वार लाभ",
      currentStockReport: "वर्तमान स्टॉक रिपोर्ट",
      lowStockAlerts: "कम स्टॉक अलर्ट",
      stockValueAnalysis: "स्टॉक मूल्य विश्लेषण",
      assetsLiabilities: "संपत्ति और देनदारियां",
      equityCapitalAnalysis: "इक्विटी पूंजी विश्लेषण",
      financialHealthTracking: "वित्तीय स्वास्थ्य ट्रैकिंग",
      downloadStarted: "{{os}} के लिए डाउनलोड शुरू हो गया",
      downloadFailed: "डाउनलोड विफल: छवि नहीं मिली",
      getStartedNow: "अभी शुरू करें",
      getStartedDesc: "अपने व्यवसाय को बेहतर बनाने के लिए हमारे POS सिस्टम को मुफ्त में डाउनलोड करें"
    },
    ta: {
      // Navbar
      appName: "POS அமைப்பு",
      home: "முகப்பு",
      about: "எங்களைப் பற்றி",
      aboutProduct: "தயாரிப்பு பற்றி",
      Pricing: "விலை நிர்ணயம்",
      contact: "தொடர்பு கொள்ள",
      Download: "பதிவிறக்க",
      selectLanguage: "மொழியைத் தேர்ந்தெடுக்கவும்",
      
      // Hero Section
      heroTitle: "<span class='highlight'>வினாடிகள்</span> கணக்கில் பில் உருவாக்குங்கள், உங்கள் வணிகத்தை வேகமாக வளர்த்துக் கொள்ளுங்கள்",
      heroSubtitle: "மிகவும் சக்திவாய்ந்த, பயன்படுத்த எளிதான POS மென்பொருள் {{count}}+ வணிகங்களால் நம்பப்படுகிறது. மணிநேரங்களில் அல்ல, நிமிடங்களில் தொழில்முறை பில்லிங் தொடங்குங்கள்.",
      downloadFree: "இலவசமாக பதிவிறக்கவும்",
      noCreditCard: "Windows, macOS, Linux ",
      
      // Features
      featuresTitle: "உங்கள் வணிகத்தை <span class='highlight-text'>இயக்க உங்களுக்குத் தேவையான அனைத்தும்</span>",
      featuresSubtitle: "உங்கள் செயல்பாடுகளை எளிதாக்கவும் விற்பனையை அதிகரிக்கவும் வடிவமைக்கப்பட்ட சக்திவாய்ந்த அம்சங்கள்",
      
      // Benefits
      benefitsTitle: "ஏன் <span class='highlight-text'>எங்கள் POS அமைப்பை</span> தேர்வு செய்ய வேண்டும்?",
      benefitsSubtitle: "உங்கள் வணிக செயல்பாடுகளை திறமையாக்கும் மற்றும் செயல்திறனை அதிகரிக்கும் சக்திவாய்ந்த அம்சங்கள்",
      
      // CTA Section
      ctaTitle: "<span class='highlight-text'>உங்கள் வணிகத்தை மாற்ற</span> தயாரா?",
      ctaSubtitle: "எங்கள் POS பயன்பாட்டைப் பயன்படுத்தும் <strong>{{count}}+ வணிகங்களுடன்</strong> இணையுங்கள். இன்றே உங்கள் பயணத்தைத் தொடங்குங்கள்!",
      users: "பயனர்கள்",
      downloads: "பதிவிறக்கங்கள்",
      rating: "மதிப்பீடு",
      freeTrial: "30-நாள் இலவச சோதனை",
      noCardRequired: "கிரெடிட் கார்டு தேவையில்லை",
      quickSetup: "5 நிமிடங்களில் அமைக்கவும்",
      
      // Features Showcase
      showcaseTitle: "ஏன் <span class='highlight-text'>எங்கள் POS அமைப்பை</span> தேர்வு செய்ய வேண்டும்?",
      showcaseSubtitle: "உங்கள் வணிக செயல்பாடுகளை திறமையாக்க வடிவமைக்கப்பட்ட விரிவான அம்சங்கள்",
      
      // Industry Solutions
      industryTitle: "தொழில்-குறிப்பிட்ட <span class='highlight-text'>POS தீர்வுகள்</span>",
      industrySubtitle: "உங்கள் வணிக வகைக்காக வடிவமைக்கப்பட்ட தனிப்பயன் மென்பொருள் தீர்வுகள்",
      industrySolution: "தொழில் தீர்வு",
      
      // Common
      learnMore: "மேலும் அறிக",
      free: "இலவசம்",
      tryNow: "இப்போது முயற்சிக்கவும்",
      todaySales: "இன்றைய விற்பனை",
      newCustomers: "புதிய வாடிக்கையாளர்கள்",
      products: "தயாரிப்புகள்",
      
      // Benefits Details
      fasterBilling: "வேகமான பில்லிங்",
      fasterBillingDesc: "விரைவான பொருள் தேடல், தானியங்கி கணக்கீடுகள் மற்றும் மென்மையான இன்வாய்ஸ் உருவாக்கம் ஆகியவற்றுடன் செக்அவுட்டை விரைவுபடுத்துங்கள்.",
      inventoryTracking: "நிகழ்நேர சரக்கு கண்காணிப்பு",
      inventoryTrackingDesc: "பங்கில் என்ன இருக்கிறது என்பதை துல்லியமாக அறிந்து, குறைந்த பங்கு எச்சரிக்கைகளைப் பெற்று, அதிகமாக ஆர்டர் செய்வதையோ அல்லது பங்கு தீர்ந்துபோவதையோ தவிர்க்கவும்.",
      salesManagement: "எளிதான விற்பனை மேலாண்மை",
      salesManagementDesc: "தினசரி, வாராந்திர மற்றும் மாதாந்திர விற்பனையை தெளிவான அறிக்கைகளுடன் கண்காணித்து, புத்திசாலித்தனமான வணிக முடிவுகளை எடுக்கவும்.",
      customerManagement: "வாடிக்கையாளர் மேலாண்மை",
      customerManagementDesc: "வாடிக்கையாளர் விவரங்கள், வாங்கிய வரலாறு ஆகியவற்றைச் சேமித்து, தனிப்பயனாக்கப்பட்ட தள்ளுபடிகள் அல்லது விசுவாச வெகுமதிகளை வழங்கவும்.",
      multiDeviceSupport: "பல சாதன ஆதரவு",
      multiDeviceSupportDesc: "மொபைல், டேப்லெட் அல்லது டெஸ்க்டாப்பில் உங்கள் POSஐப் பயன்படுத்தவும். சிறந்த கட்டுப்பாட்டிற்கு வெவ்வேறு அனுமதிகளுடன் ஊழியர்களைச் சேர்க்கவும்.",
      gstBilling: "ஜிஎஸ்டி/வரி-தயார் பில்லிங்",
      gstBillingDesc: "ஜிஎஸ்டி இன்வாய்ஸ்களை உருவாக்கி, தானாகவே வரிகளைப் பயன்படுத்தி, தாக்கல் செய்வதற்கான அறிக்கைகளைப் பதிவிறக்கவும்.",
      
      // Features Details
      salesAnalytics: "விற்பனை பகுப்பாய்வு",
      salesAnalyticsDesc: "நிகழ்நேர வணிக நுண்ணறிவுகள் மற்றும் செயல்திறன் கண்காணிப்பு",
      inventoryControl: "சரக்கு கட்டுப்பாடு",
      inventoryControlDesc: "தானியங்கி எச்சரிக்கைகளுடன் ஸ்மார்ட் ஸ்டாக் மேலாண்மை",
      multiplePayments: "பல பணம் செலுத்தும் முறைகள்",
      multiplePaymentsDesc: "அனைத்து பணம் செலுத்தும் முறைகளுக்கும் ஆதரவு",
      mobileReady: "மொபைல் தயார்",
      mobileReadyDesc: "எங்கிருந்தும் உங்கள் வணிகத்தை அணுகவும்",
      customerCRM: "வாடிக்கையாளர் CRM",
      customerCRMDesc: "நீடித்த வாடிக்கையாளர் உறவுகளை உருவாக்குங்கள்",
      dataSecurity: "தரவு பாதுகாப்பு",
      dataSecurityDesc: "நிறுவன-தர பாதுகாப்பு மற்றும் காப்பு",
      
      // Industry Solutions
      manufacturingTitle: "உற்பத்தி POS மென்பொருள்",
      manufacturingDesc: "உற்பத்தி மற்றும் தொழில்துறை வணிகங்களுக்காக வடிவமைக்கப்பட்ட எங்கள் உற்பத்தி POS மென்பொருளுடன் தனிப்பயன் ஆர்டர்கள், டெலிவரி கட்டணங்கள் மற்றும் மாறுபாடு கண்காணிப்பை நிர்வகிக்கவும்.",
      serviceTitle: "சேவைத் தொழில் POS",
      serviceDesc: "திட்ட-அடிப்படையிலான இன்வாய்ஸ்களை உருவாக்க, முன்பணங்களை நிர்வகிக்க மற்றும் மீண்டும் வரும் வாடிக்கையாளர்களைக் கண்காணிக்க எங்கள் சேவை POS மென்பொருள் ஃப்ரீலான்சர்கள் மற்றும் சேவை வழங்குநர்களுக்கு ஏற்றது.",
      
      // About Product Page
      aboutProductTitle: "தயாரிப்பு பற்றி",
      aboutProductSubtitle: "எங்கள் POS தயாரிப்பின் விரிவான கண்ணோட்டம் - திரைக்காட்சிகள், பில்கள் மற்றும் அறிக்கைகள்",
      productScreenshotsTitle: "தயாரிப்பு திரைக்காட்சிகள்",
      productScreenshotsSubtitle: "எங்கள் POS அமைப்பின் முக்கிய அம்சங்கள் மற்றும் இடைமுகங்களை ஆராயுங்கள்",
      dashboardManagement: "டாஷ்போர்டு மேலாண்மை",
      dashboardManagementDesc: "உங்கள் வணிகத்தின் ஒட்டுமொத்த செயல்திறனை ஒரே இடத்தில் கண்காணிக்கவும். விற்பனை, சரக்கு, வாடிக்கையாளர்கள் மற்றும் பலவற்றின் நிகழ்நேர புள்ளிவிவரங்களைப் பார்க்கவும்.",
      inventoryManagement: "சரக்கு மேலாண்மை",
      inventoryManagementDesc: "உங்கள் சரக்குகளை திறம்பட நிர்வகிக்கவும். நிகழ்நேர சரக்கு கண்காணிப்பு, குறைந்த பங்கு எச்சரிக்கைகள் மற்றும் தானியங்கி மறுநிரப்புதல்.",
      salesProcessing: "விற்பனை செயலாக்கம்",
      salesProcessingDesc: "விரைவான மற்றும் திறமையான விற்பனை செயலாக்கம். பார்கோடு ஸ்கேனிங், விரைவான தேடல் மற்றும் பல பணம் செலுத்தும் விருப்பங்கள்.",
      customerManagement: "வாடிக்கையாளர் மேலாண்மை",
      customerManagementDesc: "வாடிக்கையாளர் விவரங்கள், வாங்கிய வரலாறு மற்றும் விசுவாச திட்டங்களை நிர்வகிக்கவும். தனிப்பயனாக்கப்பட்ட சேவை மற்றும் மேம்பட்ட வாடிக்கையாளர் உறவுகளை உருவாக்கவும்.",
      billsInvoicesTitle: "பில் மற்றும் இன்வாய்ஸ்",
      billsInvoicesSubtitle: "தொழில்முறை மற்றும் GST இணக்க பில்கள் மற்றும் இன்வாய்ஸ்களை உருவாக்கவும்",
      gstCompliantInvoice: "GST இணக்க இன்வாய்ஸ்",
      gstCompliantInvoiceDesc: "முழுமையான GST இணக்க இன்வாய்ஸ்களை உருவாக்கவும். HSN/SAC குறியீடுகள், வரி விவரங்கள் மற்றும் சட்டபூர்வமான தேவைகளை உள்ளடக்கியது.",
      salesBill: "விற்பனை பில்",
      salesBillDesc: "விரைவான மற்றும் திறமையான விற்பனை பில்களை உருவாக்கவும். தயாரிப்பு விவரங்கள், விலை, தள்ளுபடிகள் மற்றும் மொத்த தொகை தானாகவே கணக்கிடப்படுகிறது.",
      hsnSacCodes: "HSN/SAC குறியீடுகள்",
      automaticTaxCalculation: "தானியங்கி வரி கணக்கீடு",
      ewayBillGeneration: "E-way பில் உருவாக்கம்",
      pdfPrinting: "PDF மற்றும் அச்சிடுதல்",
      fastBillGeneration: "விரைவான பில் உருவாக்கம்",
      automaticCalculations: "தானியங்கி கணக்கீடுகள்",
      multiplePaymentOptions: "பல பணம் செலுத்தும் விருப்பங்கள்",
      customerDetails: "வாடிக்கையாளர் விவரங்கள்",
      reportsAnalyticsTitle: "அறிக்கைகள் மற்றும் பகுப்பாய்வு",
      reportsAnalyticsSubtitle: "உங்கள் வணிக செயல்திறனைப் புரிந்து கொள்ள விரிவான அறிக்கைகள் மற்றும் பகுப்பாய்வு",
      salesReports: "விற்பனை அறிக்கைகள்",
      salesReportsDesc: "விரிவான விற்பனை அறிக்கைகள் - தினசரி, வாராந்திர, மாதாந்திர மற்றும் வருடாந்திர பகுப்பாய்வு. தயாரிப்பு-வாரியான, வகை-வாரியான மற்றும் வாடிக்கையாளர்-வாரியான அறிக்கைகள்.",
      profitLossReport: "லாபம் மற்றும் நட்ட அறிக்கை",
      profitLossReportDesc: "உங்கள் வணிகத்தின் நிதி ஆரோக்கியத்தைப் புரிந்து கொள்ள விரிவான P&L அறிக்கைகள். வருவாய், செலவுகள், லாபம் மற்றும் நட்டம் ஆகியவற்றின் விரிவான பகுப்பாய்வு.",
      inventoryReports: "சரக்கு அறிக்கைகள்",
      inventoryReportsDesc: "உங்கள் சரக்கு நிலையைக் கண்காணிக்கவும். தற்போதைய சரக்கு, குறைந்த சரக்கு எச்சரிக்கைகள், விற்பனை வரலாறு மற்றும் சரக்கு மதிப்பு அறிக்கைகள்.",
      balanceSheet: "இருப்புநிலை அறிக்கை",
      balanceSheetDesc: "உங்கள் வணிகத்தின் நிதி நிலையைப் புரிந்து கொள்ள முழுமையான இருப்புநிலை அறிக்கைகள். சொத்துக்கள், பொறுப்புகள் மற்றும் பங்கு மூலதனத்தின் விரிவான பார்வை.",
      dailyWeeklyMonthlyReports: "தினசரி/வாராந்திர/மாதாந்திர அறிக்கைகள்",
      productWiseAnalysis: "தயாரிப்பு-வாரியான பகுப்பாய்வு",
      salesGraphsCharts: "விற்பனை வரைபடங்கள் மற்றும் விளக்கப்படங்கள்",
      revenueExpenseAnalysis: "வருவாய் மற்றும் செலவு பகுப்பாய்வு",
      partyWisePL: "கட்சி-வாரியான P&L",
      billWiseProfit: "பில்-வாரியான லாபம்",
      currentStockReport: "தற்போதைய சரக்கு அறிக்கை",
      lowStockAlerts: "குறைந்த சரக்கு எச்சரிக்கைகள்",
      stockValueAnalysis: "சரக்கு மதிப்பு பகுப்பாய்வு",
      assetsLiabilities: "சொத்துக்கள் மற்றும் பொறுப்புகள்",
      equityCapitalAnalysis: "பங்கு மூலதன பகுப்பாய்வு",
      financialHealthTracking: "நிதி ஆரோக்கியம் கண்காணிப்பு",
      downloadStarted: "{{os}}க்கான பதிவிறக்கம் தொடங்கப்பட்டது",
      downloadFailed: "பதிவிறக்கம் தோல்வியடைந்தது: படம் கிடைக்கவில்லை",
      getStartedNow: "இப்போது தொடங்குங்கள்",
      getStartedDesc: "உங்கள் வணிகத்தை மேம்படுத்த எங்கள் POS அமைப்பை இலவசமாக பதிவிறக்கவும்"
    },
    te: {
      // Navbar
      appName: "POS సిస్టమ్",
      home: "హోమ్",
      about: "మా గురించి",
      aboutProduct: "ఉత్పత్తి గురించి",
      Pricing: "ధర నిర్ణయం",
      contact: "సంప్రదించండి",
      Download: "డౌన్లోడ్",
      selectLanguage: "భాషను ఎంచుకోండి",
      
      // Hero Section
      heroTitle: "<span class='highlight'>సెకన్ల</span>లో బిల్లులు చేయండి, మీ వ్యాపారాన్ని వేగంగా అభివృద్ధి చేయండి",
      heroSubtitle: "అత్యంత శక్తివంతమైన, ఉపయోగించడానికి సులభమైన POS సాఫ్ట్వేర్ {{count}}+ వ్యాపారాలచే నమ్మకంగా ఉపయోగించబడుతుంది. గంటల్లో కాదు, నిమిషాల్లో ప్రొఫెషనల్ బిల్లింగ్ ప్రారంభించండి.",
      downloadFree: "ఉచితంగా డౌన్లోడ్ చేయండి",
      noCreditCard: "Windows, macOS, Linux ",
      
      // Features
      featuresTitle: "మీ వ్యాపారాన్ని <span class='highlight-text'>నడపడానికి మీకు అవసరమైన ప్రతిదీ</span>",
      featuresSubtitle: "మీ ఆపరేషన్లను సరళీకరించడానికి మరియు అమ్మకాలను పెంచడానికి రూపొందించబడిన శక్తివంతమైన లక్షణాలు",
      
      // Benefits
      benefitsTitle: "ఎందుకు <span class='highlight-text'>మా POS సిస్టమ్</span>ని ఎంచుకోవాలి?",
      benefitsSubtitle: "మీ వ్యాపార కార్యకలాపాలను సమర్థవంతం చేసే మరియు సామర్థ్యాన్ని పెంచే శక్తివంతమైన లక్షణాలు",
      
      // CTA Section
      ctaTitle: "<span class='highlight-text'>మీ వ్యాపారాన్ని మార్చడానికి</span> సిద్ధంగా ఉన్నారా?",
      ctaSubtitle: "మా POS అప్లికేషన్ ఉపయోగించే <strong>{{count}}+ వ్యాపారాలలో</strong> చేరండి. ఈరోజే మీ ప్రయాణాన్ని ప్రారంభించండి!",
      users: "వినియోగదారులు",
      downloads: "డౌన్లోడ్లు",
      rating: "రేటింగ్",
      freeTrial: "30-రోజుల ఉచిత ట్రయల్",
      noCardRequired: "క్రెడిట్ కార్డ్ అవసరం లేదు",
      quickSetup: "5 నిమిషాల్లో సెటప్",
      
      // Features Showcase
      showcaseTitle: "ఎందుకు <span class='highlight-text'>మా POS సిస్టమ్</span>ని ఎంచుకోవాలి?",
      showcaseSubtitle: "మీ వ్యాపార కార్యకలాపాలను సమర్థవంతం చేయడానికి రూపొందించబడిన సమగ్ర లక్షణాలు",
      
      // Industry Solutions
      industryTitle: "పరిశ్రమ-నిర్దిష్ట <span class='highlight-text'>POS పరిష్కారాలు</span>",
      industrySubtitle: "మీ వ్యాపార రకానికి అనుగుణంగా రూపొందించబడిన కస్టమైజ్డ్ సాఫ్ట్వేర్ పరిష్కారాలు",
      industrySolution: "పరిశ్రమ పరిష్కారం",
      
      // Common
      learnMore: "మరింత తెలుసుకోండి",
      free: "ఉచితం",
      tryNow: "ఇప్పుడే ప్రయత్నించండి",
      todaySales: "నేటి అమ్మకాలు",
      newCustomers: "కొత్త కస్టమర్లు",
      products: "ఉత్పత్తులు",
      
      // Benefits Details
      fasterBilling: "వేగవంతమైన బిల్లింగ్",
      fasterBillingDesc: "త్వరిత ఐటమ్ శోధన, ఆటోమేటిక్ లెక్కలు మరియు సీమ్లెస్ ఇన్వాయిస్ జనరేషన్తో చెక్అవుట్ను వేగవంతం చేయండి.",
      inventoryTracking: "రియల్-టైమ్ ఇన్వెంటరీ ట్రాకింగ్",
      inventoryTrackingDesc: "స్టాక్లో ఏముందో ఖచ్చితంగా తెలుసుకోండి, తక్కువ స్టాక్ అలర్ట్లను పొందండి మరియు ఓవర్-ఆర్డరింగ్ లేదా స్టాక్అవుట్లను నివారించండి.",
      salesManagement: "సులభమైన సేల్స్ మేనేజ్మెంట్",
      salesManagementDesc: "దినసరి, వారంవారం మరియు నెలవారీ అమ్మకాలను స్పష్టమైన రిపోర్ట్లతో ట్రాక్ చేసి, తెలివైన వ్యాపార నిర్ణయాలు తీసుకోండి.",
      customerManagement: "కస్టమర్ మేనేజ్మెంట్",
      customerManagementDesc: "కస్టమర్ వివరాలు, కొనుగోలు చరిత్రను సేవ్ చేసి, వ్యక్తిగతీకరించిన డిస్కౌంట్లు లేదా లాయల్టీ రివార్డ్లను అందించండి.",
      multiDeviceSupport: "మల్టీ-డివైస్ సపోర్ట్",
      multiDeviceSupportDesc: "మొబైల్, టాబ్లెట్ లేదా డెస్క్టాప్పై మీ POSని ఉపయోగించండి. మెరుగైన నియంత్రణ కోసం వివిధ అనుమతులతో స్టాఫ్ను జోడించండి.",
      gstBilling: "GST/టాక్స్-రెడీ బిల్లింగ్",
      gstBillingDesc: "GST ఇన్వాయిస్లను జనరేట్ చేయండి, ఆటోమేటిక్గా పన్నులను వర్తింపజేయండి మరియు ఫైలింగ్ కోసం రిపోర్ట్లను డౌన్లోడ్ చేయండి.",
      
      // Features Details
      salesAnalytics: "సేల్స్ అనలిటిక్స్",
      salesAnalyticsDesc: "రియల్-టైమ్ బిజినెస్ ఇన్సైట్స్ మరియు పెర్ఫార్మెన్స్ ట్రాకింగ్",
      inventoryControl: "ఇన్వెంటరీ కంట్రోల్",
      inventoryControlDesc: "ఆటోమేటిక్ అలర్ట్లతో స్మార్ట్ స్టాక్ మేనేజ్మెంట్",
      multiplePayments: "మల్టిపుల్ పేమెంట్స్",
      multiplePaymentsDesc: "అన్ని పేమెంట్ పద్ధతులకు మద్దతు",
      mobileReady: "మొబైల్ రెడీ",
      mobileReadyDesc: "ఎక్కడి నుండైనా మీ వ్యాపారాన్ని యాక్సెస్ చేయండి",
      customerCRM: "కస్టమర్ CRM",
      customerCRMDesc: "స్థిరమైన కస్టమర్ సంబంధాలను నిర్మించండి",
      dataSecurity: "డేటా సెక్యూరిటీ",
      dataSecurityDesc: "ఎంటర్ప్రైజ్-గ్రేడ్ సెక్యూరిటీ మరియు బ్యాకప్",
      
      // Industry Solutions
      manufacturingTitle: "మాన్యుఫాక్చరింగ్ POS సాఫ్ట్వేర్",
      manufacturingDesc: "ప్రొడక్షన్ మరియు ఇండస్ట్రియల్ వ్యాపారాల కోసం రూపొందించబడిన మా మాన్యుఫాక్చరింగ్ POS సాఫ్ట్వేర్తో కస్టమ్ ఆర్డర్లు, డెలివరీ ఛార్జీలు మరియు వేరియంట్ ట్రాకింగ్ను నిర్వహించండి.",
      serviceTitle: "సర్వీస్ ఇండస్ట్రీ POS",
      serviceDesc: "ప్రాజెక్ట్-ఆధారిత ఇన్వాయిస్లను సృష్టించడానికి, అడ్వాన్స్లను నిర్వహించడానికి మరియు పునరావృత క్లయింట్లను ట్రాక్ చేయడానికి మా సర్వీస్ POS సాఫ్ట్వేర్ ఫ్రీలాన్సర్లు మరియు సర్వీస్ ప్రొవైడర్లకు ఆదర్శంగా ఉంటుంది."
    },
    ml: {
      // Navbar
      appName: "POS സിസ്റ്റം",
      home: "ഹോം",
      about: "ഞങ്ങളെക്കുറിച്ച്",
      aboutProduct: "ഉൽപ്പന്നത്തെക്കുറിച്ച്",
      Pricing: "വിലനിർണ്ണയം",
      contact: "ബന്ധപ്പെടുക",
      Download: "ഡൗൺലോഡ്",
      selectLanguage: "ഭാഷ തിരഞ്ഞെടുക്കുക",
      
      // Hero Section
      heroTitle: "<span class='highlight'>സെക്കൻഡുകൾ</span> കൊണ്ട് ബിൽ നിർമ്മിക്കുക, നിങ്ങളുടെ ബിസിനസ്സ് വേഗത്തിൽ വളർത്തുക",
      heroSubtitle: "ഏറ്റവും ശക്തമായ, ഉപയോഗിക്കാൻ എളുപ്പമുള്ള POS സോഫ്റ്റ്വെയർ {{count}}+ ബിസിനസ്സുകൾ വിശ്വസിക്കുന്നു. മണിക്കൂറുകളിൽ അല്ല, മിനിറ്റുകളിൽ പ്രൊഫഷണൽ ബില്ലിംഗ് ആരംഭിക്കുക.",
      downloadFree: "സൗജന്യമായി ഡൗൺലോഡ് ചെയ്യുക",
      noCreditCard: "Windows, macOS, Linux ",
      
      // Features
      featuresTitle: "നിങ്ങളുടെ ബിസിനസ്സ് <span class='highlight-text'>നടത്താൻ നിങ്ങൾക്ക് ആവശ്യമുള്ളതെല്ലാം</span>",
      featuresSubtitle: "നിങ്ങളുടെ പ്രവർത്തനങ്ങൾ ലളിതമാക്കാനും വിൽപ്പന വർദ്ധിപ്പിക്കാനും രൂപകൽപ്പന ചെയ്ത ശക്തമായ സവിശേഷതകൾ",
      
      // Benefits
      benefitsTitle: "എന്തുകൊണ്ട് <span class='highlight-text'>ഞങ്ങളുടെ POS സിസ്റ്റം</span> തിരഞ്ഞെടുക്കണം?",
      benefitsSubtitle: "നിങ്ങളുടെ ബിസിനസ്സ് പ്രവർത്തനങ്ങൾ മികവ്പെടുത്തുന്നതും കാര്യക്ഷമത വർദ്ധിപ്പിക്കുന്നതുമായ ശക്തമായ സവിശേഷതകൾ",
      
      // CTA Section
      ctaTitle: "<span class='highlight-text'>നിങ്ങളുടെ ബിസിനസ്സ് മാറ്റാൻ</span> തയ്യാറാണോ?",
      ctaSubtitle: "ഞങ്ങളുടെ POS അപ്ലിക്കേഷൻ ഉപയോഗിക്കുന്ന <strong>{{count}}+ ബിസിനസ്സുകളിൽ</strong> ചേരുക. ഇന്ന് തന്നെ നിങ്ങളുടെ യാത്ര ആരംഭിക്കുക!",
      users: "ഉപയോക്താക്കൾ",
      downloads: "ഡൗൺലോഡുകൾ",
      rating: "റേറ്റിംഗ്",
      freeTrial: "30-ദിവസ സൗജന്യ ട്രയൽ",
      noCardRequired: "ക്രെഡിറ്റ് കാർഡ് ആവശ്യമില്ല",
      quickSetup: "5 മിനിറ്റിനുള്ളിൽ സജ്ജമാക്കുക",
      
      // Features Showcase
      showcaseTitle: "എന്തുകൊണ്ട് <span class='highlight-text'>ഞങ്ങളുടെ POS സിസ്റ്റം</span> തിരഞ്ഞെടുക്കണം?",
      showcaseSubtitle: "നിങ്ങളുടെ ബിസിനസ്സ് പ്രവർത്തനങ്ങൾ മികവ്പെടുത്താൻ രൂപകൽപ്പന ചെയ്ത സമഗ്രമായ സവിശേഷതകൾ",
      
      // Industry Solutions
      industryTitle: "വ്യവസായ-നിർദ്ദിഷ്ട <span class='highlight-text'>POS പരിഹാരങ്ങൾ</span>",
      industrySubtitle: "നിങ്ങളുടെ ബിസിനസ്സ് തരത്തിനായി രൂപകൽപ്പന ചെയ്ത ഇഷ്ടാനുസൃത സോഫ്റ്റ്വെയർ പരിഹാരങ്ങൾ",
      industrySolution: "വ്യവസായ പരിഹാരം",
      
      // Common
      learnMore: "കൂടുതൽ അറിയുക",
      free: "സൗജന്യം",
      tryNow: "ഇപ്പോൾ പരീക്ഷിക്കുക",
      todaySales: "ഇന്നത്തെ വിൽപ്പന",
      newCustomers: "പുതിയ ഉപഭോക്താക്കൾ",
      products: "ഉൽപ്പന്നങ്ങൾ",
      
      // Benefits Details
      fasterBilling: "വേഗതയേറിയ ബില്ലിംഗ്",
      fasterBillingDesc: "ദ്രുത ഇനം തിരയൽ, ഓട്ടോമാറ്റിക് കണക്കുകൂട്ടലുകൾ, സീംലെസ് ഇൻവോയ്സ് ജനറേഷൻ എന്നിവ ഉപയോഗിച്ച് ചെക്കൗട്ട് വേഗത്തിലാക്കുക.",
      inventoryTracking: "റിയൽ-ടൈം ഇൻവെന്ററി ട്രാക്കിംഗ്",
      inventoryTrackingDesc: "സ്റ്റോക്കിൽ എന്താണുള്ളതെന്ന് കൃത്യമായി അറിയുക, കുറഞ്ഞ സ്റ്റോക്ക് അലേർട്ടുകൾ നേടുക, കൂടുതൽ ഓർഡർ ചെയ്യുന്നത് അല്ലെങ്കിൽ സ്റ്റോക്ക് എടുത്തുപോകുന്നത് ഒഴിവാക്കുക.",
      salesManagement: "എളുപ്പമുള്ള വിൽപ്പന മാനേജ്മെന്റ്",
      salesManagementDesc: "ദൈനംദിന, ആഴ്ചതോറും, മാസംതോറുംയുള്ള വിൽപ്പന ക്ലിയർ റിപ്പോർട്ടുകൾ ഉപയോഗിച്ച് ട്രാക്ക് ചെയ്ത് ബുദ്ധിപൂർവ്വമായ ബിസിനസ്സ് തീരുമാനങ്ങൾ എടുക്കുക.",
      customerManagement: "ഉപഭോക്തൃ മാനേജ്മെന്റ്",
      customerManagementDesc: "ഉപഭോക്തൃ വിശദാംശങ്ങൾ, വാങ്ങൽ ചരിത്രം സംരക്ഷിക്കുക, വ്യക്തിഗത ഡിസ്കൗണ്ടുകൾ അല്ലെങ്കിൽ വിശ്വസ്തത റിവാര്ഡുകൾ വാഗ്ദാനം ചെയ്യുക.",
      multiDeviceSupport: "മൾട്ടി-ഡിവൈസ് സപ്പോർട്ട്",
      multiDeviceSupportDesc: "മൊബൈൽ, ടാബ്ലെറ്റ് അല്ലെങ്കിൽ ഡെസ്ക്ടോപ്പിൽ നിങ്ങളുടെ POS ഉപയോഗിക്കുക. മികച്ച നിയന്ത്രണത്തിനായി വ്യത്യസ്ത അനുമതികളുള്ള സ്റ്റാഫ് ചേർക്കുക.",
      gstBilling: "GST/നികുതി-റെഡി ബില്ലിംഗ്",
      gstBillingDesc: "GST ഇൻവോയ്സുകൾ സൃഷ്ടിക്കുക, ഓട്ടോമാറ്റിക്കായി നികുതികൾ പ്രയോഗിക്കുക, ഫയലിംഗിനായി റിപ്പോർട്ടുകൾ ഡൗൺലോഡ് ചെയ്യുക.",
      
      // Features Details
      salesAnalytics: "വിൽപ്പന അനലിറ്റിക്സ്",
      salesAnalyticsDesc: "റിയൽ-ടൈം ബിസിനസ്സ് ഇൻസൈറ്റുകളും പ്രകടന ട്രാക്കിംഗും",
      inventoryControl: "ഇൻവെന്ററി കൺട്രോൾ",
      inventoryControlDesc: "ഓട്ടോമാറ്റിക് അലേർട്ടുകളുള്ള സ്മാർട്ട് സ്റ്റോക്ക് മാനേജ്മെന്റ്",
      multiplePayments: "മൾട്ടിപ്പിൾ പേയ്മെന്റുകൾ",
      multiplePaymentsDesc: "എല്ലാ പേയ്മെന്റ് രീതികൾക്കും പിന്തുണ",
      mobileReady: "മൊബൈൽ റെഡി",
      mobileReadyDesc: "എവിടെനിന്നും നിങ്ങളുടെ ബിസിനസ്സ് ആക്സസ് ചെയ്യുക",
      customerCRM: "ഉപഭോക്തൃ CRM",
      customerCRMDesc: "സ്ഥിരമായ ഉപഭോക്തൃ ബന്ധങ്ങൾ നിർമ്മിക്കുക",
      dataSecurity: "ഡാറ്റ സുരക്ഷ",
      dataSecurityDesc: "എന്റർപ്രൈസ്-ഗ്രേഡ് സുരക്ഷയും ബാക്കപ്പും",
      
      // Industry Solutions
      manufacturingTitle: "മാനുഫാക്ചറിംഗ് POS സോഫ്റ്റ്വെയർ",
      manufacturingDesc: "പ്രൊഡക്ഷൻ, ഇൻഡസ്ട്രിയൽ ബിസിനസ്സുകൾക്കായി രൂപകൽപ്പന ചെയ്ത ഞങ്ങളുടെ മാനുഫാക്ചറിംഗ് POS സോഫ്റ്റ്വെയർ ഉപയോഗിച്ച് കസ്റ്റം ഓർഡറുകൾ, ഡെലിവറി ചാർജുകൾ, വേരിയന്റ് ട്രാക്കിംഗ് മാനേജ് ചെയ്യുക.",
      serviceTitle: "സർവീസ് ഇൻഡസ്ട്രി POS",
      serviceDesc: "പ്രോജക്റ്റ്-അധിഷ്ഠിത ഇൻവോയ്സുകൾ സൃഷ്ടിക്കുന്നതിന്, അഡ്വാൻസുകൾ മാനേജ് ചെയ്യുന്നതിന്, ആവർത്തിച്ചുള്ള ക്ലയന്റുകൾ ട്രാക്ക് ചെയ്യുന്നതിന് ഞങ്ങളുടെ സർവീസ് POS സോഫ്റ്റ്വെയർ ഫ്രീലാൻസർമാർക്കും സർവീസ് പ്രൊവൈഡർമാർക്കും അനുയോജ്യമാണ്."
    },
    kn: {
      // Navbar
      appName: "POS ವ್ಯವಸ್ಥೆ",
      home: "ಹೋಮ್",
      about: "ನಮ್ಮ ಬಗ್ಗೆ",
      aboutProduct: "ಉತ್ಪನ್ನದ ಬಗ್ಗೆ",
      Pricing: "ಬೆಲೆ ನಿಗದಿ",
      contact: "ಸಂಪರ್ಕಿಸಿ",
      Download: "ಡೌನ್ಲೋಡ್",
      selectLanguage: "ಭಾಷೆ ಆಯ್ಕೆಮಾಡಿ",
      
      // Hero Section
      heroTitle: "<span class='highlight'>ಸೆಕೆಂಡುಗಳಲ್ಲಿ</span> ಬಿಲ್ಲುಗಳನ್ನು ಮಾಡಿ, ನಿಮ್ಮ ವ್ಯವಸಾಯವನ್ನು ವೇಗವಾಗಿ ಬೆಳೆಸಿಕೊಳ್ಳಿ",
      heroSubtitle: "ಅತ್ಯಂತ ಶಕ್ತಿಶಾಲಿ, ಬಳಸಲು ಸುಲಭವಾದ POS ಸಾಫ್ಟ್ವೇರ್ {{count}}+ ವ್ಯವಸಾಯಗಳಿಂದ ನಂಬಲ್ಪಟ್ಟಿದೆ. ಗಂಟೆಗಳಲ್ಲಿ ಅಲ್ಲ, ನಿಮಿಷಗಳಲ್ಲಿ ವೃತ್ತಿಪರ ಬಿಲ್ಲಿಂಗ್ ಪ್ರಾರಂಭಿಸಿ.",
      downloadFree: "ಉಚಿತವಾಗಿ ಡೌನ್ಲೋಡ್ ಮಾಡಿ",
      noCreditCard: "Windows, macOS, Linux ",
      
      // Features
      featuresTitle: "ನಿಮ್ಮ ವ್ಯವಸಾಯವನ್ನು <span class='highlight-text'>ನಡೆಸಲು ನಿಮಗೆ ಬೇಕಾದ ಎಲ್ಲವೂ</span>",
      featuresSubtitle: "ನಿಮ್ಮ ಕಾರ್ಯಾಚರಣೆಗಳನ್ನು ಸರಳಗೊಳಿಸಲು ಮತ್ತು ಮಾರಾಟವನ್ನು ಹೆಚ್ಚಿಸಲು ವಿನ್ಯಾಸಗೊಳಿಸಲಾದ ಶಕ್ತಿಶಾಲಿ ವೈಶಿಷ್ಟ್ಯಗಳು",
      
      // Benefits
      benefitsTitle: "ಏಕೆ <span class='highlight-text'>ನಮ್ಮ POS ವ್ಯವಸ್ಥೆಯನ್ನು</span> ಆರಿಸಬೇಕು?",
      benefitsSubtitle: "ನಿಮ್ಮ ವ್ಯವಸಾಯ ಕಾರ್ಯಾಚರಣೆಗಳನ್ನು ಸುಗಮಗೊಳಿಸುವ ಮತ್ತು ದಕ್ಷತೆಯನ್ನು ಹೆಚ್ಚಿಸುವ ಶಕ್ತಿಶಾಲಿ ವೈಶಿಷ್ಟ್ಯಗಳು",
      
      // CTA Section
      ctaTitle: "<span class='highlight-text'>ನಿಮ್ಮ ವ್ಯವಸಾಯವನ್ನು ರೂಪಾಂತರಿಸಲು</span> ಸಿದ್ಧರಿದ್ದೀರಾ?",
      ctaSubtitle: "ನಮ್ಮ POS ಅಪ್ಲಿಕೇಶನ್ ಬಳಸುವ <strong>{{count}}+ ವ್ಯವಸಾಯಗಳಲ್ಲಿ</strong> ಸೇರಿಕೊಳ್ಳಿ. ಇಂದೇ ನಿಮ್ಮ ಪ್ರಯಾಣವನ್ನು ಪ್ರಾರಂಭಿಸಿ!",
      users: "ಬಳಕೆದಾರರು",
      downloads: "ಡೌನ್ಲೋಡ್ಗಳು",
      rating: "ರೇಟಿಂಗ್",
      freeTrial: "30-ದಿನದ ಉಚಿತ ಟ್ರಯಲ್",
      noCardRequired: "ಕ್ರೆಡಿಟ್ ಕಾರ್ಡ್ ಅಗತ್ಯವಿಲ್ಲ",
      quickSetup: "5 ನಿಮಿಷಗಳಲ್ಲಿ ಸೆಟಪ್",
      
      // Features Showcase
      showcaseTitle: "ಏಕೆ <span class='highlight-text'>ನಮ್ಮ POS ವ್ಯವಸ್ಥೆಯನ್ನು</span> ಆರಿಸಬೇಕು?",
      showcaseSubtitle: "ನಿಮ್ಮ ವ್ಯವಸಾಯ ಕಾರ್ಯಾಚರಣೆಗಳನ್ನು ಸುಗಮಗೊಳಿಸಲು ವಿನ್ಯಾಸಗೊಳಿಸಲಾದ ಸಮಗ್ರ ವೈಶಿಷ್ಟ್ಯಗಳು",
      
      // Industry Solutions
      industryTitle: "ಉದ್ಯಮ-ನಿರ್ದಿಷ್ಟ <span class='highlight-text'>POS ಪರಿಹಾರಗಳು</span>",
      industrySubtitle: "ನಿಮ್ಮ ವ್ಯವಸಾಯ ಪ್ರಕಾರಕ್ಕಾಗಿ ವಿನ್ಯಾಸಗೊಳಿಸಲಾದ ಕಸ್ಟಮೈಜ್ಡ್ ಸಾಫ್ಟ್ವೇರ್ ಪರಿಹಾರಗಳು",
      industrySolution: "ಉದ್ಯಮ ಪರಿಹಾರ",
      
      // Common
      learnMore: "ಹೆಚ್ಚು ತಿಳಿಯಿರಿ",
      free: "ಉಚಿತ",
      tryNow: "ಈಗಲೇ ಪ್ರಯತ್ನಿಸಿ",
      todaySales: "ಇಂದಿನ ಮಾರಾಟ",
      newCustomers: "ಹೊಸ ಗ್ರಾಹಕರು",
      products: "ಉತ್ಪನ್ನಗಳು",
      
      // Benefits Details
      fasterBilling: "ವೇಗವಾದ ಬಿಲ್ಲಿಂಗ್",
      fasterBillingDesc: "ತ್ವರಿತ ಐಟಂ ಹುಡುಕಾಟ, ಸ್ವಯಂಚಾಲಿತ ಲೆಕ್ಕಾಚಾರಗಳು ಮತ್ತು ನಿರರ್ಗಳ ಇನ್ವಾಯ್ಸ್ ಜನರೇಷನ್ ಮೂಲಕ ಚೆಕೌಟ್ ಅನ್ನು ವೇಗವಾಗಿ ಮಾಡಿ.",
      inventoryTracking: "ರಿಯಲ್-ಟೈಮ್ ಇನ್ವೆಂಟರಿ ಟ್ರ್ಯಾಕಿಂಗ್",
      inventoryTrackingDesc: "ಸ್ಟಾಕ್ನಲ್ಲಿ ಏನಿದೆ ಎಂಬುದನ್ನು ನಿಖರವಾಗಿ ತಿಳಿಯಿರಿ, ಕಡಿಮೆ ಸ್ಟಾಕ್ ಎಚ್ಚರಿಕೆಗಳನ್ನು ಪಡೆಯಿರಿ ಮತ್ತು ಅತಿಯಾದ ಆರ್ಡರ್ ಮಾಡುವುದು ಅಥವಾ ಸ್ಟಾಕ್ಔಟ್ ಆಗುವುದನ್ನು ತಪ್ಪಿಸಿ.",
      salesManagement: "ಸುಲಭ ಮಾರಾಟ ನಿರ್ವಹಣೆ",
      salesManagementDesc: "ದೈನಂದಿನ, ಸಾಪ್ತಾಹಿಕ ಮತ್ತು ಮಾಸಿಕ ಮಾರಾಟಗಳನ್ನು ಸ್ಪಷ್ಟ ವರದಿಗಳೊಂದಿಗೆ ಟ್ರ್ಯಾಕ್ ಮಾಡಿ ಮತ್ತು ಚುರುಕಾದ ವ್ಯವಸಾಯ ನಿರ್ಧಾರಗಳನ್ನು ತೆಗೆದುಕೊಳ್ಳಿ.",
      customerManagement: "ಗ್ರಾಹಕ ನಿರ್ವಹಣೆ",
      customerManagementDesc: "ಗ್ರಾಹಕ ವಿವರಗಳು, ಖರೀದಿ ಇತಿಹಾಸವನ್ನು ಸಂಗ್ರಹಿಸಿ ಮತ್ತು ವೈಯಕ್ತಿಕವಾದ ರಿಯಾಯಿತಿಗಳು ಅಥವಾ ನಿಷ್ಠಾ ಬಹುಮಾನಗಳನ್ನು ನೀಡಿ.",
      multiDeviceSupport: "ಮಲ್ಟಿ-ಡಿವೈಸ್ ಸಪೋರ್ಟ್",
      multiDeviceSupportDesc: "ಮೊಬೈಲ್, ಟ್ಯಾಬ್ಲೆಟ್ ಅಥವಾ ಡೆಸ್ಕ್ಟಾಪ್ನಲ್ಲಿ ನಿಮ್ಮ POS ಅನ್ನು ಬಳಸಿ. ಉತ್ತಮ ನಿಯಂತ್ರಣಕ್ಕಾಗಿ ವಿಭಿನ್ನ ಅನುಮತಿಗಳೊಂದಿಗೆ ಸಿಬ್ಬಂದಿಯನ್ನು ಸೇರಿಸಿ.",
      gstBilling: "GST/ತೆರಿಗೆ-ಸಿದ್ಧ ಬಿಲ್ಲಿಂಗ್",
      gstBillingDesc: "GST ಇನ್ವಾಯ್ಸ್ಗಳನ್ನು ಉತ್ಪಾದಿಸಿ, ಸ್ವಯಂಚಾಲಿತವಾಗಿ ತೆರಿಗೆಗಳನ್ನು ಅನ್ವಯಿಸಿ ಮತ್ತು ಫೈಲಿಂಗ್ ಮಾಡಲು ವರದಿಗಳನ್ನು ಡೌನ್ಲೋಡ್ ಮಾಡಿ.",
      
      // Features Details
      salesAnalytics: "ಮಾರಾಟ ವಿಶ್ಲೇಷಣೆ",
      salesAnalyticsDesc: "ರಿಯಲ್-ಟೈಮ್ ವ್ಯವಸಾಯ ಒಳನೋಟಗಳು ಮತ್ತು ಕಾರ್ಯಕ್ಷಮತೆ ಟ್ರ್ಯಾಕಿಂಗ್",
      inventoryControl: "ಇನ್ವೆಂಟರಿ ಕಂಟ್ರೋಲ್",
      inventoryControlDesc: "ಸ್ವಯಂಚಾಲಿತ ಎಚ್ಚರಿಕೆಗಳೊಂದಿಗೆ ಸ್ಮಾರ್ಟ್ ಸ್ಟಾಕ್ ನಿರ್ವಹಣೆ",
      multiplePayments: "ಬಹು ಪಾವತಿ ವಿಧಾನಗಳು",
      multiplePaymentsDesc: "ಎಲ್ಲಾ ಪಾವತಿ ವಿಧಾನಗಳಿಗೆ ಬೆಂಬಲ",
      mobileReady: "ಮೊಬೈಲ್ ರೆಡಿ",
      mobileReadyDesc: "ಎಲ್ಲಿಂದಾದರೂ ನಿಮ್ಮ ವ್ಯವಸಾಯವನ್ನು ಪ್ರವೇಶಿಸಿ",
      customerCRM: "ಗ್ರಾಹಕ CRM",
      customerCRMDesc: "ಸ್ಥಿರ ಗ್ರಾಹಕ ಸಂಬಂಧಗಳನ್ನು ನಿರ್ಮಿಸಿ",
      dataSecurity: "ಡೇಟಾ ಸುರಕ್ಷತೆ",
      dataSecurityDesc: "ಎಂಟರ್ಪ್ರೈಸ್-ಗ್ರೇಡ್ ಸುರಕ್ಷತೆ ಮತ್ತು ಬ್ಯಾಕಪ್",
      
      // Industry Solutions
      manufacturingTitle: "ತಯಾರಿಕಾ POS ಸಾಫ್ಟ್ವೇರ್",
      manufacturingDesc: "ಉತ್ಪಾದನೆ ಮತ್ತು ಕೈಗಾರಿಕಾ ವ್ಯವಸಾಯಗಳಿಗಾಗಿ ವಿನ್ಯಾಸಗೊಳಿಸಲಾದ ನಮ್ಮ ತಯಾರಿಕಾ POS ಸಾಫ್ಟ್ವೇರ್ನೊಂದಿಗೆ ಕಸ್ಟಮ್ ಆರ್ಡರ್ಗಳು, ಡೆಲಿವರಿ ಚಾರ್ಜ್ಗಳು ಮತ್ತು ವೇರಿಯಂಟ್ ಟ್ರ್ಯಾಕಿಂಗ್ ಅನ್ನು ನಿರ್ವಹಿಸಿ.",
      serviceTitle: "ಸೇವಾ ಉದ್ಯಮ POS",
      serviceDesc: "ಪ್ರಾಜೆಕ್ಟ್-ಆಧಾರಿತ ಇನ್ವಾಯ್ಸ್ಗಳನ್ನು ರಚಿಸಲು, ಮುಂಗಡಗಳನ್ನು ನಿರ್ವಹಿಸಲು ಮತ್ತು ಪುನರಾವರ್ತಿತ ಗ್ರಾಹಕರನ್ನು ಟ್ರ್ಯಾಕ್ ಮಾಡಲು ನಮ್ಮ ಸೇವಾ POS ಸಾಫ್ಟ್ವೇರ್ ಫ್ರೀಲಾನ್ಸರ್ಗಳು ಮತ್ತು ಸೇವಾ ಪೂರೈಕೆದಾರರಿಗೆ ಆದರ್ಶವಾಗಿದೆ."
    }
  };

  // Initialize language
  useEffect(() => {
    const savedLanguage = localStorage.getItem('preferredLanguage') || 'en';
    setLanguage(savedLanguage);
    setTranslations(translationData[savedLanguage] || translationData.en);
    
    // Update HTML lang attribute
    document.documentElement.lang = savedLanguage;
  }, []);

  const changeLanguage = (langCode) => {
    setLanguage(langCode);
    setTranslations(translationData[langCode] || translationData.en);
    localStorage.setItem('preferredLanguage', langCode);
    
    // Update HTML lang attribute
    document.documentElement.lang = langCode;
    
    // Dispatch event for other components
    window.dispatchEvent(new CustomEvent('languageChanged', {
      detail: { language: langCode }
    }));
  };

  // Helper function to get translated text with variables
  const t = (key, variables = {}) => {
    let text = translations[key] || translationData.en[key] || key;
    
    // Replace variables
    Object.keys(variables).forEach(variable => {
      text = text.replace(`{{${variable}}}`, variables[variable]);
    });
    
    return text;
  };

  const value = {
    language,
    languages: Object.values(languages),
    changeLanguage,
    t,
    currentLanguage: languages[language]
  };

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
};