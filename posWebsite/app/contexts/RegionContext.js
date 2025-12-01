"use client";
import React, { createContext, useContext, useState, useEffect } from 'react';

const RegionContext = createContext();

export const useRegion = () => {
  const context = useContext(RegionContext);
  if (!context) {
    throw new Error('useRegion must be used within a RegionProvider');
  }
  return context;
};

// Country and Region Data
export const countries = {
  IN: {
    code: 'IN',
    name: 'India',
    flag: '🇮🇳',
    currency: {
      code: 'INR',
      symbol: '₹',
      name: 'Indian Rupee'
    },
    locale: 'en-IN',
    taxSystem: 'GST',
    dateFormat: 'DD/MM/YYYY',
    timeFormat: '12h',
    numberFormat: {
      decimalSeparator: '.',
      thousandSeparator: ',',
      decimalPlaces: 2
    },
    phoneFormat: '+91',
    addressFormat: {
      street: true,
      city: true,
      state: true,
      postalCode: true,
      country: true
    },
    languages: ['en', 'hi', 'ta', 'te', 'ml', 'kn'],
    defaultLanguage: 'en'
  },
  US: {
    code: 'US',
    name: 'United States',
    flag: '🇺🇸',
    currency: {
      code: 'USD',
      symbol: '$',
      name: 'US Dollar'
    },
    locale: 'en-US',
    taxSystem: 'Sales Tax',
    dateFormat: 'MM/DD/YYYY',
    timeFormat: '12h',
    numberFormat: {
      decimalSeparator: '.',
      thousandSeparator: ',',
      decimalPlaces: 2
    },
    phoneFormat: '+1',
    addressFormat: {
      street: true,
      city: true,
      state: true,
      postalCode: true,
      country: true
    },
    languages: ['en'],
    defaultLanguage: 'en'
  },
  GB: {
    code: 'GB',
    name: 'United Kingdom',
    flag: '🇬🇧',
    currency: {
      code: 'GBP',
      symbol: '£',
      name: 'British Pound'
    },
    locale: 'en-GB',
    taxSystem: 'VAT',
    dateFormat: 'DD/MM/YYYY',
    timeFormat: '24h',
    numberFormat: {
      decimalSeparator: '.',
      thousandSeparator: ',',
      decimalPlaces: 2
    },
    phoneFormat: '+44',
    addressFormat: {
      street: true,
      city: true,
      county: true,
      postalCode: true,
      country: true
    },
    languages: ['en'],
    defaultLanguage: 'en'
  },
  DE: {
    code: 'DE',
    name: 'Germany',
    flag: '🇩🇪',
    currency: {
      code: 'EUR',
      symbol: '€',
      name: 'Euro'
    },
    locale: 'de-DE',
    taxSystem: 'VAT',
    dateFormat: 'DD.MM.YYYY',
    timeFormat: '24h',
    numberFormat: {
      decimalSeparator: ',',
      thousandSeparator: '.',
      decimalPlaces: 2
    },
    phoneFormat: '+49',
    addressFormat: {
      street: true,
      city: true,
      postalCode: true,
      country: true
    },
    languages: ['de', 'en'],
    defaultLanguage: 'de'
  },
  FR: {
    code: 'FR',
    name: 'France',
    flag: '🇫🇷',
    currency: {
      code: 'EUR',
      symbol: '€',
      name: 'Euro'
    },
    locale: 'fr-FR',
    taxSystem: 'VAT',
    dateFormat: 'DD/MM/YYYY',
    timeFormat: '24h',
    numberFormat: {
      decimalSeparator: ',',
      thousandSeparator: ' ',
      decimalPlaces: 2
    },
    phoneFormat: '+33',
    addressFormat: {
      street: true,
      city: true,
      postalCode: true,
      country: true
    },
    languages: ['fr', 'en'],
    defaultLanguage: 'fr'
  },
  AU: {
    code: 'AU',
    name: 'Australia',
    flag: '🇦🇺',
    currency: {
      code: 'AUD',
      symbol: 'A$',
      name: 'Australian Dollar'
    },
    locale: 'en-AU',
    taxSystem: 'GST',
    dateFormat: 'DD/MM/YYYY',
    timeFormat: '12h',
    numberFormat: {
      decimalSeparator: '.',
      thousandSeparator: ',',
      decimalPlaces: 2
    },
    phoneFormat: '+61',
    addressFormat: {
      street: true,
      city: true,
      state: true,
      postalCode: true,
      country: true
    },
    languages: ['en'],
    defaultLanguage: 'en'
  },
  CA: {
    code: 'CA',
    name: 'Canada',
    flag: '🇨🇦',
    currency: {
      code: 'CAD',
      symbol: 'C$',
      name: 'Canadian Dollar'
    },
    locale: 'en-CA',
    taxSystem: 'GST/HST',
    dateFormat: 'YYYY-MM-DD',
    timeFormat: '12h',
    numberFormat: {
      decimalSeparator: '.',
      thousandSeparator: ',',
      decimalPlaces: 2
    },
    phoneFormat: '+1',
    addressFormat: {
      street: true,
      city: true,
      province: true,
      postalCode: true,
      country: true
    },
    languages: ['en', 'fr'],
    defaultLanguage: 'en'
  },
  SG: {
    code: 'SG',
    name: 'Singapore',
    flag: '🇸🇬',
    currency: {
      code: 'SGD',
      symbol: 'S$',
      name: 'Singapore Dollar'
    },
    locale: 'en-SG',
    taxSystem: 'GST',
    dateFormat: 'DD/MM/YYYY',
    timeFormat: '12h',
    numberFormat: {
      decimalSeparator: '.',
      thousandSeparator: ',',
      decimalPlaces: 2
    },
    phoneFormat: '+65',
    addressFormat: {
      street: true,
      city: true,
      postalCode: true,
      country: true
    },
    languages: ['en', 'zh', 'ms', 'ta'],
    defaultLanguage: 'en'
  },
  AE: {
    code: 'AE',
    name: 'United Arab Emirates',
    flag: '🇦🇪',
    currency: {
      code: 'AED',
      symbol: 'د.إ',
      name: 'UAE Dirham'
    },
    locale: 'ar-AE',
    taxSystem: 'VAT',
    dateFormat: 'DD/MM/YYYY',
    timeFormat: '12h',
    numberFormat: {
      decimalSeparator: '.',
      thousandSeparator: ',',
      decimalPlaces: 2
    },
    phoneFormat: '+971',
    addressFormat: {
      street: true,
      city: true,
      emirate: true,
      postalCode: false,
      country: true
    },
    languages: ['ar', 'en'],
    defaultLanguage: 'ar'
  },
  SA: {
    code: 'SA',
    name: 'Saudi Arabia',
    flag: '🇸🇦',
    currency: {
      code: 'SAR',
      symbol: '﷼',
      name: 'Saudi Riyal'
    },
    locale: 'ar-SA',
    taxSystem: 'VAT',
    dateFormat: 'DD/MM/YYYY',
    timeFormat: '12h',
    numberFormat: {
      decimalSeparator: '.',
      thousandSeparator: ',',
      decimalPlaces: 2
    },
    phoneFormat: '+966',
    addressFormat: {
      street: true,
      city: true,
      province: true,
      postalCode: true,
      country: true
    },
    languages: ['ar', 'en'],
    defaultLanguage: 'ar'
  }
};

