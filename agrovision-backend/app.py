"""
AgroVision Backend - Complete Application
Includes authentication, database, AI assistant, and all features
"""
import re
from flask import Flask, request, jsonify, send_file
from flask_cors import CORS
from werkzeug.middleware.proxy_fix import ProxyFix
import numpy as np
import os
import pickle
from datetime import datetime
import base64
import io
from dotenv import load_dotenv

# Load environment variables
load_dotenv()

# TensorFlow imports are deferred to lazy load to save memory on free hosting tiers
TF_AVAILABLE = None
model = None

# Import custom modules
from disease_classes import DISEASE_CLASSES, get_plant_from_class, get_disease_from_class, get_disease_info
from database import (
    init_db, create_user, get_user_by_email, get_user_by_id,
    save_scan_history, get_user_history, get_history_by_id, delete_history_by_id,
    save_recommendation, get_user_recommendations,
    save_chat_message, get_user_chat_history
)
from auth import hash_password, verify_password, generate_token, token_required
from local_ai import generate_ai_response, generate_crop_recommendation, generate_fertilizer_recommendation
from report_generator import generate_html_report, save_report_html
import price_engine

app = Flask(__name__)
app.wsgi_app = ProxyFix(app.wsgi_app, x_proto=1, x_host=1)

# Allow local dev, Vercel preview/production domains, and any custom CORS_ORIGINS
default_origins = [
    "http://localhost:3000",
    "http://localhost:5173",
    "http://localhost:5174",
    re.compile(r"^https://.*\.vercel\.app$"),
]
extra_origins = [
    origin.strip().rstrip('/')
    for origin in os.environ.get("CORS_ORIGINS", "").split(",")
    if origin.strip()
]
CORS(
    app,
    origins=default_origins + extra_origins,
    supports_credentials=True,
    allow_headers=["Content-Type", "Authorization"],
)

# Initialize database and ensure demo recruiter account exists across restarts
init_db()

def ensure_demo_user():
    """Idempotently seed the demo account listed in README (survives ephemeral DB resets)"""
    demo_email = os.environ.get('DEMO_USER_EMAIL', 'recruiter@agrovision.com').strip().lower()
    demo_password = os.environ.get('DEMO_USER_PASSWORD', 'password123')
    demo_name = os.environ.get('DEMO_USER_NAME', 'Demo Recruiter')
    try:
        if not get_user_by_email(demo_email):
            password_hash = hash_password(demo_password)
            if create_user(demo_name, demo_email, password_hash):
                print(f"Seeded demo account: {demo_email}")
    except Exception as e:
        print(f"Warning: Could not seed demo account: {e}")

ensure_demo_user()

# Load disease detection model (MobileNetV2 - 38 classes PlantVillage)
MODEL_PATH = os.path.join('models', 'mobilenetv2_plantvillage.h5')
LABELS_PATH = os.path.join('models', 'labels.json')

# Load labels from JSON file
if os.path.exists(LABELS_PATH):
    import json as json_module
    with open(LABELS_PATH, 'r') as f:
        labels_dict = json_module.load(f)
        CLASS_NAMES = [labels_dict[str(i)] for i in range(len(labels_dict))]
    print(f"Labels loaded from {LABELS_PATH}: {len(CLASS_NAMES)} classes")
else:
    CLASS_NAMES = DISEASE_CLASSES
    print("Warning: labels.json not found, using default DISEASE_CLASSES")

def get_model():
    """Lazy load the TensorFlow model to minimize memory usage on startup"""
    global model, TF_AVAILABLE
    if TF_AVAILABLE is None:
        try:
            from tensorflow.keras.models import load_model
            TF_AVAILABLE = True
        except ImportError:
            TF_AVAILABLE = False
            print("TensorFlow not available. Disease detection will be limited.")
            
    if TF_AVAILABLE and model is None:
        if os.path.exists(MODEL_PATH):
            print(f"Lazy loading MobileNetV2 plant disease detection model from {MODEL_PATH}...")
            try:
                model = load_model(MODEL_PATH, compile=False)
                print(f"Model loaded successfully! Classes: {len(CLASS_NAMES)}")
            except Exception as e:
                print(f"Failed to load model: {e}")
                model = None
        else:
            print("Warning: Disease detection model file not found!")
            model = None
            
    return model, TF_AVAILABLE

# Load crop recommendation model
try:
    with open('models/crop_recommendation_model.pkl', 'rb') as f:
        crop_model = pickle.load(f)
    with open('models/crop_label_encoder.pkl', 'rb') as f:
        crop_encoder = pickle.load(f)
    CROP_MODEL_LOADED = True
    print("Crop recommendation model loaded successfully!")
except Exception as e:
    print(f"Error loading crop model: {e}")
    CROP_MODEL_LOADED = False

# Load fertilizer recommendation data
try:
    with open('models/fertilizer_dict.pkl', 'rb') as f:
        fertilizer_dict = pickle.load(f)
    FERTILIZER_DATA_LOADED = True
    print("Fertilizer data loaded successfully!")
