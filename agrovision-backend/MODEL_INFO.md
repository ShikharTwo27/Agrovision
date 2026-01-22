# Plant Disease Detection Model

## Model Information

- **Model File**: `models/best_model.h5`
- **Architecture**: CNN with 5 convolutional blocks
- **Input Shape**: (256, 256, 3)
- **Output Classes**: 38 (PlantVillage dataset)
- **Format**: Keras H5
- **Framework**: TensorFlow 2.16.2, Keras 3.12.0
- **Total Parameters**: 1,854,694 (7.08 MB)
- **Trainable Parameters**: 1,852,710 (7.07 MB)

## Architecture Details

The model uses a deep CNN architecture with the following layers:

1. **Input Layer**: Accepts 256x256x3 RGB images
2. **Rescaling Layer**: Normalizes pixel values to [0, 1]
3. **5 Convolutional Blocks**: Each with Conv2D, BatchNormalization, and MaxPooling/GlobalAveragePooling
   - Block 1: 32 filters
   - Block 2: 64 filters
   - Block 3: 128 filters
   - Block 4: 256 filters
   - Block 5: 512 filters
4. **Dense Layers**: Fully connected layers with dropout for classification
   - Dropout (0.5)
   - Dense (512 units, ReLU)
   - Dropout (0.3)
   - Dense (38 units, Softmax)

## Supported Disease Classes

The model can detect 38 different plant disease classes from the PlantVillage dataset:

### Apple (4 classes)
- Apple___Apple_scab
- Apple___Black_rot
- Apple___Cedar_apple_rust
- Apple___healthy

### Blueberry (1 class)
- Blueberry___healthy

### Cherry (2 classes)
- Cherry___Powdery_mildew
- Cherry___healthy

### Corn (4 classes)
- Corn___Cercospora_leaf_spot
- Corn___Common_rust
- Corn___Northern_Leaf_Blight
- Corn___healthy

### Grape (4 classes)
- Grape___Black_rot
- Grape___Esca_(Black_Measles)
- Grape___Leaf_blight
- Grape___healthy

### Orange (1 class)
- Orange___Haunglongbing_(Citrus_greening)

### Peach (2 classes)
- Peach___Bacterial_spot
- Peach___healthy

### Pepper (2 classes)
- Pepper,_bell___Bacterial_spot
- Pepper,_bell___healthy

### Potato (3 classes)
- Potato___Early_blight
- Potato___Late_blight
- Potato___healthy

### Raspberry (1 class)
- Raspberry___healthy

### Soybean (1 class)
- Soybean___healthy

### Squash (1 class)
- Squash___Powdery_mildew

### Strawberry (2 classes)
- Strawberry___Leaf_scorch
- Strawberry___healthy

### Tomato (10 classes)
- Tomato___Bacterial_spot
- Tomato___Early_blight
- Tomato___Late_blight
- Tomato___Leaf_Mold
- Tomato___Septoria_leaf_spot
- Tomato___Spider_mites
- Tomato___Target_Spot
- Tomato___Tomato_Yellow_Leaf_Curl_Virus
- Tomato___Tomato_mosaic_virus
- Tomato___healthy

## Usage

The model is automatically loaded by `app.py` at startup:

```python
from tensorflow.keras.models import load_model

MODEL_PATH = 'models/best_model.h5'
model = load_model(MODEL_PATH, compile=False)
```

### Preprocessing

Images should be preprocessed as follows:
1. Resize to 256x256 pixels
2. Convert to RGB array
3. Normalize pixel values to [0, 1] by dividing by 255.0
4. Add batch dimension

Example:
```python
from tensorflow.keras.preprocessing import image as keras_image
import numpy as np

img = keras_image.load_img('path/to/image.jpg', target_size=(256, 256))
img_array = keras_image.img_to_array(img)
img_array = np.expand_dims(img_array, axis=0) / 255.0

predictions = model.predict(img_array, verbose=0)
predicted_class_index = np.argmax(predictions[0])
confidence = float(np.max(predictions[0]))
```

## Compatibility

- **TensorFlow**: 2.16.2 (compatible with 2.10+)
- **Keras**: 3.12.0
- **NumPy**: 1.26.4
- **Python**: 3.8+
- **CPU Support**: Yes (no GPU required)
- **Platform**: Cross-platform (Windows, Linux, macOS)

## Model History

- **Previous Model**: plant_disease_model.h5 (22 MB)
  - Built with modern TensorFlow 2.16.2 and Keras 3.12.0
  - Uses standard layers without deprecated features
  
- **Current Model**: best_model.h5
  - Improved plant disease detection model
  - Fully compatible with current environment
  - CPU-optimized for efficient inference

## Performance

The model is designed for:
- **Accuracy**: Optimized for PlantVillage dataset patterns
- **Speed**: Efficient inference on CPU
- **Reliability**: No deprecated layers or compatibility issues
- **Scalability**: Can handle batch predictions

## Notes

- The model uses built-in normalization (Rescaling layer), so input images should be in [0, 255] range
- The app.py normalizes images to [0, 1] before prediction for consistency
- Batch prediction is supported for processing multiple images
- Model file size is larger than the old model due to additional regularization layers for better generalization

## Maintenance

To update or retrain the model:

1. Use the PlantVillage dataset (38 classes)
2. Maintain the same input shape (256, 256, 3)
3. Maintain the same class order as in `disease_classes.py`
4. Save in H5 format using `model.save('best_model.h5', save_format='h5')`
5. Test with the test script before deployment

## References

- PlantVillage Dataset: https://www.kaggle.com/vipoooool/new-plant-diseases-dataset
- TensorFlow Documentation: https://www.tensorflow.org/
- Keras Documentation: https://keras.io/
