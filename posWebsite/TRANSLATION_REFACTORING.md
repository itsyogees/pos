# Translation Refactoring Guide

## Overview
We're refactoring from inline ternary operators to a resource file-based translation system using the `t()` function from LanguageContext.

## Current Approach (Before)
```javascript
{language === 'ta' ? "தமிழ்" : 
 language === 'te' ? "తెలుగు" : 
 language === 'ml' ? "മലയാളം" : 
 language === 'kn' ? "ಕನ್ನಡ" : 
 language === 'hi' ? "हिन्दी" : 
 "English"}
```

## New Approach (After)
```javascript
{t('translationKey')}
```

## How to Use

1. **Add translation key to LanguageContext.js** in all language objects (en, hi, ta, te, ml, kn)
2. **Replace ternary operators** in components with `t('key')`
3. **For variables**, use: `t('key', { variable: value })`

## Example

### In LanguageContext.js:
```javascript
en: {
  welcomeMessage: "Welcome to POS System"
},
hi: {
  welcomeMessage: "POS सिस्टम में आपका स्वागत है"
},
// ... other languages
```

### In Component:
```javascript
const { t } = useLanguage();
return <h1>{t('welcomeMessage')}</h1>;
```

## Benefits
- ✅ Cleaner, more maintainable code
- ✅ Centralized translations
- ✅ Easier to add new languages
- ✅ Better performance (no repeated ternary checks)
- ✅ Type-safe (can add TypeScript later)