except Exception as e:
    print(f"Error loading fertilizer data: {e}")
    FERTILIZER_DATA_LOADED = False

# ==================== AUTHENTICATION ROUTES ====================

@app.route('/signup', methods=['POST'])
def signup():
    """User registration endpoint"""
    try:
        data = request.get_json()
        
        # Validate input
        if not data or not all(k in data for k in ['username', 'email', 'password']):
            return jsonify({'error': 'Missing required fields: username, email, password'}), 400
        
        name = data['username'].strip()
        email = data['email'].strip().lower()
        password = data['password']
        
        # Check if user already exists
        existing_user = get_user_by_email(email)
        if existing_user:
            return jsonify({'error': 'Email already registered'}), 409
        
        # Hash password and create user
        password_hash = hash_password(password)
        user_id = create_user(name, email, password_hash)
        
        if not user_id:
            return jsonify({'error': 'Failed to create user'}), 500
        
        # Generate token
        token = generate_token(user_id, email, name)
        
        return jsonify({
            'message': 'User registered successfully',
            'token': token,
            'user': {
                'id': user_id,
                'name': name,
                'email': email
            }
        }), 201
    except Exception as e:
        return jsonify({'error': f'Signup failed: {str(e)}'}), 500

@app.route('/login', methods=['POST'])
def login():
    """User login endpoint"""
    try:
        data = request.get_json()
        
        # Validate input
        if not data or not all(k in data for k in ['email', 'password']):
            return jsonify({'error': 'Missing required fields: email, password'}), 400
        
        email = data['email'].strip().lower()
        password = data['password']
        
        # Get user from database
        user = get_user_by_email(email)
        if not user:
            return jsonify({'error': 'Invalid email or password'}), 401
        
        # Verify password
        if not verify_password(password, user['password_hash']):
            return jsonify({'error': 'Invalid email or password'}), 401
        
        # Generate token
        token = generate_token(user['id'], user['email'], user['name'])
        
        return jsonify({
            'message': 'Login successful',
            'token': token,
            'user': {
                'id': user['id'],
                'name': user['name'],
                'email': user['email']
            }
        }), 200
    except Exception as e:
        return jsonify({'error': f'Login failed: {str(e)}'}), 500

# ==================== DISEASE DETECTION ====================

@app.route('/predict', methods=['POST'])
@token_required
def predict(current_user):
    """Disease detection with authentication and history saving"""
    if 'file' not in request.files:
        return jsonify({'error': 'No file uploaded'}), 400
    
    file = request.files['file']
    if file.filename == '':
        return jsonify({'error': 'No file selected'}), 400
    
    # Save uploaded file
    timestamp = datetime.now().strftime('%Y%m%d_%H%M%S')
    filename = f"{current_user['user_id']}_{timestamp}_{file.filename}"
    img_path = os.path.join('static', 'uploads', filename)
    os.makedirs(os.path.dirname(img_path), exist_ok=True)
    file.save(img_path)
    
    try:
        active_model, tf_avail = get_model()
        if active_model is not None and tf_avail:
            # Use TensorFlow model for prediction
            from tensorflow.keras.preprocessing import image as keras_image
            img = keras_image.load_img(img_path, target_size=(256, 256))
            img_array = keras_image.img_to_array(img)
            img_array = np.expand_dims(img_array, axis=0) / 255.0
            preds = active_model.predict(img_array, verbose=0)
            pred_class = CLASS_NAMES[np.argmax(preds[0])]
            confidence = float(np.max(preds[0]))
        else:
            # Demo mode - return a sample prediction
            import random
            pred_class = random.choice(CLASS_NAMES)
            confidence = round(random.uniform(0.75, 0.98), 2)
        
        # Extract plant and disease info
        plant_name = get_plant_from_class(pred_class)
        disease_name = get_disease_from_class(pred_class)
        
        # Get language from request (default to English)
        lang = request.form.get('lang', 'en')
        
        # Get disease info with language support
        disease_info = get_disease_info(pred_class, lang=lang)
        
        scan_date = datetime.now().strftime('%Y-%m-%d %H:%M:%S')
        
        # Save to history (always save English version)
        disease_info_en = get_disease_info(pred_class, lang='en')
        additional_info = {
            'description': disease_info_en['description'],
            'treatment': disease_info_en['treatment'],
            'prevention': disease_info_en['prevention'],
            'severity': disease_info_en.get('severity', 'unknown'),
            'pesticide': disease_info_en.get('pesticide', {})
        }
        save_scan_history(
            current_user['user_id'],
            img_path,
            plant_name,
            disease_name,
            confidence,
            additional_info
        )
        
        return jsonify({
            'class': pred_class,
            'plant': plant_name,
            'disease': disease_name,
            'confidence': confidence,
            'scan_date': scan_date,
            'image_path': '/' + img_path.replace('\\', '/'),
            'name': disease_info.get('name', disease_name),
            'description': disease_info['description'],
            'treatment': disease_info['treatment'],
            'prevention': disease_info['prevention'],
            'severity': disease_info.get('severity', 'unknown'),
            'causes': disease_info.get('causes', []),
            'symptom_patterns': disease_info.get('symptom_patterns', []),
            'pesticide': disease_info.get('pesticide', {})
        })
    except Exception as e:
        return jsonify({'error': f'Prediction failed: {str(e)}'}), 500

