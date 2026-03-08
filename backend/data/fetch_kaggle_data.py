import os
import pandas as pd
from kaggle.api.kaggle_api_extended import KaggleApi

# Paths
base_dir = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
data_dir = os.path.join(base_dir, 'data')
os.makedirs(data_dir, exist_ok=True)

def download_and_process_sales_data():
    """
    Downloads a retail sales dataset from Kaggle and formats it for our Time Series model.
    Using 'rohitsahoo/sales-forecasting' as it's a standard clean dataset for this.
    """
    print("Authenticating with Kaggle...")
    api = KaggleApi()
    api.authenticate()
    
    dataset_name = 'rohitsahoo/sales-forecasting'
    print(f"Downloading dataset: {dataset_name}...")
    api.dataset_download_files(dataset_name, path=data_dir, unzip=True)
    
    # Process the downloaded file
    raw_file = os.path.join(data_dir, 'train.csv') # that dataset has train.csv
    if os.path.exists(raw_file):
        df = pd.read_csv(raw_file)
        # Format for our backend: needs 'date' and 'sales' columns
        # The Kaggle dataset has 'Order Date' and 'Sales'
        df['date'] = pd.to_datetime(df['Order Date'], format='%d/%m/%Y')
        sales_data = df.groupby('date')['Sales'].sum().reset_index()
        sales_data.rename(columns={'Sales': 'sales'}, inplace=True)
        
        # Save to our standard sales.csv
        out_file = os.path.join(data_dir, 'sales.csv')
        sales_data.to_csv(out_file, index=False)
        print(f"Processed real sales data and saved to {out_file} ({len(sales_data)} days).")
        
        # Clean up raw file
        os.remove(raw_file)
    else:
        print(f"Error: Could not find raw file train.csv after download.")


def download_and_process_feedback_data():
    """
    Downloads real customer ecommerce reviews and maps them to our NLP format.
    Using 'nicapotato/womens-ecommerce-clothing-reviews'
    """
    api = KaggleApi()
    api.authenticate()
    
    dataset_name = 'nicapotato/womens-ecommerce-clothing-reviews'
    print(f"Downloading dataset: {dataset_name}...")
    api.dataset_download_files(dataset_name, path=data_dir, unzip=True)
    
    # Process
    raw_file = os.path.join(data_dir, 'Womens Clothing E-Commerce Reviews.csv')
    if os.path.exists(raw_file):
        df = pd.read_csv(raw_file)
        
        # We need: date, category, sentiment_label, text
        # Mapping this real dataset to our system's expected schema
        
        # 1. Text
        df['text'] = df['Review Text'].fillna('')
        df = df[df['text'] != ''] # drop empty reviews
        
        # 2. Sentiment (Map Ratings 1-5 to neg/neu/pos)
        def map_sentiment(rating):
            if rating >= 4: return 'positive'
            if rating == 3: return 'neutral'
            return 'negative'
        df['sentiment_label'] = df['Rating'].apply(map_sentiment)
        
        # 3. Category (Map Department Name to our categories loosely)
        def map_category(dept):
            dept = str(dept).lower()
            if 'tops' in dept or 'bottoms' in dept or 'dresses' in dept:
                return 'product_quality' # Generalzing clothing to product quality
            elif 'jacket' in dept or 'trend' in dept:
                return 'pricing'
            return 'customer_service' # Fallback
            
        df['category'] = df['Department Name'].apply(map_category)
        
        # 4. Date (Mock recent dates since the dataset doesn't have dates)
        import numpy as np
        from datetime import datetime, timedelta
        dates = [datetime.today() - timedelta(days=np.random.randint(0, 365)) for _ in range(len(df))]
        df['date'] = dates
        
        # Take a sample of 2000 to keep it lightweight for our real-time dashboard
        final_df = df[['date', 'category', 'sentiment_label', 'text']].sample(n=2000, random_state=42)
        
        out_file = os.path.join(data_dir, 'feedback.csv')
        final_df.to_csv(out_file, index=False)
        print(f"Processed real feedback data and saved to {out_file} ({len(final_df)} reviews).")
        
        # Clean up
        os.remove(raw_file)
    else:
        print(f"Error: Could not find raw file after download.")

if __name__ == "__main__":
    download_and_process_sales_data()
    download_and_process_feedback_data()
    print("Finished acquiring real data from Kaggle!")
