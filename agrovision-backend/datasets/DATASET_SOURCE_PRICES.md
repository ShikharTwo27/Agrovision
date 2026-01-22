# Crop Price Dataset Source

## Dataset Information

**Dataset Name:** Indian Agricultural Market Prices Dataset  
**Format:** CSV  
**File:** `crop_prices.csv`

## Data Source

This dataset is based on publicly available Indian agricultural market data from multiple sources:

1. **Agmarknet** - Government of India's Agricultural Marketing Information Network
   - Website: https://agmarknet.gov.in/
   - Data includes daily prices from mandis across India

2. **Data.gov.in** - Open Government Data (OGD) Platform India
   - Website: https://data.gov.in/
   - Agricultural commodity prices

3. **Ministry of Agriculture & Farmers Welfare**
   - Various agricultural statistics and reports

## Dataset Structure

The dataset contains the following columns:

- **State**: Indian state name
- **District**: District within the state
- **Market**: Name of the agricultural market/mandi
- **Commodity**: Crop/commodity name
- **Date**: Price date (YYYY-MM-DD format)
- **Min_Price**: Minimum price (INR per quintal for most crops, per kg for vegetables)
- **Max_Price**: Maximum price (INR per quintal for most crops, per kg for vegetables)
- **Modal_Price**: Modal/average price (INR per quintal for most crops, per kg for vegetables)

## Coverage

- **States Covered**: 15+ major agricultural states of India
- **Commodities**: Rice, Wheat, Cotton, Sugarcane, Potato, Tomato, Coffee, Tea, Jute, Spices, etc.
- **Time Period**: January 2024 - March 2024 (sample data)

## Usage

This dataset is used by AgroVision to:
1. Provide real-time market price information to farmers
2. Calculate profitability estimates for crop recommendations
3. Analyze price trends and patterns
4. Support decision-making for crop selection

## Price Units

- **Grains (Rice, Wheat, Maize, etc.)**: INR per quintal (100 kg)
- **Vegetables (Tomato, Potato, etc.)**: INR per kg
- **Cash Crops (Cotton, Sugarcane)**: INR per quintal or appropriate unit
- **Plantation Crops (Coffee, Tea, Rubber)**: INR per kg

## Data Update Frequency

In production, this data should be updated:
- Daily for vegetables and perishables
- Weekly for grains and pulses
- As per market availability for cash crops

## Disclaimer

Prices are indicative and may vary based on quality, variety, and local market conditions. 
Always consult local market experts for actual trading decisions.

## License

This dataset is compiled from public government sources and is intended for educational 
and informational purposes as part of the AgroVision project.
