import pandas as pd
import numpy as np
from datetime import datetime, timedelta
import random
import os

def generate_sales_data(filepath='sales.csv', days=365*2):
    np.random.seed(42)
    start_date = datetime.today() - timedelta(days=days)
    dates = [start_date + timedelta(days=i) for i in range(days)]
    
    # Base trend + weekly seasonality + yearly seasonality + noise
    t = np.arange(days)
    trend = 1000 + 2 * t
    weekly = 300 * np.sin(2 * np.pi * t / 7)
    yearly = 800 * np.sin(2 * np.pi * t / 365.25)
    noise = np.random.normal(0, 150, days)
    
    sales = trend + weekly + yearly + noise
    sales = np.maximum(sales, 0) # Ensure no negative sales
    
    df = pd.DataFrame({'date': dates, 'sales': sales})
    df.to_csv(filepath, index=False)
    print(f"Generated {filepath} with {days} rows.")
    return df

def generate_feedback_data(filepath='feedback.csv', num_samples=1000):
    random.seed(42)
    categories = ['shipping', 'product_quality', 'customer_service', 'pricing']
    
    sentiments = ['positive', 'neutral', 'negative']
    
    templates = {
        'shipping': {
            'positive': ["Arrived fast!", "Quick delivery, thanks.", "Got here sooner than expected."],
            'neutral': ["Standard shipping time.", "Arrived on the scheduled day.", "Shipping was okay."],
            'negative': ["Where is my package?", "Took way too long to arrive.", "Delayed shipping, very unhappy."]
        },
        'product_quality': {
            'positive': ["Excellent quality!", "Works perfectly, highly recommend.", "Best purchase ever."],
            'neutral': ["It gets the job done.", "Average quality for the price.", "It's fine."],
            'negative': ["Broke after one use.", "Terrible quality, do not buy.", "Looks cheap."]
        },
        'customer_service': {
            'positive': ["Support team was very helpful.", "Resolved my issue immediately.", "Great communication."],
            'neutral': ["Support got back to me eventually.", "Typical customer service experience.", "They answered mostly."],
            'negative': ["Rude agent on the phone.", "No one replied to my email.", "Unhelpful support."]
        },
        'pricing': {
            'positive': ["Great value for money.", "Super cheap and good.", "A real bargain!"],
            'neutral': ["Price is okay.", "Not cheap, not expensive.", "Fair pricing."],
            'negative': ["Way too expensive.", "Overpriced for what it is.", "Complete rip-off."]
        }
    }
    
    data = []
    start_date = datetime.today() - timedelta(days=365)
    for _ in range(num_samples):
        cat = random.choice(categories)
        sent = np.random.choice(sentiments, p=[0.5, 0.2, 0.3]) # More positive and negative than neutral
        text = random.choice(templates[cat][sent])
        
        # Add some random words to make it slightly varied
        date = start_date + timedelta(days=random.randint(0, 365))
        data.append({'date': date, 'category': cat, 'sentiment_label': sent, 'text': text})
        
    df = pd.DataFrame(data)
    df.to_csv(filepath, index=False)
    print(f"Generated {filepath} with {num_samples} rows.")
    return df

if __name__ == "__main__":
    os.makedirs(os.path.dirname(os.path.abspath(__file__)), exist_ok=True)
    generate_sales_data(os.path.join(os.path.dirname(__file__), 'sales.csv'))
    generate_feedback_data(os.path.join(os.path.dirname(__file__), 'feedback.csv'))
