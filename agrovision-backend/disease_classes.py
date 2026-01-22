# Comprehensive plant disease classification based on PlantVillage dataset
# This includes 38 classes of plant diseases from various crops

DISEASE_CLASSES = [
    'Apple___Apple_scab',
    'Apple___Black_rot',
    'Apple___Cedar_apple_rust',
    'Apple___healthy',
    'Blueberry___healthy',
    'Cherry___Powdery_mildew',
    'Cherry___healthy',
    'Corn___Cercospora_leaf_spot',
    'Corn___Common_rust',
    'Corn___Northern_Leaf_Blight',
    'Corn___healthy',
    'Grape___Black_rot',
    'Grape___Esca_(Black_Measles)',
    'Grape___Leaf_blight',
    'Grape___healthy',
    'Orange___Haunglongbing_(Citrus_greening)',
    'Peach___Bacterial_spot',
    'Peach___healthy',
    'Pepper,_bell___Bacterial_spot',
    'Pepper,_bell___healthy',
    'Potato___Early_blight',
    'Potato___Late_blight',
    'Potato___healthy',
    'Raspberry___healthy',
    'Soybean___healthy',
    'Squash___Powdery_mildew',
    'Strawberry___Leaf_scorch',
    'Strawberry___healthy',
    'Tomato___Bacterial_spot',
    'Tomato___Early_blight',
    'Tomato___Late_blight',
    'Tomato___Leaf_Mold',
    'Tomato___Septoria_leaf_spot',
    'Tomato___Spider_mites',
    'Tomato___Target_Spot',
    'Tomato___Tomato_Yellow_Leaf_Curl_Virus',
    'Tomato___Tomato_mosaic_virus',
    'Tomato___healthy'
]

# Mapping of disease to plant type
def get_plant_from_class(class_name):
    """Extract plant name from disease class"""
    return class_name.split('___')[0].replace('_', ' ')

# Mapping of disease to disease name
def get_disease_from_class(class_name):
    """Extract disease name from disease class"""
    disease = class_name.split('___')[1] if '___' in class_name else 'Unknown'
    return disease.replace('_', ' ')

