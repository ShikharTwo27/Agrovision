import pandas as pd
import numpy as np
from sklearn.model_selection import train_test_split
from sklearn.ensemble import RandomForestClassifier
from sklearn.preprocessing import LabelEncoder
import pickle
import os

# Load the dataset
df = pd.read_csv('crop_recommendation.csv')

print("Dataset shape:", df.shape)
print("\nColumns:", df.columns.tolist())
print("\nFirst few rows:")
print(df.head())
print("\nUnique crops:", df['label'].nunique())
print("\nCrops:", sorted(df['label'].unique()))

# Prepare features and target
X = df[['temperature', 'humidity', 'ph', 'rainfall']]
y = df['label']

# Encode labels
label_encoder = LabelEncoder()
y_encoded = label_encoder.fit_transform(y)

# Split data
X_train, X_test, y_train, y_test = train_test_split(X, y_encoded, test_size=0.2, random_state=42)

# Train Random Forest model
print("\nTraining Random Forest Classifier...")
model = RandomForestClassifier(n_estimators=100, random_state=42, n_jobs=-1)
model.fit(X_train, y_train)

# Evaluate
train_score = model.score(X_train, y_train)
test_score = model.score(X_test, y_test)
print(f"Training accuracy: {train_score:.4f}")
print(f"Testing accuracy: {test_score:.4f}")

# Create models directory if it doesn't exist
os.makedirs('models', exist_ok=True)

# Save model and encoder
with open('models/crop_recommendation_model.pkl', 'wb') as f:
    pickle.dump(model, f)

with open('models/crop_label_encoder.pkl', 'wb') as f:
    pickle.dump(label_encoder, f)

print("\nModel and encoder saved successfully!")
print("Files saved:")
print("- models/crop_recommendation_model.pkl")
print("- models/crop_label_encoder.pkl")