// Formatting Utilities
export const formatCurrency = (amount, countryCode = 'IN') => {
  const country = countries[countryCode];
  if (!country) return amount.toString();
  
  const { symbol, code } = country.currency;
  const { decimalSeparator, thousandSeparator, decimalPlaces } = country.numberFormat;
  
  const formatted = parseFloat(amount).toFixed(decimalPlaces);
  const parts = formatted.split('.');
  const integerPart = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, thousandSeparator);
  const decimalPart = parts[1];
  
  return `${symbol}${integerPart}${decimalSeparator}${decimalPart}`;
};

export const formatNumber = (number, countryCode = 'IN') => {
  const country = countries[countryCode];
  if (!country) return number.toString();
  
  const { decimalSeparator, thousandSeparator, decimalPlaces } = country.numberFormat;
  
  const formatted = parseFloat(number).toFixed(decimalPlaces);
  const parts = formatted.split('.');
  const integerPart = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, thousandSeparator);
  const decimalPart = parts[1];
  
  return `${integerPart}${decimalSeparator}${decimalPart}`;
};

export const formatDate = (date, countryCode = 'IN') => {
  const country = countries[countryCode];
  if (!country) return new Date(date).toLocaleDateString();
  
  const d = new Date(date);
  const format = country.dateFormat;
  
  const day = String(d.getDate()).padStart(2, '0');
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const year = d.getFullYear();
  
  return format
    .replace('DD', day)
    .replace('MM', month)
    .replace('YYYY', year);
};

