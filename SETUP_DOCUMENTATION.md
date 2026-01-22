# AgroVision - Disease Detection & Fertilizer Recommendation System

## Overview
This system uses **pretrained models** for plant disease detection and fertilizer recommendation. No training required - everything works out of the box!

## System Architecture

### Backend (Flask + TensorFlow)
- **Disease Detection Model**: 38-class CNN model (8.45 MB, 2.2M parameters)
  - Supports PlantVillage dataset classes
  - Input: 256x256 RGB images
  - Output: Disease class + confidence score
  
- **Fertilizer Recommendation**: Rule-based mapping system
  - 97 different crops supported
  - Provides N-P-K values and recommended pH

### API Endpoints

#### 1. Disease Detection
```
POST /predict-disease
Content-Type: multipart/form-data

Response:
{
  "class": "Tomato___healthy",
  "confidence": 0.95
}
```

#### 2. Fertilizer Prediction
```
POST /predict-fertilizer
Content-Type: application/json
Body: {"crop": "Rice"}

Response:
{
  "N": 80,
  "P": 40,
  "K": 40,
  "recommended_pH": 5.5
}
```

#### 3. Complete Disease Detection (with details)
```
POST /predict
Content-Type: multipart/form-data

Response:
{
  "class": "Tomato___healthy",
  "plant": "Tomato",
  "disease": "healthy",
  "confidence": 0.95,
  "description": "...",
  "treatment": "...",
  "prevention": "..."
}
```

## Setup Instructions

### Backend Setup
```bash
cd agrovision-backend

# Install dependencies
pip install flask flask-cors tensorflow keras numpy pandas scikit-learn Pillow

# Run the server
python app.py
```

The backend will start on `http://localhost:5000`

### Frontend Setup
```bash
cd agrovision-frontend

# Install dependencies
npm install

# Run the development server
npm run dev
```

The frontend will start on `http://localhost:3000`

## Testing the System

### Test Disease Detection
```bash
curl -X POST http://localhost:5000/predict-disease \
  -F "file=@your_image.jpg"
```

### Test Fertilizer Recommendation
```bash
curl -X POST http://localhost:5000/predict-fertilizer \
  -H "Content-Type: application/json" \
  -d '{"crop": "Tomato"}'
```

### Test Health Check
```bash
curl http://localhost:5000/health
```

## Supported Disease Classes (38 total)
- Apple: Apple scab, Black rot, Cedar apple rust, Healthy
- Cherry: Powdery mildew, Healthy
- Corn: Cercospora leaf spot, Common rust, Northern Leaf Blight, Healthy
- Grape: Black rot, Esca, Leaf blight, Healthy
- Peach, Pepper, Potato, Tomato, and more!

## Supported Crops for Fertilizer (97 total)
Rice, Wheat, Maize, Cotton, Potato, Tomato, Banana, Apple, Mango, Grapes, and many more!

## Features
✅ Pretrained models - no training required
✅ 38 plant disease classes supported
✅ 97 crops with fertilizer recommendations
✅ RESTful API with CORS enabled
✅ Clean, modern React frontend
✅ Real-time predictions
✅ Comprehensive disease information

## Model Information

### Disease Detection Model
- **Architecture**: Convolutional Neural Network (CNN)
- **Input Size**: 256x256x3 (RGB images)
- **Output Classes**: 38 (PlantVillage dataset)
- **Parameters**: 2,201,318
- **File Size**: 8.45 MB
- **Framework**: TensorFlow 2.x / Keras

### Fertilizer Model
- **Type**: Rule-based mapping system (pretrained data)
- **Data Source**: Agricultural research data
- **Crops Supported**: 97
- **Output**: N, P, K values + recommended pH

## Troubleshooting

### Backend Issues
- **Model not loading**: Ensure TensorFlow is installed correctly
- **CORS errors**: Check that frontend URL is in CORS origins list
- **Port conflict**: Change port in app.py if 5000 is in use

### Frontend Issues
- **API connection failed**: Ensure backend is running on port 5000
- **Build errors**: Clear node_modules and reinstall dependencies

## Security Notes
- Upload folder is gitignored
- Model files are included in repository
- CORS is configured for localhost only (update for production)

## Production Deployment Notes
1. Use a production WSGI server (e.g., Gunicorn) for Flask
2. Update CORS settings for your production domain
3. Consider using nginx for static file serving
4. Set appropriate environment variables
5. Use HTTPS in production

## License
© 2025 AgroVision. All rights reserved.