# ==================== HISTORY ====================

@app.route('/history', methods=['GET'])
@token_required
def get_history(current_user):
    """Get user's scan history"""
    try:
        history = get_user_history(current_user['user_id'])
        
        # Get base URL from request
        base_url = request.host_url.rstrip('/')
        
        # Format response
        formatted_history = []
        for item in history:
            # Calculate health score (inverse of confidence for diseases, normal for healthy)
            is_healthy = 'healthy' in (item['disease_name'] or '').lower()
            health_score = round(item['confidence'] * 100) if is_healthy else round((1 - item['confidence']) * 100)
            
            formatted_history.append({
                'id': item['id'],
                'plant_name': item['plant_name'],
                'plantName': item['plant_name'],  # Alternative field name
                'disease_name': item['disease_name'],
                'disease': item['disease_name'],  # Alternative field name
                'confidence': item['confidence'],
                'health_score': health_score,
                'healthScore': health_score,  # Alternative field name
                'timestamp': item['timestamp'],
                'date': item['timestamp'],  # Alternative field name
                'image_path': '/' + item['image_path'].replace('\\', '/') if item['image_path'] else None,
                'imageUrl': base_url + '/' + item['image_path'].replace('\\', '/') if item['image_path'] else None,
                'additional_info': item['additional_info_json']
            })
        
        return jsonify({
            'history': formatted_history,
            'total': len(formatted_history)
        })
    except Exception as e:
        return jsonify({'error': f'Failed to fetch history: {str(e)}'}), 500

@app.route('/history/<int:history_id>', methods=['GET'])
@token_required
def get_history_item(current_user, history_id):
    """Get a specific history entry by ID"""
    try:
        item = get_history_by_id(history_id, current_user['user_id'])
        
        if not item:
            return jsonify({'error': 'History item not found'}), 404
        
        # Get base URL from request
        base_url = request.host_url.rstrip('/')
        
        # Parse additional info
        import json as json_lib
        additional_info = json_lib.loads(item['additional_info_json']) if item['additional_info_json'] else {}
        
        # Calculate health score
        is_healthy = 'healthy' in (item['disease_name'] or '').lower()
        health_score = round(item['confidence'] * 100) if is_healthy else round((1 - item['confidence']) * 100)
        
        formatted_item = {
            'id': item['id'],
            'plant': item['plant_name'],
            'plantName': item['plant_name'],
            'disease': item['disease_name'],
            'disease_name': item['disease_name'],
            'confidence': item['confidence'],
            'health_score': health_score,
            'healthScore': health_score,
            'timestamp': item['timestamp'],
            'scan_date': item['timestamp'],
            'image_path': '/' + item['image_path'].replace('\\', '/') if item['image_path'] else None,
            'imageUrl': base_url + '/' + item['image_path'].replace('\\', '/') if item['image_path'] else None,
            'description': additional_info.get('description', ''),
            'treatment': additional_info.get('treatment', ''),
            'prevention': additional_info.get('prevention', ''),
            'severity': additional_info.get('severity', 'unknown'),
            'pesticide': additional_info.get('pesticide', {})
        }
        
        return jsonify(formatted_item)
    except Exception as e:
        return jsonify({'error': f'Failed to fetch history item: {str(e)}'}), 500

@app.route('/history/<int:history_id>', methods=['DELETE'])
@token_required
def delete_history_item(current_user, history_id):
    """Delete a specific history entry"""
    try:
        deleted = delete_history_by_id(history_id, current_user['user_id'])
        
        if not deleted:
            return jsonify({'error': 'History item not found or already deleted'}), 404
        
        return jsonify({
            'success': True,
            'message': 'History item deleted successfully',
            'id': history_id
        })
    except Exception as e:
        return jsonify({'error': f'Failed to delete history item: {str(e)}'}), 500

# ==================== RECOMMENDATIONS ====================

