# AgroVision 2.0 - Quick Start Guide

## 🚀 5-Minute Setup

### Prerequisites
- Python 3.8+ installed
- Node.js 16+ installed
- Git installed

### Step 1: Clone Repository
```bash
git clone https://github.com/Yash0xCode/AgroVision.git
cd AgroVision
```

### Step 2: Backend Setup (2 minutes)
```bash
cd agrovision-backend

# Install Python dependencies
pip install flask flask-cors tensorflow numpy pandas scikit-learn Pillow PyJWT bcrypt python-dotenv

# Start the server
python app.py
```

✅ Backend running on **http://localhost:5000**

Keep this terminal open and open a new one for frontend.

### Step 3: Frontend Setup (2 minutes)
```bash
cd agrovision-frontend

# Install dependencies
npm install

# Start development server
npm run dev
```

✅ Frontend running on **http://localhost:5173**

### Step 4: Access Application
Open your browser and go to: **http://localhost:5173**

## 🎯 First-Time Usage

### 1. Create an Account
- Click "Sign Up" in the navigation
- Enter your details:
  - Username: Your name
  - Email: your@email.com
  - Password: At least 6 characters
- Click "Sign Up"
- You'll be automatically logged in

### 2. Try Disease Detection
- Click "Scan" in navigation
- Upload a plant leaf image
- Wait for AI to analyze
- View results with:
  - Disease name
  - Confidence score
  - Treatment recommendations
  - Prevention tips
- Results automatically saved to your history

### 3. Get Crop Recommendations
- Click "Recommendations" in navigation
- Enter your farm conditions:
  - Location (optional): e.g., "Punjab"
  - Temperature: 25°C
  - Humidity: 70%
  - Soil pH: 6.5
  - Rainfall: 150mm
  - Current crop (optional): e.g., "Rice"
- Click "Get Personalized Recommendations"
- View comprehensive analysis:
  - Best crops for your conditions
  - Fertilizer recommendations (NPK)
  - Soil health analysis
  - Weather-based tips
  - Pest alerts
  - AI expert advice

### 4. Chat with AI Assistant
- Click "Assistant" in navigation
- Type your agriculture question
- Examples:
  - "How do I control aphids in my tomato crop?"
  - "What's the best fertilizer for rice?"
  - "How do I improve soil pH?"
  - "Tell me about wheat cultivation"
- Get instant AI-powered advice
- All chats saved to your history

### 5. View Your History
- Click "History" in navigation
- See all your previous scans
- Click on any scan to view details
- Track your plant health over time

## 🔑 Test Accounts

For testing, you can create any account. Here's a sample:

**Email:** farmer@test.com  
**Password:** test123  
**Name:** Test Farmer

## 📱 Main Features

### ✅ Disease Detection
- 38 different plant diseases recognized
- High accuracy AI model
- Instant results with treatment advice
- Auto-saved to history

### ✅ Smart Recommendations
- Crop suggestions based on climate
- Fertilizer NPK recommendations
- Soil health analysis
- Weather-based farming tips
- Pest alerts for your conditions

### ✅ AI Agriculture Assistant
- 24/7 available for farming questions
- Agriculture-only focused
- Context-aware responses
- Hindi support available
- No external API needed (runs locally)

### ✅ History & Reports
- Track all your scans
- Generate detailed PDF reports
- Include Hindi translations
- Professional certification stamp

## 🎨 UI Features

- **Dark Mode:** Toggle in settings (if implemented)
- **Responsive Design:** Works on mobile, tablet, desktop
- **Beautiful Cards:** Modern gradient designs
- **Smooth Animations:** Enhanced user experience
- **Intuitive Navigation:** Easy to find everything

## 🔧 Configuration

### Backend Port
Default: 5000  
Change in `app.py`: `app.run(port=YOUR_PORT)`

### Frontend Port
Default: 5173  
Change in `vite.config.js`

### Database Location
Default: `agrovision-backend/agrovision.db`  
Change in `database.py`: `DB_PATH = 'your/path/here.db'`

### JWT Secret
Default: `agrovision-secret-key-change-in-production`  
⚠️ **Important:** Change in production!  
Set environment variable: `JWT_SECRET_KEY=your-secret-key`

## 🐛 Common Issues

### Backend won't start
**Issue:** "Module not found"  
**Fix:** `pip install -r requirements.txt`

**Issue:** "Model file not found"  
**Fix:** Check `models/` directory contains:
- `best_model.h5`
- `crop_recommendation_model.pkl`
- `fertilizer_dict.pkl`

### Frontend won't start
**Issue:** "Dependencies error"  
**Fix:** Delete `node_modules` and run `npm install` again

**Issue:** "API not responding"  
**Fix:** Make sure backend is running on port 5000

### Can't login
**Issue:** "Invalid token"  
**Fix:** Sign up with a new account or login again

**Issue:** "Email already exists"  
**Fix:** Use a different email or login with existing credentials

## 📊 Sample Test Data

### For Crop Recommendations:
- **Temperature:** 25-30°C (good for most crops)
- **Humidity:** 60-80% (optimal range)
- **pH:** 6.0-7.5 (neutral to slightly acidic)
- **Rainfall:** 100-200mm (moderate)

### Example Conditions:
1. **Rice Cultivation:**
   - Temp: 28°C, Humidity: 80%, pH: 6.5, Rainfall: 200mm

2. **Wheat Cultivation:**
   - Temp: 22°C, Humidity: 65%, pH: 6.8, Rainfall: 120mm

3. **Cotton Cultivation:**
   - Temp: 30°C, Humidity: 55%, pH: 6.5, Rainfall: 100mm

## 🎓 Quick Tips

1. **Better Results:** Upload clear, well-lit leaf images
2. **Accurate Recommendations:** Provide precise soil conditions
3. **AI Assistant:** Be specific in your questions
4. **History:** Review past scans to track plant health trends
5. **Reports:** Generate reports for record-keeping

## 📞 Need Help?

1. Check **UPGRADE_DOCUMENTATION.md** for detailed info
2. Review **API_DOCUMENTATION.md** in backend folder
3. Open an issue on GitHub
4. Read troubleshooting section above

## 🚀 What's Next?

After getting familiar with the basics:
1. Try generating PDF reports
2. Experiment with Hindi language responses
3. Test different crop conditions
4. Explore the AI assistant capabilities
5. Track your farm data over time

## ⚡ Pro Tips

- **Bookmark:** Add to your browser favorites
- **Mobile:** Works great on phone browsers
- **Offline:** Backend needs to be running, but data is local
- **Privacy:** All data stored locally in your database
- **Speed:** Local AI means instant responses

---

**Happy Farming! 🌾**

Need more details? Check out **UPGRADE_DOCUMENTATION.md** for comprehensive information.