# Disease information and recommendations
DISEASE_INFO = {
    'Apple scab': {
        'description': 'A fungal disease causing dark, scabby lesions on leaves and fruit.',
        'treatment': 'Apply fungicides in early spring. Remove infected leaves and fruit. Ensure good air circulation.',
        'prevention': 'Plant resistant varieties. Keep the area clean of fallen leaves. Prune for good air circulation.'
    },
    'Black rot': {
        'description': 'A fungal disease causing circular brown spots on leaves and fruit rot.',
        'treatment': 'Remove infected parts. Apply copper-based fungicides. Improve air circulation.',
        'prevention': 'Prune properly. Remove mummified fruit. Use disease-resistant varieties.'
    },
    'Cedar apple rust': {
        'description': 'A fungal disease causing yellow-orange spots on leaves.',
        'treatment': 'Apply fungicides during spring. Remove nearby cedar trees if possible.',
        'prevention': 'Plant resistant varieties. Remove cedar trees within a mile radius.'
    },
    'Powdery mildew': {
        'description': 'A fungal disease causing white powdery growth on leaves.',
        'treatment': 'Apply sulfur or potassium bicarbonate sprays. Improve air circulation.',
        'prevention': 'Avoid overhead watering. Space plants properly. Use resistant varieties.'
    },
    'Cercospora leaf spot Gray leaf spot': {
        'description': 'A fungal disease causing gray to tan rectangular lesions on leaves.',
        'treatment': 'Apply fungicides. Remove infected plant debris. Rotate crops.',
        'prevention': 'Use resistant hybrids. Practice crop rotation. Till under debris after harvest.'
    },
    'Common rust': {
        'description': 'A fungal disease causing reddish-brown pustules on leaves.',
        'treatment': 'Apply fungicides early. Remove infected leaves.',
        'prevention': 'Plant resistant varieties. Ensure good air circulation.'
    },
    'Northern Leaf Blight': {
        'description': 'A fungal disease causing long, cigar-shaped lesions on leaves.',
        'treatment': 'Apply fungicides. Remove and destroy infected leaves.',
        'prevention': 'Use resistant hybrids. Practice crop rotation. Manage crop residue.'
    },
    'Esca (Black Measles)': {
        'description': 'A complex disease causing leaf discoloration and wood decay.',
        'treatment': 'Remove infected wood. No effective chemical treatment available.',
        'prevention': 'Use clean planting material. Avoid wounds during pruning. Maintain vine vigor.'
    },
    'Leaf blight (Isariopsis Leaf Spot)': {
        'description': 'A fungal disease causing brown spots with yellow halos on leaves.',
        'treatment': 'Apply copper-based fungicides. Remove infected leaves.',
        'prevention': 'Ensure good air circulation. Avoid overhead irrigation.'
    },
    'Haunglongbing (Citrus greening)': {
        'description': 'A bacterial disease causing yellow shoots, misshapen fruit, and tree decline.',
        'treatment': 'No cure available. Remove infected trees. Control psyllid vectors.',
        'prevention': 'Use certified disease-free nursery stock. Control Asian citrus psyllid.'
    },
    'Bacterial spot': {
        'description': 'A bacterial disease causing dark spots on leaves and fruit.',
        'treatment': 'Apply copper-based bactericides. Remove infected plants.',
        'prevention': 'Use disease-free seeds. Practice crop rotation. Avoid overhead irrigation.'
    },
    'Early blight': {
        'description': 'A fungal disease causing dark brown spots with concentric rings on leaves.',
        'treatment': 'Apply fungicides. Remove infected leaves. Ensure good air circulation.',
        'prevention': 'Use resistant varieties. Mulch around plants. Practice crop rotation.'
    },
    'Late blight': {
        'description': 'A devastating disease causing large, dark brown lesions on leaves and stems.',
        'treatment': 'Apply fungicides immediately. Remove and destroy infected plants.',
        'prevention': 'Use certified disease-free seeds. Avoid overhead watering. Ensure good drainage.'
    },
    'Leaf scorch': {
        'description': 'A fungal disease causing purple to brown leaf spots.',
        'treatment': 'Apply fungicides. Remove old infected leaves.',
        'prevention': 'Remove infected leaves after harvest. Use resistant varieties.'
    },
    'Leaf Mold': {
        'description': 'A fungal disease causing yellow spots on upper leaf surfaces.',
        'treatment': 'Improve ventilation. Apply fungicides. Remove infected leaves.',
        'prevention': 'Reduce humidity. Ensure good air circulation. Use resistant varieties.'
    },
    'Septoria leaf spot': {
        'description': 'A fungal disease causing small circular spots with gray centers.',
        'treatment': 'Apply fungicides. Remove infected lower leaves. Mulch soil.',
        'prevention': 'Avoid overhead watering. Space plants properly. Remove debris.'
    },
    'Spider mites': {
        'description': 'Tiny pests causing stippling and webbing on leaves.',
        'treatment': 'Apply miticides or insecticidal soap. Increase humidity. Introduce predatory mites.',
        'prevention': 'Monitor plants regularly. Maintain proper humidity. Avoid drought stress.'
    },
    'Target Spot': {
        'description': 'A fungal disease causing brown spots with concentric rings.',
        'treatment': 'Apply fungicides. Remove infected plant parts.',
        'prevention': 'Practice crop rotation. Ensure good air circulation. Avoid overhead watering.'
    },
    'Tomato Yellow Leaf Curl Virus': {
        'description': 'A viral disease causing upward curling and yellowing of leaves.',
        'treatment': 'No cure. Remove infected plants. Control whitefly vectors.',
        'prevention': 'Use virus-free transplants. Control whiteflies. Use resistant varieties.'
    },
    'Tomato mosaic virus': {
        'description': 'A viral disease causing mottled, distorted leaves and reduced yield.',
        'treatment': 'No cure. Remove infected plants. Disinfect tools.',
        'prevention': 'Use resistant varieties. Wash hands after smoking. Disinfect tools.'
    },
    'healthy': {
        'description': 'The plant appears healthy with no visible signs of disease.',
        'treatment': 'No treatment needed. Continue regular care and monitoring.',
        'prevention': 'Maintain good growing practices. Monitor regularly for any changes.'
    }
}