@app.route('/recommendations', methods=['POST'])
@token_required
def get_recommendations(current_user):
    """Personalized recommendation system"""
    try:
        data = request.get_json()
        
        # Extract input parameters
        location = data.get('location', 'Unknown')
        temperature = float(data.get('temperature', 25))
        humidity = float(data.get('humidity', 60))
        ph = float(data.get('ph', 6.5))
        rainfall = float(data.get('rainfall', 100))
        crop = data.get('crop', '')
        disease = data.get('disease', '')
        
        recommendations = {}
        
        # 1. Crop recommendation with economic data
        if CROP_MODEL_LOADED:
            input_data = np.array([[temperature, humidity, ph, rainfall]])
            probabilities = crop_model.predict_proba(input_data)[0]
            top_3_indices = np.argsort(probabilities)[-3:][::-1]
            
            crop_recs = []
            for idx in top_3_indices:
                crop_name = crop_encoder.inverse_transform([idx])[0]
                confidence = float(probabilities[idx])
                
                # Get economic data from price engine
                price_data = price_engine.get_latest_price(crop_name, location)
                weekly_avg = price_engine.get_weekly_average(crop_name, location)
                monthly_avg = price_engine.get_monthly_average(crop_name, location)
                trend = price_engine.get_price_trend(crop_name, location)
                
                # Calculate profitability
                profitability = price_engine.calculate_profitability(crop_name, 50, 30, 30, location)
                
                crop_rec = {
                    'crop': crop_name,
                    'confidence': round(confidence * 100, 2),
                    'climate_ranking': round(confidence * 100, 2),
                    'suitability': 'High' if confidence > 0.3 else 'Medium' if confidence > 0.15 else 'Low'
                }
                
                # Add price data if available
                if price_data:
                    crop_rec['price_today'] = price_data['modal_price']
                    crop_rec['price_min'] = price_data['min_price']
                    crop_rec['price_max'] = price_data['max_price']
                    crop_rec['price_unit'] = price_data['unit']
                
                if weekly_avg:
                    crop_rec['price_7d_avg'] = weekly_avg['average_price']
                
                if monthly_avg:
                    crop_rec['price_30d_avg'] = monthly_avg['average_price']
                
                if trend:
                    crop_rec['price_trend'] = trend['trend']
                    crop_rec['price_percent_change'] = trend['percent_change']
                
                # Add profitability data
                if profitability:
                    crop_rec['fertilizer_cost'] = profitability['fertilizer_cost']
                    crop_rec['expected_yield'] = profitability['expected_yield_per_acre']
                    crop_rec['expected_revenue'] = profitability['expected_revenue']
                    crop_rec['expected_profit'] = profitability['expected_profit']
                    crop_rec['profitability_score'] = profitability['profitability_score']
                    crop_rec['economic_ranking'] = profitability['profitability_score']
                    crop_rec['risk_score'] = profitability['risk_score']
                    crop_rec['profit_margin'] = profitability['profit_margin_percent']
                
                crop_recs.append(crop_rec)
            
            # Sort by combined score (climate + economic)
            for rec in crop_recs:
                climate_score = rec.get('climate_ranking', 0)
                economic_score = rec.get('economic_ranking', 0)
                rec['overall_score'] = round((climate_score * 0.6 + economic_score * 0.4), 2)
            
            crop_recs.sort(key=lambda x: x.get('overall_score', 0), reverse=True)
            recommendations['crop_recommendations'] = crop_recs
        
        # 2. Fertilizer recommendation with cost breakdown
        if crop and FERTILIZER_DATA_LOADED:
            fert_data = None
            for key in fertilizer_dict.keys():
                if key.lower() == crop.lower() or crop.lower() in key.lower():
                    fert_data = fertilizer_dict[key]
                    break
            
            if fert_data:
                # Calculate fertilizer cost
                fert_cost = price_engine.calculate_fertilizer_cost(
                    fert_data['N'], 
                    fert_data['P'], 
                    fert_data['K']
                )
                
                recommendations['fertilizer'] = {
                    'nitrogen': fert_data['N'],
                    'phosphorus': fert_data['P'],
                    'potassium': fert_data['K'],
                    'ph': fert_data['pH'],
                    'recommendation': generate_fertilizer_recommendation(fert_data),
                    'cost_breakdown': fert_cost
                }
        
        # 3. Soil compatibility
        recommendations['soil_compatibility'] = {
            'ph_status': 'Optimal' if 6.0 <= ph <= 7.5 else 'Acidic' if ph < 6.0 else 'Alkaline',
            'advice': 'Soil pH is ideal for most crops.' if 6.0 <= ph <= 7.5 else 
                     'Add lime to increase pH.' if ph < 6.0 else 'Add sulfur to decrease pH.'
        }
        
        # 4. Weather-based tips
        weather_tips = []
        if temperature > 35:
            weather_tips.append('High temperature: Increase irrigation frequency and consider shade netting.')
        elif temperature < 10:
            weather_tips.append('Low temperature: Risk of frost. Protect sensitive crops.')
        
        if humidity > 80:
            weather_tips.append('High humidity: Monitor for fungal diseases. Improve air circulation.')
        elif humidity < 40:
            weather_tips.append('Low humidity: Plants may need more frequent watering.')
        
        if rainfall > 200:
            weather_tips.append('Heavy rainfall: Ensure proper drainage to prevent waterlogging.')
        elif rainfall < 50:
            weather_tips.append('Low rainfall: Consider drought-resistant varieties and efficient irrigation.')
        
        recommendations['weather_tips'] = weather_tips if weather_tips else ['Weather conditions are favorable.']
        
        # 5. Pest alert based on conditions
        pest_alerts = []
        if humidity > 70 and temperature > 25:
            pest_alerts.append('Conditions favorable for aphids and whiteflies. Monitor regularly.')
        if temperature > 30:
            pest_alerts.append('High temperature may increase pest activity. Check for mites and thrips.')
        
        recommendations['pest_alerts'] = pest_alerts if pest_alerts else ['Low pest risk under current conditions.']
        
        # 6. AI-generated explanation
        context = {
            'temperature': temperature,
            'humidity': humidity,
            'ph': ph,
            'rainfall': rainfall,
            'location': location,
            'crop': crop,
            'disease': disease
        }
        
        ai_explanation = generate_ai_response(
            f"Give me agricultural advice for growing crops in my region",
            context=context
        )
        recommendations['ai_explanation'] = ai_explanation
        
        # Save recommendation to database
        save_recommendation(
            current_user['user_id'],
            location,
            temperature,
            humidity,
            ph,
            rainfall,
            crop,
            disease,
            recommendations
        )
        
        return jsonify({
            'success': True,
            'recommendations': recommendations,
            'conditions': {
                'location': location,
                'temperature': temperature,
                'humidity': humidity,
                'ph': ph,
                'rainfall': rainfall
            }
        })
    except Exception as e:
        return jsonify({'error': f'Recommendation failed: {str(e)}'}), 500

