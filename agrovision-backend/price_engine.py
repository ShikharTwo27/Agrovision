"""
Market Price Engine for AgroVision
Provides price analysis, trends, and predictions for crops
"""
import csv
import os
from datetime import datetime
from statistics import mean, stdev

# Path to the price dataset
DATASET_PATH = os.path.join(os.path.dirname(__file__), 'datasets', 'crop_prices.csv')

def load_price_data():
    """Load crop price data from CSV"""
    try:
        data = []
        with open(DATASET_PATH, 'r') as f:
            reader = csv.DictReader(f)
            for row in reader:
                row['Date'] = datetime.strptime(row['Date'], '%Y-%m-%d')
                row['Min_Price'] = float(row['Min_Price'])
                row['Max_Price'] = float(row['Max_Price'])
                row['Modal_Price'] = float(row['Modal_Price'])
                data.append(row)
        return data
    except Exception as e:
        print(f"Error loading price data: {e}")
        return None

def get_latest_price(crop, location=None):
    """
    Get the latest price for a specific crop
    
    Args:
        crop: Crop name (case-insensitive)
        location: Optional state or district filter
    
    Returns:
        dict with price information or None
    """
    data = load_price_data()
    if data is None:
        return None
    
    # Filter by crop (case-insensitive)
    crop_data = [row for row in data if row['Commodity'].lower() == crop.lower()]
    
    # Filter by location if provided
    if location:
        crop_data = [row for row in crop_data if 
                    location.lower() in row['State'].lower() or 
                    location.lower() in row['District'].lower()]
    
    if not crop_data:
        return None
    
    # Get latest date
    latest = max(crop_data, key=lambda x: x['Date'])
    
    return {
        'crop': crop,
        'state': latest['State'],
        'district': latest['District'],
        'market': latest['Market'],
        'date': latest['Date'].strftime('%Y-%m-%d'),
        'min_price': float(latest['Min_Price']),
        'max_price': float(latest['Max_Price']),
        'modal_price': float(latest['Modal_Price']),
        'unit': 'INR/quintal' if crop.lower() in ['rice', 'wheat', 'maize', 'cotton'] else 'INR/kg'
    }

def get_price_trend(crop, location=None, days=30):
    """
    Get price trend for a crop over specified days
    
    Args:
        crop: Crop name
        location: Optional location filter
        days: Number of days to look back
    
    Returns:
        dict with trend data
    """
    data = load_price_data()
    if data is None:
        return None
    
    # Filter by crop
    crop_data = [row for row in data if row['Commodity'].lower() == crop.lower()]
    
    # Filter by location if provided
    if location:
        crop_data = [row for row in crop_data if 
                    location.lower() in row['State'].lower() or 
                    location.lower() in row['District'].lower()]
    
    if not crop_data:
        return None
    
    # Sort by date
    crop_data = sorted(crop_data, key=lambda x: x['Date'])
    
    # Calculate trend
    prices = [row['Modal_Price'] for row in crop_data]
    if len(prices) < 2:
        trend = 'stable'
        percent_change = 0
    else:
        price_change = prices[-1] - prices[0]
        percent_change = (price_change / prices[0]) * 100
        
        if percent_change > 5:
            trend = 'rising'
        elif percent_change < -5:
            trend = 'falling'
        else:
            trend = 'stable'
    
    return {
        'crop': crop,
        'trend': trend,
        'percent_change': round(percent_change, 2),
        'data_points': len(prices),
        'price_history': [
            {
                'date': row['Date'].strftime('%Y-%m-%d'),
                'price': float(row['Modal_Price'])
            }
            for row in crop_data[-10:]  # Last 10 entries
        ]
    }

