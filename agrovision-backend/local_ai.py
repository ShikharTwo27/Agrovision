"""Local AI Assistant for Agriculture - No External APIs"""
import random
from datetime import datetime

# Agriculture-only AI assistant using rule-based system and templates
# This simulates an intelligent assistant without external API calls

AGRICULTURE_KEYWORDS = [
    'crop', 'plant', 'soil', 'fertilizer', 'pest', 'disease', 'irrigation',
    'harvest', 'seed', 'npk', 'farming', 'agriculture', 'cultivate', 'cultivation',
    'weather', 'rain', 'temperature', 'humidity', 'ph', 'nitrogen', 'phosphorus',
    'potassium', 'organic', 'insect', 'weed', 'manure', 'compost', 'yield',
    'farming', 'farmer', 'खेती', 'फसल', 'किसान', 'बीज', 'खाद', 'मिट्टी',
    'rice', 'wheat', 'maize', 'corn', 'cotton', 'potato', 'tomato', 'grow', 'growing'
]

CROP_RECOMMENDATIONS_TEMPLATES = {
    'rice': 'Rice cultivation requires consistent water supply and warm temperatures. Maintain water level of 5-10cm during growing season. Use balanced NPK fertilizer (120:60:40 kg/ha). Watch for blast disease and stem borers.',
    'wheat': 'Wheat grows best in cooler temperatures (10-25°C). Requires well-drained loamy soil with pH 6.0-7.5. Apply nitrogen fertilizer in splits. Monitor for rust diseases and aphids.',
    'maize': 'Maize/Corn needs warm weather and moderate rainfall. Plant in rows with 60-75cm spacing. Apply 120 kg N, 60 kg P2O5, 40 kg K2O per hectare. Common pests: stem borers, fall armyworm.',
    'cotton': 'Cotton requires hot climate and 60-120cm rainfall. Deep, well-drained black soils are ideal. Heavy feeder - needs adequate NPK. Major pests: bollworm, aphids, whitefly.',
    'sugarcane': 'Sugarcane is a long-duration crop (10-18 months). Needs warm climate and 75-150cm rainfall. Apply 250-300 kg N/ha in splits. Watch for red rot and borers.',
    'potato': 'Potato grows well in cool weather (15-20°C). Needs well-drained, slightly acidic soil (pH 5.5-6.5). Apply balanced fertilizer and adequate potassium. Common diseases: late blight, early blight.',
    'tomato': 'Tomato needs warm weather and well-drained soil rich in organic matter. Stake plants for better yield. Regular watering needed. Watch for leaf curl virus, early/late blight.',
}

FERTILIZER_ADVICE_TEMPLATES = {
    'high_n': 'High nitrogen content promotes vegetative growth and green foliage. Use urea (46% N) or ammonium sulfate. Apply in splits to avoid leaching.',
    'high_p': 'High phosphorus supports root development and flowering. Use single superphosphate (16% P2O5) or diammonium phosphate (DAP). Apply at planting.',
    'high_k': 'High potassium improves fruit quality and disease resistance. Use muriate of potash (60% K2O) or sulfate of potash. Essential for fruiting crops.',
    'balanced': 'Balanced NPK (like 10:10:10 or 20:20:20) provides complete nutrition. Suitable for most crops during growth phase.',
}

PEST_CONTROL_ADVICE = {
    'aphids': 'Control aphids with neem oil spray (5ml/liter water). Remove affected parts. Use yellow sticky traps. Natural predator: ladybugs.',
    'whitefly': 'Use neem-based insecticides. Spray with soap water (20g/liter). Install yellow sticky traps. Maintain field hygiene.',
    'bollworm': 'Monitor regularly with pheromone traps. Use Bacillus thuringiensis (Bt) spray. Handpick larvae. Remove crop residue after harvest.',
    'stem_borer': 'Use light traps to catch adult moths. Apply granular insecticides in leaf whorl. Remove stubbles after harvest. Use resistant varieties.',
    'general': 'Practice Integrated Pest Management (IPM). Use crop rotation, maintain field hygiene, use bio-pesticides like neem oil, encourage natural predators.',
}

DISEASE_MANAGEMENT = {
    'blight': 'For blight diseases: Remove infected plants/parts. Apply copper-based fungicides (3g/liter). Improve air circulation. Avoid overhead irrigation. Use resistant varieties.',
    'rust': 'For rust diseases: Apply sulfur-based fungicides early. Remove alternate hosts nearby. Practice crop rotation. Use resistant varieties if available.',
    'leaf_spot': 'For leaf spot: Remove fallen leaves. Apply mancozeb or chlorothalonil spray. Ensure proper spacing for air circulation. Avoid wetting foliage.',
    'viral': 'For viral diseases: Control insect vectors (aphids, whiteflies). Remove infected plants immediately. Use virus-free seeds. Maintain field hygiene.',
    'general': 'Practice crop rotation, maintain field sanitation, use disease-resistant varieties, ensure proper spacing, avoid excess nitrogen, improve drainage.',
}