# ==================== AI ASSISTANT ====================

@app.route('/assistant', methods=['POST'])
@token_required
def ai_assistant(current_user):
    """AI Agriculture Assistant - Local, no external APIs"""
    try:
        data = request.get_json()
        
        if not data or 'message' not in data:
            return jsonify({'error': 'Missing required field: message'}), 400
        
        user_message = data['message']
        context = data.get('context', {})
        language = data.get('language', 'english')
        
        # Generate AI response using local AI
        ai_response = generate_ai_response(user_message, context=context, language=language)
        
        # Save to chat history
        save_chat_message(current_user['user_id'], user_message, ai_response)
        
        return jsonify({
            'message': user_message,
            'response': ai_response,
            'timestamp': datetime.now().strftime('%Y-%m-%d %H:%M:%S')
        })
    except Exception as e:
        return jsonify({'error': f'AI assistant failed: {str(e)}'}), 500

@app.route('/chat-history', methods=['GET'])
@token_required
def get_chat_history(current_user):
    """Get user's chat history"""
    try:
        limit = request.args.get('limit', 50, type=int)
        history = get_user_chat_history(current_user['user_id'], limit)
        
        return jsonify({
            'history': history,
            'total': len(history)
        })
    except Exception as e:
        return jsonify({'error': f'Failed to fetch chat history: {str(e)}'}), 500

# ==================== CROP & FERTILIZER ENDPOINTS ====================

@app.route('/recommend-crop', methods=['POST'])
@token_required
def recommend_crop(current_user):
    """Crop recommendation endpoint"""
    if not CROP_MODEL_LOADED:
        return jsonify({'error': 'Crop recommendation model not available'}), 503
    
    try:
        data = request.get_json()
        
        required_fields = ['temperature', 'humidity', 'ph', 'rainfall']
        for field in required_fields:
            if field not in data:
                return jsonify({'error': f'Missing required field: {field}'}), 400
        
        input_data = np.array([[
            float(data['temperature']),
            float(data['humidity']),
            float(data['ph']),
            float(data['rainfall'])
        ]])
        
        probabilities = crop_model.predict_proba(input_data)[0]
        top_3_indices = np.argsort(probabilities)[-3:][::-1]
        
        recommendations = []
        for idx in top_3_indices:
            crop_name = crop_encoder.inverse_transform([idx])[0]
            confidence = float(probabilities[idx])
            recommendations.append({
                'crop': crop_name,
                'confidence': round(confidence * 100, 2)
            })
        
        return jsonify({
            'recommendations': recommendations,
            'conditions': {
                'temperature': data['temperature'],
                'humidity': data['humidity'],
                'ph': data['ph'],
                'rainfall': data['rainfall']
            }
        })
    except Exception as e:
        return jsonify({'error': f'Crop recommendation failed: {str(e)}'}), 500

@app.route('/recommend-fertilizer', methods=['POST'])
@token_required
def recommend_fertilizer(current_user):
    """Fertilizer recommendation endpoint"""
    if not FERTILIZER_DATA_LOADED:
        return jsonify({'error': 'Fertilizer recommendation data not available'}), 503
    
    try:
        data = request.get_json()
        
        if 'crop' not in data:
            return jsonify({'error': 'Missing required field: crop'}), 400
        
        crop_name = data['crop']
        
        crop_found = None
        for key in fertilizer_dict.keys():
            if key.lower() == crop_name.lower():
                crop_found = key
                break
        
        if not crop_found:
            for key in fertilizer_dict.keys():
                if crop_name.lower() in key.lower() or key.lower() in crop_name.lower():
                    crop_found = key
                    break
        
        if crop_found:
            fert_data = fertilizer_dict[crop_found]
            return jsonify({
                'crop': crop_found,
                'fertilizer': {
                    'nitrogen': fert_data['N'],
                    'phosphorus': fert_data['P'],
                    'potassium': fert_data['K'],
                    'ph': fert_data['pH']
                },
                'recommendation': generate_fertilizer_recommendation(fert_data)
            })
        else:
            return jsonify({
                'error': f'Crop "{crop_name}" not found in database',
                'available_crops': list(fertilizer_dict.keys())[:10]
            }), 404
    except Exception as e:
        return jsonify({'error': f'Fertilizer recommendation failed: {str(e)}'}), 500

