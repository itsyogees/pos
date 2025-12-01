"use client";
import { useState } from "react";
import { FaEnvelope, FaPhone, FaMapMarkerAlt, FaPaperPlane, FaCheckCircle, FaSpinner } from "react-icons/fa";
import { useLanguage } from "../../contexts/LanguageContext";
import { useToast } from "../../contexts/ToastContext";
import "./Contact.scss";

export default function Contact() {
  const { t, language } = useLanguage();
  const { showToast } = useToast();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: ""
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus(null);

    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitStatus("success");
      setFormData({
        name: "",
        email: "",
        phone: "",
        subject: "",
        message: ""
      });
      
      showToast(
        language === 'ta' ? "செய்தி வெற்றிகரமாக அனுப்பப்பட்டது!" :
        language === 'te' ? "సందేశం విజయవంతంగా పంపబడింది!" :
        language === 'ml' ? "സന്ദേശം വിജയകരമായി അയച്ചു!" :
        language === 'kn' ? "ಸಂದೇಶವನ್ನು ಯಶಸ್ವಿಯಾಗಿ ಕಳುಹಿಸಲಾಗಿದೆ!" :
        language === 'hi' ? "संदेश सफलतापूर्वक भेजा गया!" :
        "Message sent successfully!",
        "success"
      );
      
      // Reset status after 5 seconds
      setTimeout(() => {
        setSubmitStatus(null);
      }, 5000);
    }, 1500);
  };

  const contactInfo = {
    email: "contact@posapp.com",
    phone: "+91 98765 43210",
    address: language === 'ta' ? "சென்னை, தமிழ்நாடு, இந்தியா" :
            language === 'te' ? "హైదరాబాద్, తెలంగాణ, భారతదేశం" :
            language === 'ml' ? "കൊച്ചി, കേരളം, ഇന്ത്യ" :
            language === 'kn' ? "ಬೆಂಗಳೂರು, ಕರ್ನಾಟಕ, ಭಾರತ" :
            language === 'hi' ? "मुंबई, महाराष्ट्र, भारत" :
            "Mumbai, Maharashtra, India"
  };

  return (
    <div className="contact-wrapper">
      {/* Hero Section */}
      <section className="contact-hero">
        <div className="container">
          <div className="hero-content">
            <h1>
              {language === 'ta' ? "எங்களைத் தொடர்பு கொள்ளுங்கள்" :
               language === 'te' ? "మమ్మల్ని సంప్రదించండి" :
               language === 'ml' ? "ഞങ്ങളെ ബന്ധപ്പെടുക" :
               language === 'kn' ? "ನಮ್ಮನ್ನು ಸಂಪರ್ಕಿಸಿ" :
               language === 'hi' ? "हमसे संपर्क करें" :
               "Get In Touch"}
            </h1>
            <p>
              {language === 'ta' ? "எங்களுக்கு ஒரு செய்தியை அனுப்பவும், நாங்கள் விரைவில் உங்களுக்கு பதிலளிப்போம்" :
               language === 'te' ? "మాకు సందేశం పంపండి, మేము త్వరలో మీకు ప్రతిస్పందిస్తాము" :
               language === 'ml' ? "ഞങ്ങൾക്ക് ഒരു സന്ദേശം അയയ്ക്കുക, ഞങ്ങൾ വേഗത്തിൽ നിങ്ങൾക്ക് പ്രതികരിക്കും" :
               language === 'kn' ? "ನಮಗೆ ಸಂದೇಶವನ್ನು ಕಳುಹಿಸಿ, ನಾವು ಬೇಗನೆ ನಿಮಗೆ ಪ್ರತಿಕ್ರಿಯಿಸುತ್ತೇವೆ" :
               language === 'hi' ? "हमें एक संदेश भेजें, हम जल्द ही आपको जवाब देंगे" :
               "Send us a message, and we'll get back to you soon"}
            </p>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="contact-section">
        <div className="container">
          <div className="contact-grid">
            {/* Contact Form */}
            <div className="contact-form-container">
              <h2>
                {language === 'ta' ? "செய்தி அனுப்பவும்" :
                 language === 'te' ? "సందేశం పంపండి" :
                 language === 'ml' ? "സന്ദേശം അയയ്ക്കുക" :
                 language === 'kn' ? "ಸಂದೇಶ ಕಳುಹಿಸಿ" :
                 language === 'hi' ? "संदेश भेजें" :
                 "Send Message"}
              </h2>
              
              {submitStatus === "success" && (
                <div className="success-message">
                  <FaCheckCircle className="success-icon" />
                  <span>
                    {language === 'ta' ? "செய்தி வெற்றிகரமாக அனுப்பப்பட்டது!" :
                     language === 'te' ? "సందేశం విజయవంతంగా పంపబడింది!" :
                     language === 'ml' ? "സന്ദേശം വിജയകരമായി അയച്ചു!" :
                     language === 'kn' ? "ಸಂದೇಶವನ್ನು ಯಶಸ್ವಿಯಾಗಿ ಕಳುಹಿಸಲಾಗಿದೆ!" :
                     language === 'hi' ? "संदेश सफलतापूर्वक भेजा गया!" :
                     "Message sent successfully!"}
                  </span>
                </div>
              )}

              <form onSubmit={handleSubmit} className="contact-form">
                <div className="form-group">
                  <label htmlFor="name">
                    {language === 'ta' ? "பெயர்" :
                     language === 'te' ? "పేరు" :
                     language === 'ml' ? "പേര്" :
                     language === 'kn' ? "ಹೆಸರು" :
                     language === 'hi' ? "नाम" :
                     "Name"} *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    placeholder={language === 'ta' ? "உங்கள் பெயரை உள்ளிடவும்" :
                                 language === 'te' ? "మీ పేరును నమోదు చేయండి" :
                                 language === 'ml' ? "നിങ്ങളുടെ പേര് നൽകുക" :
                                 language === 'kn' ? "ನಿಮ್ಮ ಹೆಸರನ್ನು ನಮೂದಿಸಿ" :
                                 language === 'hi' ? "अपना नाम दर्ज करें" :
                                 "Enter your name"}
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="email">
                    {language === 'ta' ? "மின்னஞ்சல்" :
                     language === 'te' ? "ఇమెయిల్" :
                     language === 'ml' ? "ഇമെയിൽ" :
                     language === 'kn' ? "ಇಮೇಲ್" :
                     language === 'hi' ? "ईमेल" :
                     "Email"} *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    placeholder={language === 'ta' ? "உங்கள் மின்னஞ்சலை உள்ளிடவும்" :
                                 language === 'te' ? "మీ ఇమెయిల్‌ను నమోదు చేయండి" :
                                 language === 'ml' ? "നിങ്ങളുടെ ഇമെയിൽ നൽകുക" :
                                 language === 'kn' ? "ನಿಮ್ಮ ಇಮೇಲ್ ನಮೂದಿಸಿ" :
                                 language === 'hi' ? "अपना ईमेल दर्ज करें" :
                                 "Enter your email"}
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="phone">
                    {language === 'ta' ? "தொலைபேசி" :
                     language === 'te' ? "ఫోన్" :
                     language === 'ml' ? "ഫോൺ" :
                     language === 'kn' ? "ಫೋನ್" :
                     language === 'hi' ? "फोन" :
                     "Phone"}
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder={language === 'ta' ? "உங்கள் தொலைபேசி எண்" :
                                 language === 'te' ? "మీ ఫోన్ నంబర్" :
                                 language === 'ml' ? "നിങ്ങളുടെ ഫോൺ നമ്പർ" :
                                 language === 'kn' ? "ನಿಮ್ಮ ಫೋನ್ ಸಂಖ್ಯೆ" :
                                 language === 'hi' ? "आपका फोन नंबर" :
                                 "Your phone number"}
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="subject">
                    {language === 'ta' ? "விஷயம்" :
                     language === 'te' ? "విషయం" :
                     language === 'ml' ? "വിഷയം" :
                     language === 'kn' ? "ವಿಷಯ" :
                     language === 'hi' ? "विषय" :
                     "Subject"} *
                  </label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                    placeholder={language === 'ta' ? "விஷயத்தை உள்ளிடவும்" :
                                 language === 'te' ? "విషయాన్ని నమోదు చేయండి" :
                                 language === 'ml' ? "വിഷയം നൽകുക" :
                                 language === 'kn' ? "ವಿಷಯವನ್ನು ನಮೂದಿಸಿ" :
                                 language === 'hi' ? "विषय दर्ज करें" :
                                 "Enter subject"}
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="message">
                    {language === 'ta' ? "செய்தி" :
                     language === 'te' ? "సందేశం" :
                     language === 'ml' ? "സന്ദേശം" :
                     language === 'kn' ? "ಸಂದೇಶ" :
                     language === 'hi' ? "संदेश" :
                     "Message"} *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows="6"
                    placeholder={language === 'ta' ? "உங்கள் செய்தியை இங்கே எழுதவும்" :
                                 language === 'te' ? "మీ సందేశాన్ని ఇక్కడ వ్రాయండి" :
                                 language === 'ml' ? "നിങ്ങളുടെ സന്ദേശം ഇവിടെ എഴുതുക" :
                                 language === 'kn' ? "ನಿಮ್ಮ ಸಂದೇಶವನ್ನು ಇಲ್ಲಿ ಬರೆಯಿರಿ" :
                                 language === 'hi' ? "अपना संदेश यहाँ लिखें" :
                                 "Write your message here"}
                  ></textarea>
                </div>

                <button 
                  type="submit" 
                  className="submit-btn"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? (
                    <>
                      <FaSpinner className="spinner" />
                      <span>
                        {language === 'ta' ? "அனுப்புகிறது..." :
                         language === 'te' ? "పంపుతోంది..." :
                         language === 'ml' ? "അയയ്ക്കുന്നു..." :
                         language === 'kn' ? "ಕಳುಹಿಸಲಾಗುತ್ತಿದೆ..." :
                         language === 'hi' ? "भेजा जा रहा है..." :
                         "Sending..."}
                      </span>
                    </>
                  ) : (
                    <>
                      <FaPaperPlane />
                      <span>
                        {language === 'ta' ? "செய்தியை அனுப்பவும்" :
                         language === 'te' ? "సందేశం పంపండి" :
                         language === 'ml' ? "സന്ദേശം അയയ്ക്കുക" :
                         language === 'kn' ? "ಸಂದೇಶ ಕಳುಹಿಸಿ" :
                         language === 'hi' ? "संदेश भेजें" :
                         "Send Message"}
                      </span>
                    </>
                  )}
                </button>
              </form>
            </div>

            {/* Contact Info */}
            <div className="contact-info-container">
              <h2>
                {language === 'ta' ? "தொடர்பு தகவல்" :
                 language === 'te' ? "సంప్రదింపు సమాచారం" :
                 language === 'ml' ? "ബന്ധപ്പെടൽ വിവരങ്ങൾ" :
                 language === 'kn' ? "ಸಂಪರ್ಕ ಮಾಹಿತಿ" :
                 language === 'hi' ? "संपर्क जानकारी" :
                 "Contact Information"}
              </h2>

              <div className="contact-info-cards">
                <div className="info-card">
                  <div className="info-icon">
                    <FaEnvelope />
                  </div>
                  <div className="info-content">
                    <h3>
                      {language === 'ta' ? "மின்னஞ்சல்" :
                       language === 'te' ? "ఇమెయిల్" :
                       language === 'ml' ? "ഇമെയിൽ" :
                       language === 'kn' ? "ಇಮೇಲ್" :
                       language === 'hi' ? "ईमेल" :
                       "Email"}
                    </h3>
                    <a href={`mailto:${contactInfo.email}`}>{contactInfo.email}</a>
                  </div>
                </div>

                <div className="info-card">
                  <div className="info-icon">
                    <FaPhone />
                  </div>
                  <div className="info-content">
                    <h3>
                      {language === 'ta' ? "தொலைபேசி" :
                       language === 'te' ? "ఫోన్" :
                       language === 'ml' ? "ഫോൺ" :
                       language === 'kn' ? "ಫೋನ್" :
                       language === 'hi' ? "फोन" :
                       "Phone"}
                    </h3>
                    <a href={`tel:${contactInfo.phone.replace(/\s/g, '')}`}>{contactInfo.phone}</a>
                  </div>
                </div>

                <div className="info-card">
                  <div className="info-icon">
                    <FaMapMarkerAlt />
                  </div>
                  <div className="info-content">
                    <h3>
                      {language === 'ta' ? "முகவரி" :
                       language === 'te' ? "చిరునామా" :
                       language === 'ml' ? "വിലാസം" :
                       language === 'kn' ? "ವಿಳಾಸ" :
                       language === 'hi' ? "पता" :
                       "Address"}
                    </h3>
                    <p>{contactInfo.address}</p>
                  </div>
                </div>
              </div>

              <div className="contact-hours">
                <h3>
                  {language === 'ta' ? "வேலை நேரம்" :
                   language === 'te' ? "పని గంటలు" :
                   language === 'ml' ? "പ്രവൃത്തി സമയം" :
                   language === 'kn' ? "ಕೆಲಸದ ಸಮಯ" :
                   language === 'hi' ? "कार्य समय" :
                   "Business Hours"}
                </h3>
                <p>
                  {language === 'ta' ? "திங்கள் - வெள்ளி: 9:00 AM - 6:00 PM" :
                   language === 'te' ? "సోమవారం - శుక్రవారం: 9:00 AM - 6:00 PM" :
                   language === 'ml' ? "തിങ്കൾ - വെള്ളി: 9:00 AM - 6:00 PM" :
                   language === 'kn' ? "ಸೋಮವಾರ - ಶುಕ್ರವಾರ: 9:00 AM - 6:00 PM" :
                   language === 'hi' ? "सोमवार - शुक्रवार: 9:00 AM - 6:00 PM" :
                   "Monday - Friday: 9:00 AM - 6:00 PM"}
                </p>
                <p>
                  {language === 'ta' ? "சனி - ஞாயிறு: மூடப்பட்டது" :
                   language === 'te' ? "శనివారం - ఆదివారం: మూసివేయబడింది" :
                   language === 'ml' ? "ശനി - ഞായർ: അടച്ചിരിക്കുന്നു" :
                   language === 'kn' ? "ಶನಿವಾರ - ಭಾನುವಾರ: ಮುಚ್ಚಲಾಗಿದೆ" :
                   language === 'hi' ? "शनिवार - रविवार: बंद" :
                   "Saturday - Sunday: Closed"}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
