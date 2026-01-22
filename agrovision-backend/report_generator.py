"""
Report Generator for AgroVision
Generates PDF reports with plant disease detection results
"""
from datetime import datetime
import os

def generate_html_report(scan_data, user_data=None, include_hindi=False):
    """Generate HTML report for scan results"""
    
    # Hindi translations for common terms
    hindi_translations = {
        'Plant Disease Detection Report': 'पौधे की बीमारी का पता लगाने की रिपोर्ट',
        'Scan Details': 'स्कैन विवरण',
        'Plant Name': 'पौधे का नाम',
        'Disease': 'रोग',
        'Confidence': 'विश्वास',
        'Scan Date': 'स्कैन की तारीख',
        'Disease Information': 'रोग की जानकारी',
        'Description': 'विवरण',
        'Treatment': 'उपचार',
        'Prevention': 'रोकथाम',
        'Certified by AgroVision': 'एग्रोविज़न द्वारा प्रमाणित',
    }
    
    html = f"""
    <!DOCTYPE html>
    <html>
    <head>
        <meta charset="UTF-8">
        <title>AgroVision Disease Detection Report</title>
        <style>
            @media print {{
                body {{ margin: 0; }}
                .no-print {{ display: none; }}
            }}
            body {{
                font-family: Arial, sans-serif;
                margin: 0;
                padding: 20px;
                background: white;
            }}
            .report-container {{
                max-width: 800px;
                margin: 0 auto;
                background: white;
                border: 2px solid #22c55e;
                border-radius: 10px;
                padding: 30px;
            }}
            .header {{
                text-align: center;
                border-bottom: 3px solid #22c55e;
                padding-bottom: 20px;
                margin-bottom: 30px;
            }}
            .logo {{
                font-size: 36px;
                font-weight: bold;
                color: #22c55e;
                margin-bottom: 10px;
            }}
            .logo-subtitle {{
                color: #666;
                font-size: 14px;
            }}
            .title {{
                font-size: 24px;
                font-weight: bold;
                color: #333;
                margin-top: 20px;
            }}
            .section {{
                margin: 20px 0;
                padding: 15px;
                background: #f8f9fa;
                border-radius: 8px;
                border-left: 4px solid #22c55e;
            }}
            .section-title {{
                font-size: 18px;
                font-weight: bold;
                color: #22c55e;
                margin-bottom: 15px;
                padding-bottom: 10px;
                border-bottom: 2px solid #e5e7eb;
            }}
            .info-row {{
                display: flex;
                justify-content: space-between;
                padding: 8px 0;
                border-bottom: 1px solid #e5e7eb;
            }}
            .info-row:last-child {{
                border-bottom: none;
            }}
            .label {{
                font-weight: bold;
                color: #555;
                min-width: 150px;
            }}
            .value {{
                color: #333;
                flex: 1;
                text-align: right;
            }}
            .confidence {{
                display: inline-block;
                padding: 5px 15px;
                background: #22c55e;
                color: white;
                border-radius: 20px;
                font-weight: bold;
            }}
            .image-container {{
                text-align: center;
                margin: 20px 0;
                padding: 15px;
                background: white;
                border: 2px solid #e5e7eb;
                border-radius: 8px;
            }}
            .scan-image {{
                max-width: 100%;
                max-height: 400px;
                border-radius: 8px;
                box-shadow: 0 4px 6px rgba(0,0,0,0.1);
            }}
            .description-box {{
                padding: 15px;
                background: white;
                border: 1px solid #e5e7eb;
                border-radius: 8px;
                margin: 10px 0;
                line-height: 1.6;
            }}
            .footer {{
                text-align: center;
                margin-top: 40px;
                padding-top: 20px;
                border-top: 2px solid #e5e7eb;
            }}
            .stamp {{
                display: inline-block;
                padding: 15px 30px;
                border: 3px solid #22c55e;
                border-radius: 50%;
                transform: rotate(-15deg);
                font-weight: bold;
                color: #22c55e;
                margin: 20px 0;
            }}
            .hindi-text {{
                color: #666;
                font-size: 14px;
                margin-top: 5px;
                font-style: italic;
            }}
            ul {{
                line-height: 1.8;
                margin: 10px 0;
            }}
            li {{
                margin: 5px 0;
            }}
        </style>
    </head>
    <body>
        <div class="report-container">
            <div class="header">
                <div class="logo">🌱 AGROVISION</div>
                <div class="logo-subtitle">AI-Powered Agricultural Decision Support System</div>
                <div class="title">Plant Disease Detection Report</div>
                {f'<div class="hindi-text">{hindi_translations["Plant Disease Detection Report"]}</div>' if include_hindi else ''}
            </div>
            
            <div class="section">
                <div class="section-title">Scan Details {f'({hindi_translations["Scan Details"]})' if include_hindi else ''}</div>
                <div class="info-row">
                    <span class="label">Plant Name {f'({hindi_translations["Plant Name"]})' if include_hindi else ''}:</span>
                    <span class="value">{scan_data.get('plant', 'Unknown')}</span>
                </div>
                <div class="info-row">
                    <span class="label">Disease {f'({hindi_translations["Disease"]})' if include_hindi else ''}:</span>
                    <span class="value">{scan_data.get('disease', 'Unknown')}</span>
                </div>
                <div class="info-row">
                    <span class="label">Confidence {f'({hindi_translations["Confidence"]})' if include_hindi else ''}:</span>
                    <span class="value"><span class="confidence">{scan_data.get('confidence', 0)*100:.1f}%</span></span>
                </div>
                <div class="info-row">
                    <span class="label">Scan Date {f'({hindi_translations["Scan Date"]})' if include_hindi else ''}:</span>
                    <span class="value">{scan_data.get('scan_date', datetime.now().strftime('%Y-%m-%d %H:%M:%S'))}</span>
                </div>
                {f'''<div class="info-row">
                    <span class="label">Scanned by:</span>
                    <span class="value">{user_data.get('name', 'User')}</span>
                </div>''' if user_data else ''}
            </div>
            
            {f'''<div class="image-container">
                <img src="{scan_data.get('image_path', '')}" alt="Scanned Plant" class="scan-image" onerror="this.style.display='none'">
            </div>''' if scan_data.get('image_path') else ''}
            
            <div class="section">
                <div class="section-title">Disease Information {f'({hindi_translations["Disease Information"]})' if include_hindi else ''}</div>
                
                <h4 style="color: #22c55e; margin-top: 15px;">Description {f'({hindi_translations["Description"]})' if include_hindi else ''}:</h4>
                <div class="description-box">
                    {scan_data.get('description', 'No description available.')}
                </div>
                
                <h4 style="color: #22c55e; margin-top: 15px;">Treatment {f'({hindi_translations["Treatment"]})' if include_hindi else ''}:</h4>
                <div class="description-box">
                    {scan_data.get('treatment', 'No treatment information available.')}
                </div>
                
                <h4 style="color: #22c55e; margin-top: 15px;">Prevention {f'({hindi_translations["Prevention"]})' if include_hindi else ''}:</h4>
                <div class="description-box">
                    {scan_data.get('prevention', 'No prevention information available.')}
                </div>
            </div>
            
            <div class="footer">
                <div class="stamp">CERTIFIED {f'<br>({hindi_translations["Certified by AgroVision"]})' if include_hindi else ''}</div>
                <p style="color: #666; margin-top: 20px;">
                    This report was generated by AgroVision AI System<br>
                    Date: {datetime.now().strftime('%Y-%m-%d %H:%M:%S')}<br>
                    <strong>For agricultural purposes only</strong>
                </p>
            </div>
        </div>
    </body>
    </html>
    """
    
    return html