# ==================== REPORT GENERATION ====================

@app.route('/generate-report', methods=['POST'])
@token_required
def generate_report(current_user):
    """Generate HTML/PDF report for scan results"""
    try:
        data = request.get_json()
        
        if not data or 'scan_id' not in data:
            return jsonify({'error': 'Missing required field: scan_id'}), 400
        
        scan_id = data['scan_id']
        include_hindi = data.get('include_hindi', False)
        
        # Get scan from history
        history = get_user_history(current_user['user_id'])
        scan_data = None
        
        for item in history:
            if item['id'] == scan_id:
                scan_data = item
                break
        
        if not scan_data:
            return jsonify({'error': 'Scan not found'}), 404
        
        # Prepare data for report
        import json
        additional_info = json.loads(scan_data['additional_info_json']) if scan_data['additional_info_json'] else {}
        
        report_data = {
            'plant': scan_data['plant_name'],
            'disease': scan_data['disease_name'],
            'confidence': scan_data['confidence'],
            'scan_date': scan_data['timestamp'],
            'image_path': scan_data['image_path'],
            'description': additional_info.get('description', ''),
            'treatment': additional_info.get('treatment', ''),
            'prevention': additional_info.get('prevention', '')
        }
        
        user_data = {
            'id': current_user['user_id'],
            'name': current_user['name']
        }
        
        # Generate report
        report_path = save_report_html(report_data, user_data, include_hindi)
        
        # Return report URL
        report_url = '/' + report_path.replace('\\', '/')
        
        return jsonify({
            'success': True,
            'report_url': report_url,
            'report_path': report_path
        })
    except Exception as e:
        return jsonify({'error': f'Report generation failed: {str(e)}'}), 500

@app.route('/report/<path:filename>')
def serve_report(filename):
    """Serve generated reports"""
    try:
        report_path = os.path.join('static', 'reports', filename)
        if os.path.exists(report_path):
            return send_file(report_path, mimetype='text/html')
        else:
            return jsonify({'error': 'Report not found'}), 404
    except Exception as e:
        return jsonify({'error': str(e)}), 500

# ==================== UTILITY ENDPOINTS ====================

@app.route('/crops', methods=['GET'])
def get_crops():
    """Get list of all available crops"""
    if not FERTILIZER_DATA_LOADED:
        return jsonify({'error': 'Fertilizer data not available'}), 503
    
    crops = sorted(list(fertilizer_dict.keys()))
    return jsonify({'crops': crops, 'total': len(crops)})

@app.route('/disease-classes', methods=['GET'])
def get_disease_classes():
    """Get list of all disease classes"""
    return jsonify({
        'classes': DISEASE_CLASSES,
        'total': len(DISEASE_CLASSES)
    })

# ==================== PRICE MONITORING & PROFITABILITY ====================

@app.route('/price-monitoring', methods=['POST'])
@token_required
def price_monitoring(current_user):
    """Get comprehensive price monitoring data for a crop"""
    try:
        data = request.get_json()
        crop = data.get('crop', 'Rice')
        location = data.get('location')
        
        # Get comprehensive price summary
        price_summary = price_engine.get_crop_price_summary(crop, location)
        
        return jsonify(price_summary)
    except Exception as e:
        return jsonify({'error': f'Price monitoring failed: {str(e)}'}), 500

