import pandas as pd
import numpy as np
from sklearn.model_selection import train_test_split
from sklearn.ensemble import RandomForestClassifier
from sklearn.preprocessing import LabelEncoder
import pickle
import os

# Load the dataset
df = pd.read_csv('fertilizer_data.csv')

# Drop the unnamed first column if it exists
if 'Unnamed: 0' in df.columns:
    df = df.drop('Unnamed: 0', axis=1)

print("Dataset shape:", df.shape)
print("\nColumns:", df.columns.tolist())
print("\nFirst few rows:")
print(df.head())

# For fertilizer recommendation, we'll use the crop type to recommend fertilizer
# based on NPK values and pH
print("\nUnique crops:", df['Crop'].nunique())

# Prepare features - we'll use Crop name to recommend NPK values
X = df[['Crop']]
y_n = df['N']
y_p = df['P']
y_k = df['K']
y_ph = df['pH']

# Encode crop labels
crop_encoder = LabelEncoder()
X_encoded = crop_encoder.fit_transform(X['Crop'])

# Create a simple lookup dictionary for fertilizer recommendations
fertilizer_dict = {}
for idx, row in df.iterrows():
    crop = row['Crop']
    if crop not in fertilizer_dict:
        fertilizer_dict[crop] = {
            'N': row['N'],
            'P': row['P'],
            'K': row['K'],
            'pH': row['pH']
        }

# Create models directory if it doesn't exist
os.makedirs('models', exist_ok=True)

# Save encoder and dictionary
with open('models/crop_encoder.pkl', 'wb') as f:
    pickle.dump(crop_encoder, f)

with open('models/fertilizer_dict.pkl', 'wb') as f:
    pickle.dump(fertilizer_dict, f)

print("\nFertilizer recommendation data saved successfully!")
print("Files saved:")
print("- models/crop_encoder.pkl")
print("- models/fertilizer_dict.pkl")
print(f"\nTotal crops in fertilizer database: {len(fertilizer_dict)}")
