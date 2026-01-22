# AgroVision

## 🌱 AI-Powered Agricultural Decision Support System

AgroVision is a comprehensive web-based platform that leverages machine learning and deep learning to help farmers and agricultural enthusiasts make informed decisions about crop cultivation, disease management, and fertilizer application.

## ✨ Features

### 1. **Plant Disease Detection** 🔍
- Detect diseases from plant leaf images using deep learning
- Supports **38+ disease classes** across multiple crops including:
  - Apple, Corn, Grape, Tomato, Potato, Cherry, Peach, Pepper, and more
- Provides detailed information for each disease:
  - Disease description
  - Treatment recommendations
  - Prevention measures
- High accuracy disease classification with confidence scores

### 2. **Crop Recommendation System** 🌾
- Get intelligent crop recommendations based on:
  - Temperature
  - Humidity
  - Soil pH level
  - Rainfall
- Machine learning model trained on **31 crop types**
- **94.84% accuracy** on test dataset
- Provides top 3 crop recommendations with confidence scores

### 3. **Fertilizer Recommendation System** 🧪
- Recommends optimal fertilizer composition for **97+ crops**
- Provides NPK (Nitrogen-Phosphorus-Potassium) ratio recommendations
- Suggests optimal soil pH levels
- Data-driven recommendations based on crop requirements

### 4. **AI Assistant** 🤖
- Interactive chatbot for agricultural queries
- Real-time advice on crop management
- Pest control recommendations

### 5. **History & Reports** 📊
- Track your scan history
- Generate detailed reports
- Monitor plant health over time

## 🏗️ Tech Stack

### Backend
- **Flask** - Python web framework
- **TensorFlow/Keras** - Deep learning for disease detection
- **Scikit-learn** - Machine learning for crop recommendations
- **NumPy & Pandas** - Data processing
- **Flask-CORS** - Cross-origin resource sharing

### Frontend
- **React** - UI framework
- **Vite** - Build tool
- **TailwindCSS** - Styling
- **Framer Motion** - Animations
- **Chart.js** - Data visualization
- **Axios** - API client

## 📦 Installation

### Prerequisites
- Python 3.8+
- Node.js 16+
- npm or yarn

### Backend Setup

1. Navigate to the backend directory:
```bash
cd agrovision-backend
```

2. Install Python dependencies:
```bash
pip install -r requirements.txt
```

3. Train the models (if needed):
```bash
python train_crop_model.py
python train_fertilizer_model.py
```

4. Start the Flask server:
```bash
python app.py
```

The backend will run on `http://localhost:5000`

### Frontend Setup

1. Navigate to the frontend directory:
```bash
cd agrovision-frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

The frontend will run on `http://localhost:5173`

## 🚀 Usage

### Disease Detection
1. Navigate to the **Scan** page
2. Upload a clear image of a plant leaf
3. Wait for the AI to analyze the image
4. View the detailed results including:
   - Plant type
   - Disease classification
   - Confidence score
   - Treatment recommendations
   - Prevention measures

### Crop Recommendation
1. Go to the **Recommendations** page
2. Enter your environmental conditions:
   - Temperature (°C)
   - Humidity (%)
   - Soil pH level
   - Rainfall (mm)
3. Click "Get Crop Recommendations"
4. View top 3 recommended crops with confidence scores

### Fertilizer Recommendation
1. Go to the **Recommendations** page
2. Select your crop from the dropdown
3. Click "Get Fertilizer Recommendation"
4. View the optimal NPK ratio and pH level for your crop

## 📡 API Endpoints

### Disease Detection
- `POST /predict` - Upload image for disease detection
  - Input: `multipart/form-data` with image file
  - Output: Disease classification with detailed information

### Crop Recommendation
- `POST /recommend-crop` - Get crop recommendations
  - Input: `{temperature, humidity, ph, rainfall}`
  - Output: Top 3 crop recommendations with confidence scores

### Fertilizer Recommendation
- `POST /recommend-fertilizer` - Get fertilizer recommendations
  - Input: `{crop}`
  - Output: NPK ratio and pH recommendations

### Utility Endpoints
- `GET /health` - Check API health status
- `GET /crops` - Get list of all available crops
- `GET /disease-classes` - Get list of all disease classes

## 📊 Model Performance

### Crop Recommendation Model
- **Algorithm**: Random Forest Classifier
- **Training Accuracy**: 100%
- **Testing Accuracy**: 94.84%
- **Dataset Size**: 3,100 samples
- **Features**: Temperature, Humidity, pH, Rainfall
- **Classes**: 31 crop types

### Disease Detection Model
- **Architecture**: Convolutional Neural Network (CNN)
- **Classes**: 38 plant disease classes
- **Input Size**: 256x256 RGB images
- **Dataset**: PlantVillage dataset (87,900+ images)

### Fertilizer Recommendation
- **Database Size**: 97+ crops
- **Data Source**: Agricultural research data
- **Parameters**: N, P, K, pH

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

This project is licensed under the MIT License.

## 🙏 Acknowledgments

This project integrates models and datasets from:
- [PlantLeafDiseaseDetection](https://github.com/mayur7garg/PlantLeafDiseaseDetection) by Mayur Garg
- [Agrosense](https://github.com/Rushij07/Agrosense) by Rushij07
- PlantVillage Dataset (Kaggle)

## 📧 Contact

For questions or support, please open an issue on GitHub.

---

**Made with ❤️ for farmers and agriculture enthusiasts**