@app.route('/fertilizer-management', methods=['POST'])
@token_required
def fertilizer_management(current_user):
    """Get detailed fertilizer management information including cost breakdown"""
    try:
        data = request.get_json()
        
        # Get NPK requirements from request or use defaults
        n_required = float(data.get('nitrogen', 50))
        p_required = float(data.get('phosphorus', 30))
        k_required = float(data.get('potassium', 30))
        crop = data.get('crop', 'Rice')
        ph = float(data.get('ph', 6.5))
        
        # Calculate fertilizer cost breakdown
        cost_breakdown = price_engine.calculate_fertilizer_cost(n_required, p_required, k_required)
        
        # Get fertilizer data if available
        fert_recommendation = {}
        if FERTILIZER_DATA_LOADED and crop:
            # Try to find crop in fertilizer dict
            crop_found = None
            for key in fertilizer_dict.keys():
                if key.lower() == crop.lower():
                    crop_found = key
                    break
            
            if not crop_found:
                for key in fertilizer_dict.keys():
                    if crop.lower() in key.lower() or key.lower() in crop.lower():
                        crop_found = key
                        break
            
            if crop_found:
                fert_data = fertilizer_dict[crop_found]
                fert_recommendation = {
                    'crop': crop_found,
                    'nitrogen': fert_data.get('N', n_required),
                    'phosphorus': fert_data.get('P', p_required),
                    'potassium': fert_data.get('K', k_required),
                    'recommended_ph': fert_data.get('pH', 6.5)
                }
                
                # Recalculate with recommended values
                cost_breakdown = price_engine.calculate_fertilizer_cost(
                    fert_data.get('N', n_required),
                    fert_data.get('P', p_required),
                    fert_data.get('K', k_required)
                )
        
        # Check pH suitability
        recommended_ph = fert_recommendation.get('recommended_ph', 6.5)
        ph_suitable = abs(ph - recommended_ph) <= 0.5
        ph_warning = None
        if not ph_suitable:
            if ph < recommended_ph - 0.5:
                ph_warning = f"Soil pH is too low ({ph}). Recommended pH is {recommended_ph}. Consider applying lime to raise pH."
            else:
                ph_warning = f"Soil pH is too high ({ph}). Recommended pH is {recommended_ph}. Consider applying sulfur to lower pH."
        
        # Add recommended brands (generic examples)
        brands = {
            'nitrogen': ['Urea 46-0-0', 'Ammonium Sulfate', 'Calcium Ammonium Nitrate'],
            'phosphorus': ['DAP 18-46-0', 'SSP 16-0-0', 'Triple Super Phosphate'],
            'potassium': ['MOP 0-0-60', 'SOP 0-0-50', 'Potassium Nitrate']
        }
        
        # Calculate cost per acre (assuming values are already per acre)
        cost_per_acre = cost_breakdown['total_fertilizer_cost']
        
        return jsonify({
            'crop': crop,
            'npk_requirements': {
                'nitrogen': fert_recommendation.get('nitrogen', n_required),
                'phosphorus': fert_recommendation.get('phosphorus', p_required),
                'potassium': fert_recommendation.get('potassium', k_required),
                'unit': 'kg per acre'
            },
            'cost_breakdown': cost_breakdown,
            'cost_per_acre': round(cost_per_acre, 2),
            'recommended_brands': brands,
            'ph_status': {
                'current_ph': ph,
                'recommended_ph': recommended_ph,
                'suitable': ph_suitable,
                'warning': ph_warning
            },
            'currency': 'INR'
        })
    except Exception as e:
        return jsonify({'error': f'Fertilizer management failed: {str(e)}'}), 500

@app.route('/profitability-analysis', methods=['POST'])
@token_required
def profitability_analysis(current_user):
    """Calculate profitability analysis for a crop"""
    try:
        data = request.get_json()
        
        crop = data.get('crop', 'Rice')
        location = data.get('location')
        n_required = float(data.get('nitrogen', 50))
        p_required = float(data.get('phosphorus', 30))
        k_required = float(data.get('potassium', 30))
        
        # Get profitability data
        profitability = price_engine.calculate_profitability(
            crop, n_required, p_required, k_required, location
        )
        
        if not profitability:
            return jsonify({
                'error': 'Profitability data not available for this crop',
                'crop': crop
            }), 404
        
        return jsonify(profitability)
    except Exception as e:
        return jsonify({'error': f'Profitability analysis failed: {str(e)}'}), 500

