# AgroVision
### AI-Driven Agricultural Decision Support & Economic Analysis Platform

AgroVision is a full-stack platform that integrates computer vision, machine learning, and agricultural market intelligence to help farmers and agronomists optimize crop yields, diagnose crop diseases, and make data-driven financial decisions. 

Unlike generic agricultural tutorials, AgroVision combines agronomic advice with a **real-time regional economic simulation engine**, enabling farmers to evaluate both the biological suitability and the financial viability of crops.

---

## 🚀 Unique Selling Propositions (USPs)

- **Dual-Model ML Pipeline**: 
  - **Plant Disease Diagnosis**: A custom CNN (MobileNetV2 backbone) trained on the PlantVillage dataset (87,900+ images) classifying **38 disease classes** across 14 crop species with real-time confidence scores.
  - **Agronomic Matchmaker**: A Random Forest Classifier trained on key soil and environmental parameters (temperature, humidity, pH, rainfall) achieving **94.8% test accuracy** to recommend the top 3 most suitable crops.
- **Market-Aware Economic Engine**: 
  - Integrates crop recommendations with simulated regional pricing (daily modal, min, and max rates).
  - Automatically calculates expected yield per acre, fertilizer costs, gross revenue, and net profit margins, allowing farmers to sort suggestions by economic viability.
- **Local AI Agricultural Copilot**:
  - A lightweight, context-aware conversational AI assistant (`local_ai.py`) designed for agriculture-specific queries (pest control, soil conditioning, crop rotation) without relying on expensive, latency-prone external APIs. Supports both English and Hindi.
- **Automated PDF/HTML Reporting**:
  - Generates downloadable, stamp-certified reports of plant health scans, containing detailed disease descriptions, preventative measures, chemical/organic treatment guidelines, and localized translations.
- **Production-Ready Architecture**:
  - Secure token-based session management using JWT.
  - Bcrypt password hashing.
  - persistent SQLite database tracking scan histories, chat sessions, and recommended plans.

---

## 🛠️ Tech Stack

### Backend
- **Core**: Python, Flask, Flask-CORS
- **Machine Learning**: TensorFlow, Keras (MobileNetV2 CNN), Scikit-learn (Random Forest Classifier)
- **Data Engineering**: NumPy, Pandas
- **Security & Database**: SQLite, PyJWT, Bcrypt

### Frontend
- **Framework**: React.js (Vite)
- **Styling & Motion**: TailwindCSS, Framer Motion, Lucide React
- **Data Visualization**: Chart.js, Recharts
- **API Client**: Axios

---

## ⚙️ Quick Start & Testing Guide for Recruiters

To run this project locally, you will need **Node.js (v16+)** and **Python (v3.8+)** installed on your system.

### 1. Clone the Repository
```bash
git clone https://github.com/shikh/AgroVision.git
cd AgroVision
```

### 2. Backend Setup
Navigate to the backend directory, configure the virtual environment, install the required packages, and launch the API:
```bash
cd agrovision-backend

# Create and activate virtual environment
python -m venv venv
# On Windows (PowerShell):
.\venv\Scripts\Activate.ps1
# On macOS/Linux:
source venv/bin/activate

# Install dependencies
pip install -r requirements.txt

# Start the Flask API server
python app.py
```
*The backend server will run on `http://localhost:5000`.*

### 3. Frontend Setup
Open a new terminal window, navigate to the frontend directory, install npm packages, and launch the dev server:
```bash
cd agrovision-frontend

# Install node dependencies
npm install

# Start the Vite development server
npm run dev
```
*The frontend application will run on `http://localhost:5173`.*

---

## 🧪 Testing Scenarios & Sample Data

For a quick verification of the system's capabilities, you can use the following mock/test data:

### User Credentials
Skip registration by logging in with this pre-configured test account:
- **Email**: `recruiter@agrovision.com`
- **Password**: `password123`

### Scenario A: Crop & Financial Recommendations
Navigate to the **Recommendations** tab and input the following values to see the ML model and Economic Engine in action:
1. **High Rainfall (Rice Cultivation)**:
   - Temperature: `28`°C | Humidity: `80`% | Soil pH: `6.5` | Rainfall: `200` mm
   - *Expected Result*: **Rice** will be recommended as the top crop with high climate suitability, along with local market prices, projected yields, and NPK fertilizer costs.
2. **Arid / Low Rainfall (Wheat/Cotton Cultivation)**:
   - Temperature: `22`°C | Humidity: `65`% | Soil pH: `6.8` | Rainfall: `120` mm
   - *Expected Result*: **Wheat** or **Maize** will be suggested with corresponding financial calculations.

### Scenario B: Plant Disease Detection
Navigate to the **Scan** tab:
1. Upload any clear image of a crop leaf (you can grab a sample crop leaf image from Google Images, e.g., a tomato leaf with spots).
2. The CNN model will analyze the image, detect the plant category, diagnose the health status (e.g., *Tomato Early Blight* vs *Healthy*), display a confidence score, and display organic and chemical treatment plans.
3. Click **Generate Report** to view or save the formatted PDF/HTML report.

### Scenario C: Multilingual AI Assistant
Navigate to the **Assistant** tab and ask domain-specific questions:
- `"How do I naturally control aphids on tomatoes?"`
- `"गेहूं की फसल में यूरिया का उपयोग कैसे करें?"` (How to use urea in wheat crops?)

---

## 📡 API Reference Overview

The Flask backend exposes a clean REST API. Here are the core endpoints:

| Endpoint | Method | Description | Auth Required |
| :--- | :---: | :--- | :---: |
| `/signup` | `POST` | Register a new user | No |
| `/login` | `POST` | Authenticate user and retrieve JWT | No |
| `/predict` | `POST` | Upload plant image to run CNN disease detection | **Yes (JWT)** |
| `/recommendations` | `POST` | Get ML crop recommendations and economic metrics | **Yes (JWT)** |
| `/recommend-fertilizer`| `POST` | Get fertilizer composition (NPK) for a specific crop | **Yes (JWT)** |
| `/assistant` | `POST` | Query the local agriculture AI chatbot | **Yes (JWT)** |
| `/history` | `GET` | Retrieve user's previous scan and scan reports history | **Yes (JWT)** |
| `/generate-report` | `POST` | Generate stamp-certified HTML report for a scan | **Yes (JWT)** |

---

## 📂 Project Structure

```filepath
AgroVision/
├── agrovision-frontend/        # React + Vite Frontend
│   ├── src/
│   │   ├── components/         # Reusable UI widgets
│   │   ├── pages/              # Scan, Recommendations, Assistant, History
│   │   └── App.jsx             # Main routing and layout
│   └── package.json
│
├── agrovision-backend/         # Flask ML API Backend
│   ├── models/                 # Pretrained .h5 CNN and .pkl ML models
│   ├── database.py             # SQLite helper and DB schemas
│   ├── local_ai.py             # Local NLP farming expert logic
│   ├── price_engine.py         # Market rates and profitability formulas
│   ├── report_generator.py     # HTML report compiler
│   └── app.py                  # Main Flask entrypoint & endpoints
```