def is_agriculture_related(query):
    """Check if query is agriculture-related"""
    query_lower = query.lower()
    return any(keyword in query_lower for keyword in AGRICULTURE_KEYWORDS)

def generate_crop_recommendation(crop_name, conditions=None):
    """Generate crop-specific recommendations"""
    crop_lower = crop_name.lower()
    
    # Find matching crop
    for key in CROP_RECOMMENDATIONS_TEMPLATES:
        if key in crop_lower:
            advice = CROP_RECOMMENDATIONS_TEMPLATES[key]
            if conditions:
                advice += f"\n\nBased on your conditions (Temp: {conditions.get('temperature', 'N/A')}°C, "
                advice += f"Humidity: {conditions.get('humidity', 'N/A')}%, pH: {conditions.get('ph', 'N/A')}), "
                advice += "ensure proper irrigation management and soil amendment."
            return advice
    
    # Generic advice
    return f"For {crop_name} cultivation: Use well-drained soil, apply balanced NPK fertilizer, ensure regular irrigation, monitor for pests and diseases. Maintain proper plant spacing and field hygiene."

def generate_fertilizer_recommendation(npk_values):
    """Generate fertilizer recommendations based on NPK"""
    n, p, k = npk_values.get('N', 0), npk_values.get('P', 0), npk_values.get('K', 0)
    
    advice = []
    if n > max(p, k):
        advice.append(FERTILIZER_ADVICE_TEMPLATES['high_n'])
    if p > max(n, k):
        advice.append(FERTILIZER_ADVICE_TEMPLATES['high_p'])
    if k > max(n, p):
        advice.append(FERTILIZER_ADVICE_TEMPLATES['high_k'])
    
    if not advice:
        advice.append(FERTILIZER_ADVICE_TEMPLATES['balanced'])
    
    return ' '.join(advice) + f"\n\nRecommended NPK ratio: {n}:{p}:{k}. Apply in splits for better efficiency and to reduce losses."

def generate_pest_control_advice(pest_type=None):
    """Generate pest control advice"""
    if pest_type:
        pest_lower = pest_type.lower()
        for key in PEST_CONTROL_ADVICE:
            if key in pest_lower:
                return PEST_CONTROL_ADVICE[key]
    return PEST_CONTROL_ADVICE['general']

def generate_disease_advice(disease_name):
    """Generate disease management advice"""
    disease_lower = disease_name.lower()
    for key in DISEASE_MANAGEMENT:
        if key in disease_lower:
            return DISEASE_MANAGEMENT[key]
    return DISEASE_MANAGEMENT['general']

def generate_weather_advice(conditions):
    """Generate weather-based advice"""
    temp = conditions.get('temperature', 25)
    humidity = conditions.get('humidity', 60)
    rainfall = conditions.get('rainfall', 100)
    
    advice = []
    
    if temp > 35:
        advice.append("High temperature alert: Ensure adequate irrigation. Provide shade nets if possible. Mulch soil to retain moisture.")
    elif temp < 10:
        advice.append("Low temperature: Risk of frost damage. Cover sensitive crops. Delay sowing if temperature drops further.")
    
    if humidity > 80:
        advice.append("High humidity: Increased risk of fungal diseases. Improve air circulation. Reduce irrigation frequency.")
    elif humidity < 40:
        advice.append("Low humidity: Plants may experience moisture stress. Increase irrigation frequency. Consider mulching.")
    
    if rainfall > 200:
        advice.append("Heavy rainfall: Ensure proper drainage. Risk of waterlogging. Watch for fungal diseases. Delay fertilizer application.")
    elif rainfall < 50:
        advice.append("Low rainfall: Drought conditions. Install drip irrigation if possible. Use drought-tolerant varieties. Apply mulch.")
    
    if not advice:
        advice.append("Weather conditions are favorable. Maintain regular crop management practices.")
    
    return ' '.join(advice)

def translate_to_hindi(text):
    """Basic translation to Hindi for common terms"""
    translations = {
        'crop': 'फसल',
        'soil': 'मिट्टी',
        'fertilizer': 'खाद',
        'water': 'पानी',
        'disease': 'रोग',
        'pest': 'कीट',
        'seed': 'बीज',
        'plant': 'पौधा',
        'farmer': 'किसान',
        'irrigation': 'सिंचाई',
        'temperature': 'तापमान',
        'humidity': 'नमी',
        'rainfall': 'बारिश',
        'Use': 'उपयोग करें',
        'Apply': 'लागू करें',
        'Monitor': 'निगरानी रखें',
        'Maintain': 'बनाए रखें',
        'Ensure': 'सुनिश्चित करें',
    }
    
    hindi_text = text
    for eng, hindi in translations.items():
        hindi_text = hindi_text.replace(eng, f"{eng} ({hindi})")
    
    return hindi_text

