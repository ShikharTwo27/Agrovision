# MobileNetV2 Plant Disease Detection Model

## Overview

This document describes the MobileNetV2-based plant disease detection model used in AgroVision for identifying 38 different plant diseases from the PlantVillage dataset.

## Model Specifications

### File Information
- **Filename**: `mobilenetv2_plantvillage.h5`
- **Location**: `agrovision-backend/models/`
- **Format**: Keras HDF5 (.h5)
- **Size**: ~21.3 MB
- **Version Control**: Tracked with Git LFS

### Architecture
- **Base Model**: Custom CNN trained for PlantVillage dataset
- **Input Shape**: (None, 256, 256, 3)
  - Single input tensor
  - 256x256 pixel RGB images
  - Values normalized to [0, 1] range
- **Output Shape**: (None, 38)
  - Softmax activation
  - 38 disease classes
- **Parameters**: 1,854,694 trainable parameters

### Compatibility
- **TensorFlow Version**: 2.16.2 (compatible with TensorFlow 2.x)
- **Python Version**: 3.12+
- **Dependencies**: 
  - tensorflow==2.16.2
  - numpy==1.26.4
  - h5py==3.11.0
  - pillow==10.3.0

## Classes

The model identifies 38 plant disease classes from the PlantVillage dataset:

### Plants Covered
- Apple (4 classes: Apple scab, Black rot, Cedar apple rust, Healthy)
- Blueberry (1 class: Healthy)
- Cherry (2 classes: Powdery mildew, Healthy)
- Corn (4 classes: Cercospora leaf spot, Common rust, Northern Leaf Blight, Healthy)
- Grape (4 classes: Black rot, Esca, Leaf blight, Healthy)
- Orange (1 class: Huanglongbing/Citrus greening)
- Peach (2 classes: Bacterial spot, Healthy)
- Pepper/Bell (2 classes: Bacterial spot, Healthy)
- Potato (3 classes: Early blight, Late blight, Healthy)
- Raspberry (1 class: Healthy)
- Soybean (1 class: Healthy)
- Squash (1 class: Powdery mildew)
- Strawberry (2 classes: Leaf scorch, Healthy)
- Tomato (10 classes: Multiple diseases + Healthy)

Full class list is available in `models/labels.json`.

## Usage

### Loading the Model

```python
from tensorflow.keras.models import load_model
import json

# Load model
model = load_model('models/mobilenetv2_plantvillage.h5', compile=False)

# Load labels
with open('models/labels.json', 'r') as f:
    labels_dict = json.load(f)
    class_names = [labels_dict[str(i)] for i in range(len(labels_dict))]
```

### Making Predictions

```python
from tensorflow.keras.preprocessing import image as keras_image
import numpy as np

# Load and preprocess image
img = keras_image.load_img('path/to/image.jpg', target_size=(256, 256))
img_array = keras_image.img_to_array(img)
img_array = np.expand_dims(img_array, axis=0) / 255.0

# Predict
predictions = model.predict(img_array)
predicted_class_idx = np.argmax(predictions[0])
confidence = np.max(predictions[0])

print(f"Predicted: {class_names[predicted_class_idx]}")
print(f"Confidence: {confidence:.2%}")
```

## Integration with AgroVision Backend

The model is integrated into the Flask backend (`app.py`) and used in the `/predict` endpoint:

1. User uploads a plant leaf image
2. Image is preprocessed to 256x256 RGB
3. Model predicts the disease class
4. Results include:
   - Plant name
   - Disease name
   - Confidence score
   - Treatment recommendations
   - Prevention measures
   - Disease information

## Verification

Run the verification script to ensure the model is working correctly:

```bash
cd agrovision-backend
python3 verify_model.py
```

This script checks:
- Model file existence and size
- Labels file correctness
- Model architecture compatibility
- Input/output shapes
- Prediction functionality
- TensorFlow compatibility

## Git LFS Configuration

The model file is tracked using Git LFS to handle the large file size efficiently:

```bash
# Initialize Git LFS (if not already done)
git lfs install

# Track .h5 files
git lfs track "*.h5"

# Commit and push as normal
git add models/mobilenetv2_plantvillage.h5
git commit -m "Add MobileNetV2 model"
git push
```

## Performance Considerations

- **Inference Time**: ~100-500ms per image (CPU)
- **Memory Usage**: ~200MB when loaded
- **Batch Processing**: Supported for multiple images
- **GPU Acceleration**: Compatible with CUDA if available

## Troubleshooting

### Model Loading Issues

If you encounter issues loading the model:

1. Verify TensorFlow is installed: `pip install tensorflow==2.16.2`
2. Check file integrity: Model should be ~21MB
3. Ensure labels.json exists in models directory
4. Run verification script: `python3 verify_model.py`

### Prediction Issues

If predictions are incorrect or produce errors:

1. Ensure image is RGB format (not RGBA or grayscale)
2. Verify image is preprocessed correctly (256x256, normalized)
3. Check model output shape matches labels count (38)

## Future Improvements

Potential enhancements for the model:

1. Fine-tuning on additional datasets
2. Data augmentation for improved generalization
3. Model quantization for faster inference
4. Support for additional plant species
5. Multi-crop simultaneous detection
6. Disease severity estimation

## References

- PlantVillage Dataset: [https://www.plantvillage.org/](https://www.plantvillage.org/)
- TensorFlow Documentation: [https://www.tensorflow.org/](https://www.tensorflow.org/)
- AgroVision Project: [https://github.com/Yash0xCode/AgroVision](https://github.com/Yash0xCode/AgroVision)

---

**Last Updated**: November 2025
**Model Version**: 1.0
**Maintainer**: AgroVision Development Team