def save_report_html(scan_data, user_data=None, include_hindi=False, output_dir='static/reports'):
    """Save report as HTML file"""
    os.makedirs(output_dir, exist_ok=True)
    
    timestamp = datetime.now().strftime('%Y%m%d_%H%M%S')
    user_id = user_data.get('id', 'unknown') if user_data else 'unknown'
    filename = f"report_{user_id}_{timestamp}.html"
    filepath = os.path.join(output_dir, filename)
    
    html_content = generate_html_report(scan_data, user_data, include_hindi)
    
    with open(filepath, 'w', encoding='utf-8') as f:
        f.write(html_content)
    
    return filepath

def generate_pdf_report(scan_data, user_data=None, include_hindi=False, output_dir='static/reports'):
    """
    Generate PDF report using html2pdf or similar
    For now, returns HTML that can be converted to PDF on frontend
    """
    # In production, you could use libraries like:
    # - weasyprint
    # - pdfkit
    # - reportlab
    # For simplicity, we'll generate HTML that can be printed to PDF
    
    return save_report_html(scan_data, user_data, include_hindi, output_dir)

# Test function
if __name__ == '__main__':
    test_data = {
        'plant': 'Tomato',
        'disease': 'Early Blight',
        'confidence': 0.95,
        'scan_date': '2024-01-15 10:30:00',
        'image_path': 'https://via.placeholder.com/400',
        'description': 'Early blight is a common fungal disease affecting tomato plants.',
        'treatment': 'Remove infected leaves and apply fungicide.',
        'prevention': 'Practice crop rotation and avoid overhead watering.'
    }
    
    test_user = {
        'id': 1,
        'name': 'Test Farmer'
    }
    
    # Generate test report
    filepath = save_report_html(test_data, test_user, include_hindi=True)
    print(f"Test report generated: {filepath}")
