/**
 * Multi-language translation support
 * English, Hindi, and Gujarati translations for AgroVision
 */

export const translations = {
  // Common UI elements
  common: {
    loading: {
      en: 'Loading...',
      hi: 'लोड हो रहा है...',
      gu: 'લોડ થઈ રહ્યું છે...'
    },
    submit: {
      en: 'Submit',
      hi: 'जमा करें',
      gu: 'સબમિટ કરો'
    },
    download: {
      en: 'Download',
      hi: 'डाउनलोड',
      gu: 'ડાઉનલોડ'
    },
    share: {
      en: 'Share',
      hi: 'साझा करें',
      gu: 'શેર કરો'
    },
    save: {
      en: 'Save',
      hi: 'सहेजें',
      gu: 'સાચવો'
    },
    cancel: {
      en: 'Cancel',
      hi: 'रद्द करें',
      gu: 'રદ કરો'
    }
  },

  // Report-related translations
  report: {
    report: {
      en: 'Report',
      hi: 'रिपोर्ट',
      gu: 'રિપોર્ટ'
    },
    scanDate: {
      en: 'Scan Date',
      hi: 'स्कैन तिथि',
      gu: 'સ્કેન તારીખ'
    },
    confidence: {
      en: 'Confidence',
      hi: 'विश्वास',
      gu: 'વિશ્વાસ'
    },
    healthScore: {
      en: 'Health Score',
      hi: 'स्वास्थ्य स्कोर',
      gu: 'સ્વાસ્થ્ય સ્કોર'
    }
  },

  // Disease-related terms
  diseases: {
    healthy: {
      en: 'Healthy',
      hi: 'स्वस्थ',
      gu: 'સ્વસ્થ'
    },
    disease: {
      en: 'Disease',
      hi: 'रोग',
      gu: 'રોગ'
    },
    description: {
      en: 'Description',
      hi: 'विवरण',
      gu: 'વર્ણન'
    },
    treatment: {
      en: 'Treatment',
      hi: 'उपचार',
      gu: 'સારવાર'
    },
    prevention: {
      en: 'Prevention',
      hi: 'रोकथाम',
      gu: 'નિવારણ'
    },
    severity: {
      en: 'Severity',
      hi: 'गंभीरता',
      gu: 'ગંભીરતા'
    }
  },

  // Severity levels
  severity: {
    healthy: {
      en: 'Healthy',
      hi: 'स्वस्थ',
      gu: 'સ્વસ્થ'
    },
    mild: {
      en: 'Mild',
      hi: 'हल्का',
      gu: 'હળવો'
    },
    moderate: {
      en: 'Moderate',
      hi: 'मध्यम',
      gu: 'મધ્યમ'
    },
    severe: {
      en: 'Severe',
      hi: 'गंभीर',
      gu: 'ગંભીર'
    },
    critical: {
      en: 'Critical',
      hi: 'अति गंभीर',
      gu: 'ગંભીર'
    },
    unknown: {
      en: 'Unknown',
      hi: 'अज्ञात',
      gu: 'અજ્ઞાત'
    }
  },

  // Crop-related terms
  crops: {
    crop: {
      en: 'Crop',
      hi: 'फसल',
      gu: 'પાક'
    },
    plant: {
      en: 'Plant',
      hi: 'पौधा',
      gu: 'છોડ'
    },
    recommendation: {
      en: 'Recommendation',
      hi: 'सिफारिश',
      gu: 'ભલામણ'
    },
    fertilizer: {
      en: 'Fertilizer',
      hi: 'उर्वरक',
      gu: 'ખાતર'
    }
  },

  // Economic terms
  economics: {
    price: {
      en: 'Price',
      hi: 'मूल्य',
      gu: 'કિંમત'
    },
    profit: {
      en: 'Profit',
      hi: 'लाभ',
      gu: 'નફો'
    },
    cost: {
      en: 'Cost',
      hi: 'लागत',
      gu: 'ખર્ચ'
    },
    revenue: {
      en: 'Revenue',
      hi: 'राजस्व',
      gu: 'આવક'
    },
    trend: {
      en: 'Trend',
      hi: 'प्रवृत्ति',
      gu: 'વલણ'
    }
  }
};

/**
 * Get translated text
 */
export function translate(category, key, lang = 'en') {
  try {
    return translations[category][key][lang] || translations[category][key]['en'] || key;
  } catch (error) {
    return key;
  }
}

export default { translations, translate };
