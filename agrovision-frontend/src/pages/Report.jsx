import React, { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import api from '../services/api';
import { Leaf, Download, Share2, AlertCircle, CheckCircle, Calendar, Activity, Shield, Droplet } from 'lucide-react';
import { translate } from '../utils/translations';
import LoadingLeaf from '../components/LoadingLeaf';
import { useLanguage } from '../context/LanguageContext';


const Report = () => {
  const location = useLocation();
  const reportData = location.state?.reportData;
  const [data, setData] = useState(reportData || null);
  const [loading, setLoading] = useState(!reportData);
  const [error, setError] = useState('');
  const { language, changeLanguage } = useLanguage();

  useEffect(() => {
    if (!reportData) {
      api.get('/report')
        .then(res => {
          setData(res.data);
          setLoading(false);
        })
        .catch(() => {
          setError('Failed to load report data');
          setLoading(false);
        });
    }
  }, [reportData]);

  const handlePrint = () => {
    window.print();
  };

  const handleDownloadPDF = () => {
    window.print();
  };

  // Calculate severity based on confidence and disease type
  const getSeverity = () => {
    if (!data) return 'unknown';
    
    // Check if severity is provided in data
    if (data.severity) {
      return data.severity;
    }
    
    const isHealthy = data.disease?.toLowerCase().includes('healthy') || 
                      data.class?.toLowerCase().includes('healthy');
    if (isHealthy) return 'healthy';
    
    const confidence = data.confidence || 0;
    if (confidence > 0.9) return 'critical';
    if (confidence > 0.7) return 'severe';
    if (confidence > 0.5) return 'moderate';
    return 'mild';
  };
  
  // Calculate health score: 100 - (confidence * severity_factor)
  const calculateHealthScore = () => {
    if (!data) return 0;
    
    const severity = getSeverity();
    const confidence = data.confidence || 0;
    
    // For healthy plants, health score is high
    if (severity === 'healthy') {
      return Math.round(confidence * 100);
    }
    
    // For diseased plants, apply severity factor
    const severityFactors = {
      'mild': 0.5,
      'moderate': 0.7,
      'severe': 0.85,
      'critical': 1.0,
      'unknown': 0.6
    };
    
    const factor = severityFactors[severity] || 0.6;
    const healthScore = 100 - Math.round(confidence * factor * 100);
    
    return Math.max(0, Math.min(100, healthScore));
  };

  const getSeverityColor = (severity) => {
    const colors = {
      healthy: 'text-agro-600 bg-agro-50 border-agro-300',
      mild: 'text-yellow-600 bg-yellow-50 border-yellow-300',
      moderate: 'text-orange-600 bg-orange-50 border-orange-300',
      severe: 'text-red-600 bg-red-50 border-red-300',
      critical: 'text-red-700 bg-red-100 border-red-400',
      unknown: 'text-gray-600 bg-gray-50 border-gray-300'
    };
    return colors[severity] || colors.unknown;
  };

  if (loading) return (
    <div className="flex items-center justify-center min-h-screen">
      <LoadingLeaf size="lg" message="Generating report..." />
    </div>
  );
  
  if (error) return (
    <div className="text-center mt-10">
      <div className="inline-block p-6 bg-red-50 border-2 border-red-300 rounded-xl">
        <AlertCircle className="w-12 h-12 text-red-600 mx-auto mb-4" />
        <p className="text-red-600 text-lg font-semibold">{error}</p>
      </div>
    </div>
  );
  
  if (!data) return null;

  const severity = getSeverity();
  const healthScore = data.health_score || data.healthScore || calculateHealthScore();
  const confidenceScore = Math.round((data.confidence || 0) * 100);
  const plant = data.plant || data.plantName || 'Unknown Plant';
  const disease = data.disease || data.disease_name || data.class || 'Unknown Condition';
  const pesticide = data.pesticide || {};

  return (
    <>
      {/* Print-specific CSS for single-page layout */}
      <style>{`
        @media print {
          * {
            -webkit-print-color-adjust: exact !important;
            print-color-adjust: exact !important;
          }
          body {
            margin: 0;
            padding: 0;
          }
          .no-break {
            page-break-inside: avoid !important;
            break-inside: avoid !important;
          }
          @page {
            size: A4 portrait;
            margin: 8mm;
          }
          .print\\:compact-spacing {
            padding: 0.3rem !important;
            margin: 0.2rem 0 !important;
          }
          .print\\:text-sm {
            font-size: 0.7rem !important;
            line-height: 1.2 !important;
          }
          .print\\:text-xs {
            font-size: 0.6rem !important;
            line-height: 1.1 !important;
          }
          .print\\:hidden {
            display: none !important;
          }
          .print\\:grid-cols-2 {
            grid-template-columns: repeat(2, 1fr) !important;
            gap: 0.25rem !important;
          }
          .print\\:grid-cols-3 {
            grid-template-columns: repeat(3, 1fr) !important;
            gap: 0.25rem !important;
          }
          .print\\:p-2 {
            padding: 0.5rem !important;
          }
          .print\\:p-1 {
            padding: 0.25rem !important;
          }
          .print\\:mb-1 {
            margin-bottom: 0.25rem !important;
          }
          .print\\:space-y-1 > * + * {
            margin-top: 0.25rem !important;
          }
        }
      `}</style>
      <div className="max-w-5xl mx-auto bg-white print:bg-white print:shadow-none p-8 my-8 print:p-0 print:my-0">
      {/* Language Selector - Hide on print */}
      <div className="print:hidden mb-6 flex justify-end gap-2">
        <button
          onClick={() => changeLanguage('en')}
          className={`px-4 py-2 rounded-lg font-medium ${language === 'en' ? 'bg-agro-500 text-white' : 'bg-gray-200 text-gray-700'}`}
        >
          English
        </button>
        <button
          onClick={() => changeLanguage('hi')}
          className={`px-4 py-2 rounded-lg font-medium ${language === 'hi' ? 'bg-agro-500 text-white' : 'bg-gray-200 text-gray-700'}`}
        >
          हिन्दी
        </button>
        <button
          onClick={() => changeLanguage('gu')}
          className={`px-4 py-2 rounded-lg font-medium ${language === 'gu' ? 'bg-agro-500 text-white' : 'bg-gray-200 text-gray-700'}`}
        >
          ગુજરાતી
        </button>
      </div>

      {/* Report Container */}
      <div className="border-4 border-agro-500 rounded-2xl overflow-hidden shadow-2xl print:border-2 print:rounded-none no-break">
        {/* Report Header */}
        <div className="bg-gradient-to-r from-agro-600 to-agro-500 text-white p-8 print:compact-spacing print:p-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="p-4 bg-white/20 rounded-2xl backdrop-blur-sm">
                <Leaf className="w-12 h-12" />
              </div>
              <div>
                <h1 className="text-4xl font-extrabold tracking-wide">AgroVision</h1>
                <p className="text-agro-100 text-sm">AI-Powered Agricultural Intelligence</p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-sm text-agro-100">{translate('report', 'report', language)}</p>
              <p className="text-2xl font-bold">#{Math.floor(Math.random() * 10000).toString().padStart(4, '0')}</p>
            </div>
          </div>
        </div>

        {/* Report Content */}
        <div className="p-8 space-y-8 print:p-3 print:space-y-2">
          {/* Scan Information */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 print:grid-cols-2 print:gap-2 no-break">
            <div className="space-y-4">
              <div className="flex items-center gap-3 p-4 bg-agro-50 rounded-lg border border-agro-200">
                <Calendar className="w-6 h-6 text-agro-600" />
                <div>
                  <p className="text-sm text-gray-600">{translate('report', 'scanDate', language)}</p>
                  <p className="font-bold text-lg">{data.scan_date || new Date().toLocaleDateString()}</p>
                </div>
              </div>
              
              <div className="flex items-center gap-3 p-4 bg-blue-50 rounded-lg border border-blue-200">
                <Leaf className="w-6 h-6 text-blue-600" />
                <div>
                  <p className="text-sm text-gray-600">{translate('crops', 'plant', language)}</p>
                  <p className="font-bold text-lg">{plant}</p>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <div className={`flex items-center gap-3 p-4 rounded-lg border-2 ${getSeverityColor(severity)}`}>
                {severity === 'healthy' ? (
                  <CheckCircle className="w-6 h-6" />
                ) : (
                  <AlertCircle className="w-6 h-6" />
                )}
                <div>
                  <p className="text-sm">{translate('diseases', 'severity', language)}</p>
                  <p className="font-bold text-lg uppercase">{translate('severity', severity, language)}</p>
                </div>
              </div>

              <div className="flex items-center gap-3 p-4 bg-purple-50 rounded-lg border border-purple-200">
                <Activity className="w-6 h-6 text-purple-600" />
                <div>
                  <p className="text-sm text-gray-600">{translate('report', 'confidence', language)}</p>
                  <p className="font-bold text-lg">{confidenceScore}%</p>
                </div>
              </div>
            </div>
          </div>

          {/* Disease Information */}
          <div className="bg-gradient-to-br from-gray-50 to-agro-50 p-6 rounded-xl border-2 border-agro-200 print:p-2 no-break">
            <h2 className="text-2xl font-bold mb-4 text-agro-800 flex items-center gap-2">
              <AlertCircle className="w-6 h-6" />
              {translate('diseases', 'disease', language)}
            </h2>
            <div className="p-4 bg-white rounded-lg">
              <span className="text-2xl font-bold text-agro-700">{disease}</span>
            </div>
          </div>

          {/* Health Score Visualization */}
          <div className="bg-white p-6 rounded-xl border-2 border-gray-200 print:p-2 no-break">
            <h3 className="text-xl font-bold mb-4 flex items-center gap-2 print:text-sm print:mb-1">
              <Activity className="w-5 h-5 text-agro-600" />
              {translate('report', 'healthScore', language)}
            </h3>
            <div className="relative pt-1">
              <div className="flex mb-2 items-center justify-between print:mb-1">
                <div>
                  <span className="text-xs font-semibold inline-block py-1 px-2 uppercase rounded-full text-agro-600 bg-agro-200">
                    {translate('report', 'healthScore', language)}
                  </span>
                </div>
                <div className="text-right">
                  <span className={`text-2xl font-bold inline-block print:text-sm ${
                    healthScore >= 80 ? 'text-green-600' :
                    healthScore >= 60 ? 'text-yellow-600' :
                    healthScore >= 40 ? 'text-orange-600' : 'text-red-600'
                  }`}>
                    {healthScore}%
                  </span>
                </div>
              </div>
              <div className="overflow-hidden h-6 text-xs flex rounded-full bg-gray-200 print:h-4">
                <div
                  style={{ width: `${healthScore}%` }}
                  className={`shadow-none flex flex-col text-center whitespace-nowrap text-white justify-center transition-all ${
                    healthScore >= 80 ? 'bg-gradient-to-r from-green-500 to-green-600' :
                    healthScore >= 60 ? 'bg-gradient-to-r from-yellow-500 to-yellow-600' :
                    healthScore >= 40 ? 'bg-gradient-to-r from-orange-500 to-orange-600' :
                    'bg-gradient-to-r from-red-500 to-red-600'
                  }`}
                ></div>
              </div>
              <div className="mt-2 text-center print:text-xs">
                <span className="text-sm text-gray-600 print:text-xs">
                  {healthScore >= 80 ? '🟢 Excellent Health' :
                   healthScore >= 60 ? '🟡 Good Health' :
                   healthScore >= 40 ? '🟠 Fair Health' : '🔴 Poor Health'}
                </span>
              </div>
            </div>
          </div>

          {/* Treatment and Prevention */}
          {data.treatment || data.prevention || data.description ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 print:grid-cols-3 print:gap-2 no-break">
              {/* Description */}
              {data.description && (
                <div className="bg-blue-50 p-6 rounded-xl border-2 border-blue-200 print:p-2">
                  <h3 className="text-lg font-bold mb-3 text-blue-800 flex items-center gap-2 print:text-sm print:mb-1">
                    <Leaf className="w-5 h-5 print:w-3 print:h-3" />
                    {translate('diseases', 'description', language)}
                  </h3>
                  <p className="text-sm text-gray-700 leading-relaxed print:text-xs">{data.description}</p>
                </div>
              )}

              {/* Treatment */}
              {data.treatment && (
                <div className="bg-orange-50 p-6 rounded-xl border-2 border-orange-200 print:p-2">
                  <h3 className="text-lg font-bold mb-3 text-orange-800 flex items-center gap-2 print:text-sm print:mb-1">
                    <Droplet className="w-5 h-5 print:w-3 print:h-3" />
                    {translate('diseases', 'treatment', language)}
                  </h3>
                  {Array.isArray(data.treatment) ? (
                    <ul className="text-sm text-gray-700 space-y-2 print:text-xs print:space-y-1">
                      {data.treatment.slice(0, 5).map((item, index) => (
                        <li key={index} className="flex items-start">
                          <span className="text-orange-600 mr-2">•</span>
                          <span className="flex-1">{item}</span>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="text-sm text-gray-700 leading-relaxed print:text-xs">{data.treatment}</p>
                  )}
                </div>
              )}

              {/* Prevention */}
              {data.prevention && (
                <div className="bg-agro-50 p-6 rounded-xl border-2 border-agro-200 print:p-2">
                  <h3 className="text-lg font-bold mb-3 text-agro-800 flex items-center gap-2 print:text-sm print:mb-1">
                    <Shield className="w-5 h-5 print:w-3 print:h-3" />
                    {translate('diseases', 'prevention', language)}
                  </h3>
                  {Array.isArray(data.prevention) ? (
                    <ul className="text-sm text-gray-700 space-y-2 print:text-xs print:space-y-1">
                      {data.prevention.slice(0, 5).map((item, index) => (
                        <li key={index} className="flex items-start">
                          <span className="text-agro-600 mr-2">•</span>
                          <span className="flex-1">{item}</span>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="text-sm text-gray-700 leading-relaxed print:text-xs">{data.prevention}</p>
                  )}
                </div>
              )}
            </div>
          ) : null}

          {/* Pesticide Information */}
          {pesticide && pesticide.name && pesticide.name !== 'None required' && (
            <div className="bg-gradient-to-br from-yellow-50 to-amber-50 p-6 rounded-xl border-2 border-yellow-300 print:p-2 no-break">
              <h3 className="text-xl font-bold mb-4 text-yellow-800 flex items-center gap-2 print:text-sm print:mb-1">
                <Droplet className="w-6 h-6 print:w-4 print:h-4" />
                Recommended Pesticide
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 print:grid-cols-2 print:gap-2">
                <div>
                  <p className="text-sm font-semibold text-gray-700 print:text-xs">Pesticide Name:</p>
                  <p className="text-base text-gray-900 font-bold print:text-xs">{pesticide.name}</p>
                </div>
                {pesticide.dose_per_litre && (
                  <div>
                    <p className="text-sm font-semibold text-gray-700 print:text-xs">Dosage per Litre:</p>
                    <p className="text-base text-gray-900 print:text-xs">{pesticide.dose_per_litre}</p>
                  </div>
                )}
                {pesticide.dose_per_acre && (
                  <div>
                    <p className="text-sm font-semibold text-gray-700 print:text-xs">Dosage per Acre:</p>
                    <p className="text-base text-gray-900 print:text-xs">{pesticide.dose_per_acre}</p>
                  </div>
                )}
                {pesticide.phi && (
                  <div>
                    <p className="text-sm font-semibold text-gray-700 print:text-xs">Pre-Harvest Interval (PHI):</p>
                    <p className="text-base text-gray-900 print:text-xs">{pesticide.phi}</p>
                  </div>
                )}
                {pesticide.spray_frequency && (
                  <div>
                    <p className="text-sm font-semibold text-gray-700 print:text-xs">Spray Frequency:</p>
                    <p className="text-base text-gray-900 print:text-xs">{pesticide.spray_frequency}</p>
                  </div>
                )}
              </div>
              {pesticide.safety && pesticide.safety.length > 0 && (
                <div className="mt-4 print:mt-2">
                  <p className="text-sm font-semibold text-red-700 mb-2 print:text-xs print:mb-1">⚠️ Safety Instructions:</p>
                  <ul className="text-sm text-gray-700 space-y-1 print:text-xs">
                    {pesticide.safety.slice(0, 4).map((item, index) => (
                      <li key={index} className="flex items-start">
                        <span className="text-red-600 mr-2">•</span>
                        <span className="flex-1">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          )}

          {/* Footer */}
          <div className="pt-6 border-t-2 border-gray-200">
            <div className="flex items-center justify-between">
              <div className="text-sm text-gray-600">
                <p className="font-semibold">Generated by AgroVision AI</p>
                <p className="text-xs mt-1">This report is for informational purposes only. Consult an agricultural expert for detailed diagnosis.</p>
              </div>
              <div className="print:hidden flex gap-3">
                <button
                  onClick={handleDownloadPDF}
                  className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-agro-500 to-agro-600 text-white rounded-xl font-bold shadow-lg hover:shadow-agro-500/50 transition-all"
                >
                  <Download className="w-5 h-5" />
                  {translate('common', 'download', language)} PDF
                </button>
                <button
                  onClick={() => {/* Share functionality */}}
                  className="flex items-center gap-2 px-6 py-3 bg-white border-2 border-agro-500 text-agro-700 rounded-xl font-bold shadow-lg hover:bg-agro-50 transition-all"
                >
                  <Share2 className="w-5 h-5" />
                  Share
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Certified Stamp */}
        <div className="relative h-16 bg-gradient-to-r from-agro-500 to-agro-600 flex items-center justify-center print:h-8">
          <p className="text-white font-bold text-sm tracking-wider print:text-xs">
            CERTIFIED • AGROVISION AI ANALYSIS • {new Date().getFullYear()}
          </p>
        </div>
      </div>
      </div>
    </>
  );
};

export default Report;