def get_weekly_average(crop, location=None):
    """Get 7-day average price for a crop"""
    data = load_price_data()
    if data is None:
        return None
    
    crop_data = [row for row in data if row['Commodity'].lower() == crop.lower()]
    
    if location:
        crop_data = [row for row in crop_data if 
                    location.lower() in row['State'].lower() or 
                    location.lower() in row['District'].lower()]
    
    if not crop_data:
        return None
    
    # Get last 7 days of data
    crop_data = sorted(crop_data, key=lambda x: x['Date'])[-7:]
    prices = [row['Modal_Price'] for row in crop_data]
    
    if not prices:
        return None
    
    avg_price = mean(prices)
    
    return {
        'crop': crop,
        'period': '7_days',
        'average_price': round(avg_price, 2),
        'min_in_period': round(min(prices), 2),
        'max_in_period': round(max(prices), 2)
    }

def get_monthly_average(crop, location=None):
    """Get 30-day average price for a crop"""
    data = load_price_data()
    if data is None:
        return None
    
    crop_data = [row for row in data if row['Commodity'].lower() == crop.lower()]
    
    if location:
        crop_data = [row for row in crop_data if 
                    location.lower() in row['State'].lower() or 
                    location.lower() in row['District'].lower()]
    
    if not crop_data:
        return None
    
    # Get all available data
    prices = [row['Modal_Price'] for row in crop_data]
    
    if not prices:
        return None
    
    avg_price = mean(prices)
    
    return {
        'crop': crop,
        'period': '30_days',
        'average_price': round(avg_price, 2),
        'min_in_period': round(min(prices), 2),
        'max_in_period': round(max(prices), 2)
    }

def predict_next_week_price(crop, location=None):
    """
    Simple moving average prediction for next week's price
    
    Args:
        crop: Crop name
        location: Optional location filter
    
    Returns:
        dict with predicted price
    """
    data = load_price_data()
    if data is None:
        return None
    
    crop_data = [row for row in data if row['Commodity'].lower() == crop.lower()]
    
    if location:
        crop_data = [row for row in crop_data if 
                    location.lower() in row['State'].lower() or 
                    location.lower() in row['District'].lower()]
    
    if not crop_data or len(crop_data) < 3:
        return None
    
    # Sort by date and get recent prices
    crop_data = sorted(crop_data, key=lambda x: x['Date'])
    recent_prices = [row['Modal_Price'] for row in crop_data[-5:]]
    
    # Simple moving average
    predicted_price = mean(recent_prices)
    
    # Add small trend adjustment
    if len(recent_prices) >= 2:
        trend = recent_prices[-1] - recent_prices[0]
        predicted_price += trend * 0.1  # 10% trend influence
    
    # Get confidence based on price volatility
    if len(recent_prices) > 1:
        volatility = stdev(recent_prices)
        confidence = max(50, min(95, 100 - (volatility / predicted_price * 100)))
    else:
        confidence = 70
    
    return {
        'crop': crop,
        'predicted_price': round(predicted_price, 2),
        'confidence': round(confidence, 2),
        'prediction_for': 'next_week',
        'based_on_data_points': len(recent_prices)
    }

def get_crop_price_summary(crop, location=None):
    """
    Get comprehensive price summary for a crop
    
    Args:
        crop: Crop name
        location: Optional location filter
    
    Returns:
        dict with all price information
    """
    latest = get_latest_price(crop, location)
    trend = get_price_trend(crop, location)
    weekly_avg = get_weekly_average(crop, location)
    monthly_avg = get_monthly_average(crop, location)
    prediction = predict_next_week_price(crop, location)
    
    return {
        'crop': crop,
        'location': location,
        'latest_price': latest,
        'trend': trend,
        'weekly_average': weekly_avg,
        'monthly_average': monthly_avg,
        'prediction': prediction
    }

# Fertilizer cost table (INR per kg)
FERTILIZER_COSTS = {
    'N': 10.5,   # Nitrogen per kg (e.g., Urea)
    'P': 18.0,   # Phosphorus per kg (e.g., DAP)
    'K': 15.5    # Potassium per kg (e.g., MOP)
}