def generate_ai_response(query, context=None, language='english'):
    """
    Generate AI response for agriculture queries
    This is a local AI that doesn't use external APIs
    """
    # Check if agriculture-related
    if not is_agriculture_related(query):
        return "I can only help with agriculture-related questions. Please ask me about crops, farming, fertilizers, pests, diseases, irrigation, or soil management."
    
    query_lower = query.lower()
    
    # Detect query type and generate appropriate response
    response = ""
    
    # Crop recommendation - check for specific crops or general crop questions
    if any(word in query_lower for word in ['crop', 'grow', 'plant', 'cultivate', 'फसल', 'rice', 'wheat', 'maize', 'cotton']):
        # Check if a specific crop is mentioned
        crop_mentioned = None
        for crop_key in CROP_RECOMMENDATIONS_TEMPLATES.keys():
            if crop_key in query_lower:
                crop_mentioned = crop_key
                break
        
        if crop_mentioned or (context and 'crop' in context):
            crop_name = crop_mentioned or context.get('crop', '')
            response = generate_crop_recommendation(crop_name, context)
        else:
            response = "For crop recommendations, I need information about your soil conditions (temperature, humidity, pH, rainfall). Generally, choose crops based on your climate - rice needs warm temperatures and water, wheat prefers cooler weather, cotton needs hot climate. Please provide your specific conditions for detailed advice."
    
    # Fertilizer advice
    elif any(word in query_lower for word in ['fertilizer', 'npk', 'nitrogen', 'phosphorus', 'potassium', 'खाद']):
        if context and any(k in context for k in ['N', 'P', 'K']):
            response = generate_fertilizer_recommendation(context)
        else:
            response = "For fertilizer recommendations, provide your crop name. Generally, use balanced NPK fertilizers (10:10:10) for most crops during growth stage. Apply in splits for better efficiency."
    
    # Pest control
    elif any(word in query_lower for word in ['pest', 'insect', 'bug', 'कीट']):
        pest_type = context.get('pest') if context else None
        response = generate_pest_control_advice(pest_type)
    
    # Disease management
    elif any(word in query_lower for word in ['disease', 'blight', 'rust', 'spot', 'रोग']):
        disease = context.get('disease') if context else None
        response = generate_disease_advice(disease)
    
    # Weather/irrigation advice
    elif any(word in query_lower for word in ['weather', 'rain', 'water', 'irrigation', 'मौसम', 'पानी']):
        if context and any(k in context for k in ['temperature', 'humidity', 'rainfall']):
            response = generate_weather_advice(context)
        else:
            response = "Proper irrigation is crucial. Most crops need 25-50mm water per week. Use drip irrigation for water efficiency. Irrigate early morning or evening. Avoid waterlogging."
    
    # Soil management
    elif any(word in query_lower for word in ['soil', 'ph', 'मिट्टी']):
        response = "Soil health is fundamental to good crops. Maintain pH 6.0-7.5 for most crops. Add organic matter regularly (compost, FYM). Test soil annually for NPK levels. Practice crop rotation. Ensure good drainage."
    
    # General farming advice
    else:
        response = "I can help with: crop recommendations, fertilizer advice, pest/disease control, irrigation guidance, and soil management. Please ask specific questions about these topics."
    
    # Add context-based enhancement
    if context:
        if 'location' in context:
            response += f"\n\nFor {context['location']} region, also consider local climate patterns and traditional farming practices."
        if 'disease' in context:
            response += f"\n\nRegarding {context['disease']}: " + generate_disease_advice(context['disease'])
    
    # Translate to Hindi if requested
    if language.lower() in ['hindi', 'हिंदी']:
        response = translate_to_hindi(response)
    
    return response

# Test function
if __name__ == '__main__':
    # Test queries
    print("Test 1:")
    print(generate_ai_response("How do I grow rice?", {'crop': 'rice', 'temperature': 28}))
    print("\n" + "="*50 + "\n")
    
    print("Test 2:")
    print(generate_ai_response("Tell me about fertilizers", {'N': 120, 'P': 60, 'K': 40}))
    print("\n" + "="*50 + "\n")
    
    print("Test 3:")
    print(generate_ai_response("What is the capital of France?"))
    print("\n" + "="*50 + "\n")
    
    print("Test 4:")
    print(generate_ai_response("मुझे खेती के बारे में बताएं", language='hindi'))