def get_disease_info(disease_name, lang='en'):
    """
    Get detailed information about a disease from JSON file
    
    Args:
        disease_name: Name of the disease
        lang: Language code ('en', 'hi', 'gu')
    
    Returns:
        Dictionary with disease information in requested language
    """
    import json
    import os
    
    # Load enhanced disease info from JSON
    json_path = os.path.join(os.path.dirname(__file__), 'disease_info.json')
    try:
        with open(json_path, 'r', encoding='utf-8') as f:
            disease_data = json.load(f)
    except Exception as e:
        print(f"Error loading disease_info.json: {e}")
        disease_data = {}
    
    # Normalize disease name
    disease_key = disease_name.replace('_', ' ').strip()
    
    # Try to find in enhanced JSON first
    # Try exact match with class name format
    for key in disease_data.keys():
        if key == disease_name or key.replace('___', ' ') == disease_key:
            disease_entry = disease_data[key]
            # Return language-specific data
            lang_data = disease_entry.get(lang, disease_entry.get('en', {}))
            return {
                'name': disease_entry.get(f'name_{lang}', disease_key),
                'description': lang_data.get('description', 'Disease detected. Further analysis needed.'),
                'treatment': lang_data.get('treatment', ['Consult an agricultural expert.']),
                'prevention': lang_data.get('prevention', ['Monitor plants regularly.']),
                'severity': disease_entry.get('severity', 'unknown'),
                'causes': disease_entry.get('causes', []),
                'symptom_patterns': disease_entry.get('symptom_patterns', []),
                'pesticide': disease_entry.get('pesticide', {})
            }
    
    # Try partial match
    for key in disease_data.keys():
        simple_key = key.split('___')[-1] if '___' in key else key
        simple_key = simple_key.replace('_', ' ').lower()
        if simple_key in disease_key.lower() or disease_key.lower() in simple_key:
            disease_entry = disease_data[key]
            lang_data = disease_entry.get(lang, disease_entry.get('en', {}))
            return {
                'name': disease_entry.get(f'name_{lang}', disease_key),
                'description': lang_data.get('description', 'Disease detected. Further analysis needed.'),
                'treatment': lang_data.get('treatment', ['Consult an agricultural expert.']),
                'prevention': lang_data.get('prevention', ['Monitor plants regularly.']),
                'severity': disease_entry.get('severity', 'unknown'),
                'causes': disease_entry.get('causes', []),
                'symptom_patterns': disease_entry.get('symptom_patterns', []),
                'pesticide': disease_entry.get('pesticide', {})
            }
    
    # Fall back to old DISEASE_INFO
    if disease_key in DISEASE_INFO:
        old_info = DISEASE_INFO[disease_key]
        return {
            'name': disease_key,
            'description': old_info['description'],
            'treatment': [old_info['treatment']] if isinstance(old_info['treatment'], str) else old_info['treatment'],
            'prevention': [old_info['prevention']] if isinstance(old_info['prevention'], str) else old_info['prevention'],
            'severity': 'moderate',
            'causes': [],
            'symptom_patterns': [],
            'pesticide': {}
        }
    
    # Return default info if not found
    return {
        'name': disease_key,
        'description': 'Disease detected. Further analysis needed.',
        'treatment': ['Consult with a local agricultural expert for proper treatment.'],
        'prevention': ['Monitor plants regularly and maintain good growing practices.'],
        'severity': 'unknown',
        'causes': [],
        'symptom_patterns': [],
        'pesticide': {}
    }