def calculate_fertilizer_cost(n_required, p_required, k_required):
    """
    Calculate fertilizer costs based on NPK requirements
    
    Args:
        n_required: Nitrogen required in kg
        p_required: Phosphorus required in kg
        k_required: Potassium required in kg
    
    Returns:
        dict with cost breakdown
    """
    n_cost = n_required * FERTILIZER_COSTS['N']
    p_cost = p_required * FERTILIZER_COSTS['P']
    k_cost = k_required * FERTILIZER_COSTS['K']
    total_cost = n_cost + p_cost + k_cost
    
    return {
        'nitrogen': {
            'required_kg': n_required,
            'cost_per_kg': FERTILIZER_COSTS['N'],
            'total_cost': round(n_cost, 2)
        },
        'phosphorus': {
            'required_kg': p_required,
            'cost_per_kg': FERTILIZER_COSTS['P'],
            'total_cost': round(p_cost, 2)
        },
        'potassium': {
            'required_kg': k_required,
            'cost_per_kg': FERTILIZER_COSTS['K'],
            'total_cost': round(k_cost, 2)
        },
        'total_fertilizer_cost': round(total_cost, 2),
        'currency': 'INR'
    }

# Expected yield table (quintals per acre)
EXPECTED_YIELDS = {
    'rice': 25,
    'wheat': 20,
    'maize': 22,
    'cotton': 15,
    'sugarcane': 300,
    'potato': 100,
    'tomato': 150,
    'soybean': 12,
    'groundnut': 18,
    'mustard': 10
}

def calculate_profitability(crop, n_required=50, p_required=30, k_required=30, location=None):
    """
    Calculate profitability for a crop
    
    Args:
        crop: Crop name
        n_required: Nitrogen required (kg per acre)
        p_required: Phosphorus required (kg per acre)
        k_required: Potassium required (kg per acre)
        location: Optional location
    
    Returns:
        dict with profitability analysis
    """
    # Get crop price
    price_data = get_latest_price(crop, location)
    if not price_data:
        return None
    
    # Get expected yield
    expected_yield = EXPECTED_YIELDS.get(crop.lower(), 20)
    
    # Calculate fertilizer cost
    fert_cost = calculate_fertilizer_cost(n_required, p_required, k_required)
    
    # Calculate revenue (price per quintal * yield in quintals)
    modal_price = price_data['modal_price']
    expected_revenue = modal_price * expected_yield
    
    # Calculate profit
    expected_profit = expected_revenue - fert_cost['total_fertilizer_cost']
    
    # Calculate profitability score (0-100)
    profit_margin = (expected_profit / expected_revenue) * 100 if expected_revenue > 0 else 0
    profitability_score = min(100, max(0, profit_margin))
    
    # Risk score (based on price volatility and other factors)
    trend_data = get_price_trend(crop, location)
    if trend_data and 'percent_change' in trend_data:
        volatility = abs(trend_data['percent_change'])
        risk_score = min(100, volatility * 2)  # Simple risk calculation
    else:
        risk_score = 50  # Moderate risk if no trend data
    
    return {
        'crop': crop,
        'expected_yield_per_acre': expected_yield,
        'market_price_per_quintal': modal_price,
        'expected_revenue': round(expected_revenue, 2),
        'fertilizer_cost': fert_cost['total_fertilizer_cost'],
        'expected_profit': round(expected_profit, 2),
        'profitability_score': round(profitability_score, 2),
        'risk_score': round(risk_score, 2),
        'profit_margin_percent': round(profit_margin, 2),
        'currency': 'INR',
        'recommendation': 'Highly Profitable' if profitability_score > 75 else 
                         'Moderately Profitable' if profitability_score > 50 else 
                         'Low Profitability'
    }

if __name__ == '__main__':
    # Test the functions
    print("Testing Price Engine...")
    print("\n1. Latest Rice Price:")
    print(get_latest_price('Rice'))
    
    print("\n2. Wheat Price Trend:")
    print(get_price_trend('Wheat'))
    
    print("\n3. Tomato Weekly Average:")
    print(get_weekly_average('Tomato'))
    
    print("\n4. Cotton Profitability:")
    print(calculate_profitability('Cotton'))
    
    print("\n5. Fertilizer Cost (50N, 30P, 30K):")
    print(calculate_fertilizer_cost(50, 30, 30))
