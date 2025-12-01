# Multi-Country and Multi-Region Support Guide

## Overview
The application now supports multiple countries and regions with automatic formatting for currency, dates, numbers, and phone numbers based on the selected region.

## Features

### 1. **Region Context** (`RegionContext.js`)
- Manages country/region selection
- Provides formatting utilities
- Stores regional preferences in localStorage
- **Automatic country detection** using:
  - IP geolocation (primary method - most accurate)
  - Browser locale detection (fallback)
  - Timezone-based detection (fallback)
  - Defaults to India if detection fails

### 2. **Supported Countries**
- 🇮🇳 India (IN) - INR, GST
- 🇺🇸 United States (US) - USD, Sales Tax
- 🇬🇧 United Kingdom (GB) - GBP, VAT
- 🇩🇪 Germany (DE) - EUR, VAT
- 🇫🇷 France (FR) - EUR, VAT
- 🇦🇺 Australia (AU) - AUD, GST
- 🇨🇦 Canada (CA) - CAD, GST/HST
- 🇸🇬 Singapore (SG) - SGD, GST
- 🇦🇪 UAE (AE) - AED, VAT
- 🇸🇦 Saudi Arabia (SA) - SAR, VAT

### 3. **Regional Settings Per Country**
- **Currency**: Code, symbol, name
- **Tax System**: GST, VAT, Sales Tax, etc.
- **Date Format**: DD/MM/YYYY, MM/DD/YYYY, etc.
- **Time Format**: 12h or 24h
- **Number Format**: Decimal/thousand separators
- **Phone Format**: Country code prefix
- **Address Format**: Region-specific fields
- **Languages**: Available languages per country

## Automatic Country Detection

The system automatically detects the user's country when they first visit:

1. **IP Geolocation** (Primary) - Uses free APIs to detect country from IP address
   - Tries multiple APIs for reliability
   - Falls back to next method if one fails
   
2. **Browser Locale** (Fallback) - Detects from browser language settings
   
3. **Timezone Detection** (Fallback) - Uses timezone to infer country
   
4. **Default** - Falls back to India (IN) if all detection methods fail

**Note**: Once a user manually selects a country, that preference is saved and auto-detection is disabled for that user.

## Usage

### In Components

```javascript
import { useRegion } from "../../contexts/RegionContext";

function MyComponent() {
  const { 
    region,           // Current region code (e.g., 'IN')
    country,          // Full country object
    isDetecting,      // Boolean: true while detecting country
    changeRegion,     // Function to change region
    formatCurrency,   // Format currency for current region
    formatNumber,     // Format number for current region
    formatDate,       // Format date for current region
    formatPhone       // Format phone for current region
  } = useRegion();

  if (isDetecting) {
    return <div>Detecting your location...</div>;
  }

  return (
    <div>
      <h1>Price: {formatCurrency(1234.56)}</h1>
      <p>Date: {formatDate(new Date())}</p>
      <p>Phone: {formatPhone('9876543210')}</p>
      <p>Detected Country: {country.name} {country.flag}</p>
    </div>
  );
}
```

### Formatting Examples

```javascript
// Currency formatting
formatCurrency(1234.56, 'IN')  // ₹1,234.56
formatCurrency(1234.56, 'US')  // $1,234.56
formatCurrency(1234.56, 'DE')  // €1.234,56 (German format)

// Number formatting
formatNumber(1234.56, 'IN')    // 1,234.56
formatNumber(1234.56, 'DE')    // 1.234,56

// Date formatting
formatDate(new Date(), 'IN')   // 15/12/2024
formatDate(new Date(), 'US')   // 12/15/2024
formatDate(new Date(), 'DE')   // 15.12.2024

// Phone formatting
formatPhone('9876543210', 'IN') // +91 9876543210
formatPhone('1234567890', 'US') // +1 1234567890
```

## Integration with Language System

The region system integrates with the language system:
- When a region is selected, only languages available in that country are shown
- Language selection is filtered based on the current region
- Default language is set based on the region

## Adding New Countries

To add a new country, add it to the `countries` object in `RegionContext.js`:

```javascript
XX: {
  code: 'XX',
  name: 'Country Name',
  flag: '🇺🇳',
  currency: {
    code: 'XXX',
    symbol: 'X',
    name: 'Currency Name'
  },
  locale: 'xx-XX',
  taxSystem: 'Tax System Name',
  dateFormat: 'DD/MM/YYYY',
  timeFormat: '12h',
  numberFormat: {
    decimalSeparator: '.',
    thousandSeparator: ',',
    decimalPlaces: 2
  },
  phoneFormat: '+XX',
  addressFormat: {
    street: true,
    city: true,
    state: true,
    postalCode: true,
    country: true
  },
  languages: ['en', 'xx'],
  defaultLanguage: 'en'
}
```

## Best Practices

1. **Always use formatting functions** instead of hardcoding formats
2. **Store region preference** in localStorage (automatically handled)
3. **Filter languages** based on selected region
4. **Update UI** when region changes (use event listeners if needed)
5. **Test with different regions** to ensure proper formatting
6. **Respect user's manual selection** - Once user manually selects a country, auto-detection is disabled
7. **Handle detection state** - Use `isDetecting` to show loading state while detecting country

## Event Listeners

You can listen to region changes:

```javascript
useEffect(() => {
  const handleRegionChange = (event) => {
    const { region, country, autoDetected } = event.detail;
    console.log('Region changed to:', region, country);
    console.log('Auto-detected:', autoDetected);
    // Update your component state
  };

  window.addEventListener('regionChanged', handleRegionChange);
  return () => window.removeEventListener('regionChanged', handleRegionChange);
}, []);
```

## How Auto-Detection Works

1. **First Visit**: 
   - System tries to detect country from IP
   - Falls back to browser locale/timezone if IP detection fails
   - Saves detected country to localStorage
   - Marks as auto-detected (not manual)

2. **Subsequent Visits**:
   - If user manually selected a country before, uses that preference
   - If auto-detected before, re-detects (in case user traveled)
   - User can always manually override

3. **Manual Selection**:
   - When user clicks region selector and chooses a country
   - Preference is saved and marked as "manually set"
   - Auto-detection is disabled for that user

## Next Steps

1. Update pricing pages to use `formatCurrency()`
2. Update date displays to use `formatDate()`
3. Update phone number inputs to use `formatPhone()`
4. Add region-specific tax calculations
5. Update address forms based on `addressFormat`
6. Add region-specific content/features

