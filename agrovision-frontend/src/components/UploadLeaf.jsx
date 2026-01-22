import { useState } from 'react';
import { UploadCloud, X } from 'lucide-react';
import { toast } from 'react-toastify';
import { motion } from 'framer-motion';

function UploadLeaf({ onUpload }) {
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [isDragging, setIsDragging] = useState(false);

  const handleDragEnter = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(true);
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    e.stopPropagation();
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      setFile(e.dataTransfer.files[0]);
    }
  };

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      const selectedFile = e.target.files[0];
      setFile(selectedFile);
      
      // Create preview
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreview(reader.result);
      };
      reader.readAsDataURL(selectedFile);
    }
  };

  const handleRemoveFile = () => {
    setFile(null);
    setPreview(null);
  };

  const handleUpload = () => {
    if (!file) {
      toast.error('Please select an image to upload.');
      return;
    }

  const formData = new FormData();
  formData.append('file', file);
    onUpload(formData);
  };

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.98 }} 
      animate={{ opacity: 1, scale: 1 }} 
      transition={{ duration: 0.5 }}
      className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-2xl border-2 border-agro-200 dark:border-agro-800"
    >
      <h2 className="text-2xl font-bold mb-6 text-center text-agro-700 dark:text-agro-300 flex items-center justify-center gap-2">
        <UploadCloud className="w-6 h-6" />
        Upload Plant Leaf Image
      </h2>
      
      <motion.div
        className={`border-2 border-dashed rounded-xl p-8 text-center transition-all duration-300 ${
          isDragging 
            ? 'border-agro-500 bg-agro-50 dark:bg-agro-900/20' 
            : 'border-gray-300 dark:border-gray-600 hover:border-agro-400'
        }`}
        onDragEnter={handleDragEnter}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        animate={isDragging ? { scale: 1.02 } : { scale: 1 }}
        transition={{ type: 'spring', stiffness: 200, damping: 18 }}
      >
        <input
          type="file"
          id="file-upload"
          className="hidden"
          accept="image/*"
          onChange={handleFileChange}
        />
        <label htmlFor="file-upload" className="cursor-pointer">
          <motion.div
            animate={isDragging ? { scale: [1, 1.1, 1], rotate: [0, 5, -5, 0] } : { scale: 1, rotate: 0 }}
            transition={{ duration: 0.6, repeat: isDragging ? Infinity : 0 }}
            className="inline-block mb-4"
          >
            <div className="p-4 bg-gradient-to-br from-agro-100 to-agro-200 dark:from-agro-900 dark:to-agro-800 rounded-full">
              <UploadCloud className="w-12 h-12 text-agro-600 dark:text-agro-300" />
            </div>
          </motion.div>
          <p className="text-gray-600 dark:text-gray-400 text-lg">
            Drag & drop a leaf image here
          </p>
          <p className="text-sm text-gray-500 dark:text-gray-500 mt-2">
            or <span className="text-agro-600 dark:text-agro-400 font-semibold">click to browse</span>
          </p>
          <p className="text-xs text-gray-400 mt-2">Supports: JPG, PNG (Max 10MB)</p>
        </label>
      </motion.div>

      {/* Image Preview */}
      {preview && (
        <motion.div 
          initial={{ opacity: 0, y: 10 }} 
          animate={{ opacity: 1, y: 0 }} 
          transition={{ duration: 0.4 }}
          className="mt-6 relative"
        >
          <div className="relative rounded-lg overflow-hidden border-2 border-agro-300 shadow-lg">
            <img 
              src={preview} 
              alt="Preview" 
              className="w-full h-64 object-cover"
            />
            <button 
              onClick={handleRemoveFile} 
              className="absolute top-2 right-2 p-2 bg-red-500 hover:bg-red-600 text-white rounded-full shadow-lg transition-colors"
            >
              <X size={20} />
            </button>
          </div>
          <div className="mt-3 flex items-center justify-between text-sm text-gray-600 dark:text-gray-400">
            <span className="font-medium truncate">{file.name}</span>
            <span className="text-xs">({(file.size / 1024 / 1024).toFixed(2)} MB)</span>
          </div>
        </motion.div>
      )}

      <motion.button
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        onClick={handleUpload}
        disabled={!file}
        className="w-full mt-6 bg-gradient-to-r from-agro-500 to-agro-600 hover:from-agro-600 hover:to-agro-700 disabled:from-gray-400 disabled:to-gray-500 text-white font-bold py-4 px-6 rounded-xl transition-all shadow-lg hover:shadow-agro-500/50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
      >
        <motion.div
          animate={file ? { rotate: [0, 10, -10, 0] } : {}}
          transition={{ duration: 0.5 }}
        >
          🔍
        </motion.div>
        Analyze Plant Health
      </motion.button>
    </motion.div>
  );
}

export default UploadLeaf;