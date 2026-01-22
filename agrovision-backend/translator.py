"""
Language Translation Module for AgroVision
Uses LibreTranslate API for free, open-source translation
"""
import requests
import json
from functools import lru_cache

# LibreTranslate API endpoint (free and open-source)
LIBRETRANSLATE_API = "https://libretranslate.de/translate"

# Language code mapping
LANGUAGE_CODES = {
    'en': 'en',  # English
    'hi': 'hi',  # Hindi
    'gu': 'gu'   # Gujarati
}

@lru_cache(maxsize=500)
def translate_text(text, target_lang='en', source_lang='en'):
    """
    Translate text to target language using LibreTranslate API
    
    Args:
        text: Text to translate
        target_lang: Target language code ('en', 'hi', 'gu')
        source_lang: Source language code (default 'en')
    
    Returns:
        Translated text or original text if translation fails
    """
    # If source and target are same, return original
    if source_lang == target_lang:
        return text
    
    # If target is English and source is English, no translation needed
    if target_lang == 'en':
        return text
    
    try:
        # Prepare request
        data = {
            'q': text,
            'source': LANGUAGE_CODES.get(source_lang, 'en'),
            'target': LANGUAGE_CODES.get(target_lang, 'en'),
            'format': 'text'
        }
        
        # Make API request with timeout
        response = requests.post(
            LIBRETRANSLATE_API,
            data=data,
            timeout=5
        )
        
        if response.status_code == 200:
            result = response.json()
            return result.get('translatedText', text)
        else:
            print(f"Translation API error: {response.status_code}")
            return text
            
    except Exception as e:
        print(f"Translation error: {e}")
        # Return original text if translation fails
        return text

def translate_dict(data_dict, target_lang='en', fields_to_translate=None):
    """
    Translate specific fields in a dictionary
    
    Args:
        data_dict: Dictionary containing text fields
        target_lang: Target language code
        fields_to_translate: List of field names to translate (default: common text fields)
    
    Returns:
        Dictionary with translated fields
    """
    if target_lang == 'en':
        return data_dict
    
    if fields_to_translate is None:
        fields_to_translate = ['description', 'treatment', 'prevention', 'recommendation', 
                               'advice', 'explanation', 'message', 'tips']
    
    translated = data_dict.copy()
    
    for field in fields_to_translate:
        if field in translated and isinstance(translated[field], str):
            translated[field] = translate_text(translated[field], target_lang)
        elif field in translated and isinstance(translated[field], list):
            translated[field] = [
                translate_text(item, target_lang) if isinstance(item, str) else item
                for item in translated[field]
            ]
    
    return translated

def get_language_from_request(request_data):
    """
    Extract language preference from request data
    
    Args:
        request_data: Request JSON data
    
    Returns:
        Language code ('en', 'hi', 'gu')
    """
    lang = request_data.get('lang') or request_data.get('language') or 'en'
    return lang if lang in LANGUAGE_CODES else 'en'

# Pre-defined translations for common terms (fallback if API fails)
COMMON_TRANSLATIONS = {
    'healthy': {
        'en': 'Healthy',
        'hi': 'स्वस्थ',
        'gu': 'સ્વસ્થ'
    },
    'disease': {
        'en': 'Disease',
        'hi': 'रोग',
        'gu': 'રોગ'
    },
    'treatment': {
        'en': 'Treatment',
        'hi': 'उपचार',
        'gu': 'સારવાર'
    },
    'prevention': {
        'en': 'Prevention',
        'hi': 'रोकथाम',
        'gu': 'નિવારણ'
    },
    'crop': {
        'en': 'Crop',
        'hi': 'फसल',
        'gu': 'પાક'
    },
    'fertilizer': {
        'en': 'Fertilizer',
        'hi': 'उर्वरक',
        'gu': 'ખાતર'
    },
    'profit': {
        'en': 'Profit',
        'hi': 'लाभ',
        'gu': 'લાભ'
    },
    'price': {
        'en': 'Price',
        'hi': 'मूल्य',
        'gu': 'કિંમત'
    }
}

def get_translation(key, lang='en'):
    """
    Get translation for a common term
    
    Args:
        key: Term key
        lang: Target language
    
    Returns:
        Translated term
    """
    return COMMON_TRANSLATIONS.get(key, {}).get(lang, key)

if __name__ == '__main__':
    # Test translations
    print("Testing translator...")
    
    # Test basic translation
    text = "This is a healthy plant"
    print(f"\nOriginal: {text}")
    print(f"Hindi: {translate_text(text, 'hi')}")
    print(f"Gujarati: {translate_text(text, 'gu')}")
    
    # Test common terms
    print("\nCommon terms:")
    for term in ['healthy', 'disease', 'treatment']:
        print(f"{term}: EN={get_translation(term, 'en')}, HI={get_translation(term, 'hi')}, GU={get_translation(term, 'gu')}")
