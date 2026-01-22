# AgroVision API Documentation

## Base URL
```
http://localhost:5000
```

## Endpoints

### 1. Health Check

**Endpoint:** `GET /health`

**Description:** Check the health status of the API and available features.

**Response:**
```json
{
  "status": "healthy",
  "features": {
    "disease_detection": true,
    "crop_recommendation": true,
    "fertilizer_recommendation": true
  }
}
```

---

### 2. Plant Disease Detection

**Endpoint:** `POST /predict`

**Description:** Upload a plant leaf image to detect diseases.

**Request:**
- Content-Type: `multipart/form-data`
- Body: Form data with `file` field containing the image

**Example using cURL:**
```bash
curl -X POST http://localhost:5000/predict \
  -F "file=@/path/to/leaf-image.jpg"
```

**Response:**
```json
{
  "class": "Tomato___Early_blight",
  "plant": "Tomato",
  "disease": "Early blight",
  "confidence": 0.95,
  "scan_date": "2025-11-15 15:00:00",
  "image_path": "static/uploads/leaf-image.jpg",
  "description": "A fungal disease causing dark brown spots with concentric rings on leaves.",
  "treatment": "Apply fungicides. Remove infected leaves. Ensure good air circulation.",
  "prevention": "Use resistant varieties. Mulch around plants. Practice crop rotation."
}
```

**Supported Plant Types:**
- Apple
- Blueberry
- Cherry
- Corn (Maize)
- Grape
- Orange
- Peach
- Pepper (Bell)
- Potato
- Raspberry
- Soybean
- Squash
- Strawberry
- Tomato

**Total Disease Classes:** 38

---

### 3. Crop Recommendation

**Endpoint:** `POST /recommend-crop`

**Description:** Get crop recommendations based on environmental conditions.

**Request:**
```json
{
  "temperature": 25.5,
  "humidity": 80.0,
  "ph": 6.5,
  "rainfall": 200.0
}
```

**Example using cURL:**
```bash
curl -X POST http://localhost:5000/recommend-crop \
  -H "Content-Type: application/json" \
  -d '{
    "temperature": 25,
    "humidity": 80,
    "ph": 6.5,
    "rainfall": 200
  }'
```

**Response:**
```json
{
  "recommendations": [
    {
      "crop": "rice",
      "confidence": 85.5
    },
    {
      "crop": "Jute",
      "confidence": 10.2
    },
    {
      "crop": "Cotton",
      "confidence": 4.3
    }
  ],
  "conditions": {
    "temperature": 25.0,
    "humidity": 80.0,
    "ph": 6.5,
    "rainfall": 200.0
  }
}
```

**Supported Crops (31 types):**
- Adzuki Beans, Apple, Banana, Black gram, Chickpea, Coconut, Coffee, Cotton, Ground Nut, Grapes, Jute, Kidney Beans, Lentil, Maize, Mango, Millet, Moth Beans, Mung Bean, Muskmelon, Orange, Papaya, Peas, Pigeon Peas, Pomegranate, Potato, Rice, Rubber, Sugarcane, Tea, Tobacco, Watermelon, Wheat

---

### 4. Fertilizer Recommendation

**Endpoint:** `POST /recommend-fertilizer`

**Description:** Get fertilizer recommendations for a specific crop.

**Request:**
```json
{
  "crop": "Rice"
}
```

**Example using cURL:**
```bash
curl -X POST http://localhost:5000/recommend-fertilizer \
  -H "Content-Type: application/json" \
  -d '{"crop": "Rice"}'
```

**Response:**
```json
{
  "crop": "Rice",
  "fertilizer": {
    "nitrogen": 80,
    "phosphorus": 40,
    "potassium": 40,
    "ph": 5.5
  },
  "recommendation": "For Rice, use fertilizer with N-P-K ratio of 80-40-40 and maintain soil pH around 5.5."
}
```

**Error Response (Crop Not Found):**
```json
{
  "error": "Crop \"InvalidCrop\" not found in database",
  "available_crops": [
    "Almond Nut",
    "Aniseed",
    "Apple",
    "..."
  ]
}
```

---

### 5. Get Available Crops

**Endpoint:** `GET /crops`

**Description:** Get a list of all crops available for fertilizer recommendations.

**Response:**
```json
{
  "crops": [
    "Almond Nut",
    "Aniseed",
    "Apple",
    "Apricot",
    "..."
  ],
  "total": 97
}
```

---

### 6. Get Disease Classes

**Endpoint:** `GET /disease-classes`

**Description:** Get a list of all disease classes the model can detect.

**Response:**
```json
{
  "classes": [
    "Apple___Apple_scab",
    "Apple___Black_rot",
    "Apple___Cedar_apple_rust",
    "..."
  ],
  "total": 38
}
```

---

### 7. Get Report

**Endpoint:** `GET /report`

**Description:** Get report data for the last scanned image.

**Response:**
```json
{
  "plantName": "Unknown Plant",
  "disease": "Corn-Common_rust",
  "confidence": 0.98,
  "scanDate": "2025-11-15 15:00:00",
  "imageUrl": "/static/uploads/image.jpg",
  "notes": "No additional notes."
}
```

---

## Error Handling

### Common Error Responses

**400 Bad Request:**
```json
{
  "error": "Missing required field: temperature"
}
```

**404 Not Found:**
```json
{
  "error": "Crop \"InvalidCrop\" not found in database"
}
```

**500 Internal Server Error:**
```json
{
  "error": "Prediction failed: [error details]"
}
```

**503 Service Unavailable:**
```json
{
  "error": "Crop recommendation model not available"
}
```

---

## Rate Limiting

Currently, there are no rate limits implemented. Consider implementing rate limiting in production.

---

## CORS Configuration

The API allows cross-origin requests from:
- `http://localhost:3000`
- `http://localhost:5173`

Configure additional origins in `app.py` as needed.

---

## Notes

1. **Image Upload**: For disease detection, upload clear images of plant leaves for best results.
2. **File Size**: Recommended maximum file size is 10MB.
3. **Image Format**: Supported formats include JPG, JPEG, PNG.
4. **Model Accuracy**: Crop recommendation model has 94.84% accuracy on test data.
5. **Disease Classes**: The system can detect 38 different plant diseases across 14 plant types.
6. **Fertilizer Database**: Contains recommendations for 97+ crop types.

---

## Examples

### Python Example (Disease Detection)
```python
import requests

url = "http://localhost:5000/predict"
files = {'file': open('leaf.jpg', 'rb')}
response = requests.post(url, files=files)
print(response.json())
```

### Python Example (Crop Recommendation)
```python
import requests

url = "http://localhost:5000/recommend-crop"
data = {
    "temperature": 25,
    "humidity": 80,
    "ph": 6.5,
    "rainfall": 200
}
response = requests.post(url, json=data)
print(response.json())
```

### JavaScript Example (Fertilizer Recommendation)
```javascript
fetch('http://localhost:5000/recommend-fertilizer', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({ crop: 'Rice' })
})
.then(response => response.json())
.then(data => console.log(data));
```

---

## Support

For issues or questions, please open an issue on GitHub.