export const formatPhone = (phone, countryCode = 'IN') => {
  const country = countries[countryCode];
  if (!country) return phone;
  
  // Remove any existing country code
  const cleaned = phone.replace(/^\+?\d{1,4}/, '');
  return `${country.phoneFormat} ${cleaned}`;
};

// Country code mapping from IP geolocation APIs to our country codes
const countryCodeMap = {
  'IN': 'IN', 'US': 'US', 'GB': 'GB', 'DE': 'DE', 'FR': 'FR',
  'AU': 'AU', 'CA': 'CA', 'SG': 'SG', 'AE': 'AE', 'SA': 'SA',
  // Fallback mappings for common variations
  'GBR': 'GB', 'USA': 'US', 'IND': 'IN', 'DEU': 'DE', 'FRA': 'FR',
  'AUS': 'AU', 'CAN': 'CA', 'SGP': 'SG', 'ARE': 'AE', 'SAU': 'SA'
};

// Auto-detect country from IP geolocation
const detectCountryFromIP = async () => {
  // Only run on client side
  if (typeof window === 'undefined') return null;

  try {
    // Try multiple free IP geolocation APIs (no API key required)
    const apis = [
      { url: 'https://ipapi.co/json/', parser: (data) => data.country_code },
      { url: 'https://ip-api.com/json/?fields=status,message,countryCode', parser: (data) => data.countryCode },
      { url: 'https://api.country.is/', parser: (data) => data.country }
    ];

    for (const api of apis) {
      try {
        // Create abort controller for timeout
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), 3000);

        const response = await fetch(api.url, {
          method: 'GET',
          headers: {
            'Accept': 'application/json',
          },
          signal: controller.signal
        });

        clearTimeout(timeoutId);

        if (!response.ok) continue;

        const data = await response.json();
        const countryCode = api.parser(data);

        // Map to our country code
        if (countryCode) {
          const mappedCode = countryCodeMap[countryCode.toUpperCase()] || countryCode.toUpperCase();
          if (countries[mappedCode]) {
            return mappedCode;
          }
        }
      } catch (error) {
        // Continue to next API if this one fails
        if (error.name !== 'AbortError') {
          console.log(`IP detection API failed: ${api.url}`, error);
        }
        continue;
      }
    }
  } catch (error) {
    console.log('IP geolocation detection failed:', error);
  }
  
  return null;
};

// Detect country from browser locale
const detectCountryFromBrowser = () => {
  try {
    const browserLocale = navigator.language || navigator.userLanguage || 'en';
    
    // Try exact locale match first
    let detectedCountry = Object.values(countries).find(
      c => c.locale.toLowerCase() === browserLocale.toLowerCase()
    );
    
    // Try language code match
    if (!detectedCountry) {
      const langCode = browserLocale.split('-')[0].toLowerCase();
      detectedCountry = Object.values(countries).find(
        c => c.locale.split('-')[0].toLowerCase() === langCode
      );
    }
    
    // Try timezone-based detection
    if (!detectedCountry) {
      const timezone = Intl.DateTimeFormat().resolvedOptions().timeZone;
      const timezoneCountryMap = {
        'Asia/Kolkata': 'IN',
        'America/New_York': 'US',
        'America/Los_Angeles': 'US',
        'Europe/London': 'GB',
        'Europe/Berlin': 'DE',
        'Europe/Paris': 'FR',
        'Australia/Sydney': 'AU',
        'America/Toronto': 'CA',
        'Asia/Singapore': 'SG',
        'Asia/Dubai': 'AE',
        'Asia/Riyadh': 'SA'
      };
      
      const tzCountry = timezoneCountryMap[timezone];
      if (tzCountry && countries[tzCountry]) {
        detectedCountry = countries[tzCountry];
      }
    }
    
    return detectedCountry ? detectedCountry.code : null;
  } catch (error) {
    console.log('Browser detection failed:', error);
    return null;
  }
};