@app.route('/yield-estimation', methods=['POST'])
@token_required
def yield_estimation(current_user):
    """Estimate crop yield based on various factors"""
    try:
        data = request.get_json()
        
        crop = data.get('crop', 'Rice')
        location = data.get('location', 'Unknown')
        ph = float(data.get('ph', 6.5))
        rainfall = float(data.get('rainfall', 100))
        temperature = float(data.get('temperature', 25))
        season = data.get('season', 'Kharif')
        disease_severity = data.get('disease_severity', 'healthy')
        
        # Get base expected yield from price engine
        base_yield = price_engine.EXPECTED_YIELDS.get(crop.lower(), 20)
        
        # Apply modifiers based on conditions
        yield_modifier = 1.0
        
        # pH modifier
        ideal_ph = 6.5
        ph_diff = abs(ph - ideal_ph)
        if ph_diff > 1.5:
            yield_modifier *= 0.7  # 30% reduction for poor pH
        elif ph_diff > 0.8:
            yield_modifier *= 0.85  # 15% reduction for suboptimal pH
        
        # Rainfall modifier (assuming 100mm is optimal for most crops)
        if rainfall < 50:
            yield_modifier *= 0.6  # 40% reduction for low rainfall
        elif rainfall < 80:
            yield_modifier *= 0.8  # 20% reduction
        elif rainfall > 200:
            yield_modifier *= 0.9  # 10% reduction for excessive rainfall
        
        # Temperature modifier (assuming 25°C is optimal)
        temp_diff = abs(temperature - 25)
        if temp_diff > 10:
            yield_modifier *= 0.75  # 25% reduction for extreme temperatures
        elif temp_diff > 5:
            yield_modifier *= 0.9  # 10% reduction
        
        # Disease severity modifier
        severity_modifiers = {
            'healthy': 1.0,
            'mild': 0.90,
            'moderate': 0.75,
            'severe': 0.50,
            'critical': 0.30
        }
        yield_modifier *= severity_modifiers.get(disease_severity, 0.85)
        
        # Season suitability (simplified)
        season_suitability = {
            'Kharif': {'rice': 1.0, 'cotton': 1.0, 'maize': 0.9, 'wheat': 0.6},
            'Rabi': {'wheat': 1.0, 'mustard': 1.0, 'potato': 1.0, 'rice': 0.7},
            'Zaid': {'watermelon': 1.0, 'cucumber': 1.0, 'tomato': 0.9}
        }
        season_mod = season_suitability.get(season, {}).get(crop.lower(), 0.8)
        yield_modifier *= season_mod
        
        # Calculate yield estimates
        avg_yield = base_yield * yield_modifier
        low_yield = avg_yield * 0.7
        high_yield = avg_yield * 1.3
        
        # Get price and calculate revenue/costs
        price_data = price_engine.get_latest_price(crop, location)
        if price_data:
            modal_price = price_data['modal_price']
            estimated_revenue = avg_yield * modal_price
            
            # Get fertilizer costs
            fert_cost = price_engine.calculate_fertilizer_cost(50, 30, 30)
            estimated_cost = fert_cost['total_fertilizer_cost'] + (base_yield * 500)  # Add labor/seed/misc costs
            
            estimated_profit = estimated_revenue - estimated_cost
            profit_margin = (estimated_profit / estimated_revenue * 100) if estimated_revenue > 0 else 0
        else:
            estimated_revenue = 0
            estimated_cost = 0
            estimated_profit = 0
            profit_margin = 0
        
        # Calculate risk level
        risk_factors = []
        risk_score = 0
        
        if ph_diff > 1.0:
            risk_factors.append("Suboptimal soil pH")
            risk_score += 20
        if rainfall < 60 or rainfall > 180:
            risk_factors.append("Unfavorable rainfall")
            risk_score += 25
        if temp_diff > 8:
            risk_factors.append("Extreme temperatures")
            risk_score += 20
        if disease_severity in ['severe', 'critical']:
            risk_factors.append("High disease pressure")
            risk_score += 30
        if season_mod < 0.8:
            risk_factors.append("Off-season crop")
            risk_score += 15
        
        risk_level = 'Low' if risk_score < 30 else 'Moderate' if risk_score < 60 else 'High'
        
        return jsonify({
            'crop': crop,
            'location': location,
            'conditions': {
                'ph': ph,
                'rainfall': rainfall,
                'temperature': temperature,
                'season': season,
                'disease_severity': disease_severity
            },
            'yield_estimation': {
                'low_estimate': round(low_yield, 2),
                'average_estimate': round(avg_yield, 2),
                'high_estimate': round(high_yield, 2),
                'unit': 'quintals per acre',
                'confidence': round((1 - (risk_score / 100)) * 100, 2)
            },
            'financial_projection': {
                'estimated_revenue': round(estimated_revenue, 2),
                'estimated_cost': round(estimated_cost, 2),
                'estimated_profit': round(estimated_profit, 2),
                'profit_margin_percent': round(profit_margin, 2),
                'currency': 'INR'
            },
            'season_suitability': {
                'rating': round(season_mod * 100, 2),
                'status': 'Excellent' if season_mod >= 0.9 else 'Good' if season_mod >= 0.75 else 'Fair' if season_mod >= 0.6 else 'Poor'
            },
            'risk_assessment': {
                'level': risk_level,
                'score': risk_score,
                'factors': risk_factors
            }
        })
    except Exception as e:
        return jsonify({'error': f'Yield estimation failed: {str(e)}'}), 500

@app.route('/', methods=['GET'])
def index():
    """Root endpoint for uptime checks and service info"""
    return jsonify({
        'service': 'AgroVision API',
        'status': 'healthy',
        'version': '2.0.0',
        'health': '/health'
    })

@app.route('/health', methods=['GET'])
def health():
    """Check API health and available features without triggering lazy ML load"""
    return jsonify({
        'status': 'healthy',
        'features': {
            'disease_detection': model is not None,
            'disease_model_available': os.path.exists(MODEL_PATH),
            'crop_recommendation': CROP_MODEL_LOADED,
            'fertilizer_recommendation': FERTILIZER_DATA_LOADED,
            'authentication': True,
            'ai_assistant': True,
            'history_tracking': True
        },
        'version': '2.0.0'
    })

# Serve static files
@app.route('/static/<path:path>')
def serve_static(path):
    """Serve static files like uploaded images"""
    return send_file(os.path.join('static', path))

if __name__ == '__main__':
    print("="*50)
    print("AgroVision Backend Starting...")
    print("Features: Authentication, Disease Detection, AI Assistant")
    print("Database: SQLite")
    print("Local AI: No external APIs required")
    print("="*50)
    app.run(host='0.0.0.0', port=5000, debug=True)