export const RegionProvider = ({ children }) => {
  const [region, setRegion] = useState('IN');
  const [country, setCountry] = useState(countries.IN);
  const [isDetecting, setIsDetecting] = useState(true);

  // Initialize region with automatic detection
  useEffect(() => {
    // Only run on client side
    if (typeof window === 'undefined') return;

    const initializeRegion = async () => {
      try {
        // Check if user has manually selected a region
        const savedRegion = localStorage.getItem('preferredRegion');
        const hasManualSelection = localStorage.getItem('regionManuallySet') === 'true';
        
        if (hasManualSelection && savedRegion && countries[savedRegion]) {
          // User has manually selected, use their preference
          setRegion(savedRegion);
          setCountry(countries[savedRegion]);
          setIsDetecting(false);
          if (document.documentElement) {
            document.documentElement.lang = countries[savedRegion].locale;
          }
          return;
        }

        // Auto-detect country
        setIsDetecting(true);
        
        // Try IP geolocation first (most accurate)
        let detectedCode = await detectCountryFromIP();
        
        // Fallback to browser locale detection
        if (!detectedCode) {
          detectedCode = detectCountryFromBrowser();
        }
        
        // Use detected country or default to India
        const finalCode = detectedCode && countries[detectedCode] ? detectedCode : 'IN';
        
        setRegion(finalCode);
        setCountry(countries[finalCode]);
        setIsDetecting(false);
        
        // Save auto-detected region (but mark it as auto, not manual)
        if (!hasManualSelection) {
          localStorage.setItem('preferredRegion', finalCode);
          localStorage.setItem('regionManuallySet', 'false');
        }
        
        // Update HTML lang attribute
        if (document.documentElement) {
          document.documentElement.lang = countries[finalCode].locale;
        }
        
        // Dispatch event
        if (typeof window !== 'undefined') {
          window.dispatchEvent(new CustomEvent('regionChanged', {
            detail: { region: finalCode, country: countries[finalCode], autoDetected: true }
          }));
        }
      } catch (error) {
        console.error('Error initializing region:', error);
        // Fallback to default
        setRegion('IN');
        setCountry(countries.IN);
        setIsDetecting(false);
        if (document.documentElement) {
          document.documentElement.lang = countries.IN.locale;
        }
      }
    };

    initializeRegion();
  }, []);

  const changeRegion = (countryCode) => {
    if (countries[countryCode]) {
      setRegion(countryCode);
      setCountry(countries[countryCode]);
      localStorage.setItem('preferredRegion', countryCode);
      localStorage.setItem('regionManuallySet', 'true'); // Mark as manually set
      
      // Update HTML lang attribute
      document.documentElement.lang = countries[countryCode].locale;
      
      // Dispatch event for other components
      window.dispatchEvent(new CustomEvent('regionChanged', {
        detail: { region: countryCode, country: countries[countryCode], autoDetected: false }
      }));
    }
  };

  // Formatting functions with current region
  const formatCurrencyLocal = (amount) => formatCurrency(amount, region);
  const formatNumberLocal = (number) => formatNumber(number, region);
  const formatDateLocal = (date) => formatDate(date, region);
  const formatPhoneLocal = (phone) => formatPhone(phone, region);

  const value = {
    region,
    country,
    countries: Object.values(countries),
    isDetecting,
    changeRegion,
    formatCurrency: formatCurrencyLocal,
    formatNumber: formatNumberLocal,
    formatDate: formatDateLocal,
    formatPhone: formatPhoneLocal,
    // Direct access to formatting functions with custom country
    formatCurrencyFor: formatCurrency,
    formatNumberFor: formatNumber,
    formatDateFor: formatDate,
    formatPhoneFor: formatPhone
  };

  return (
    <RegionContext.Provider value={value}>
      {children}
    </RegionContext.Provider>
  );
};

