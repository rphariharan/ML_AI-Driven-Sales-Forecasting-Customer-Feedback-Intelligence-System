import pandas as pd
import os
from collections import Counter

data_path = os.path.join(os.path.dirname(os.path.dirname(__file__)), 'data', 'feedback.csv')

def analyze_customer_feedback():
    try:
        df = pd.read_csv(data_path)
        
        # Sentiment distribution
        sentiment_counts = df['sentiment_label'].value_counts().to_dict()
        
        # Category distribution
        category_counts = df['category'].value_counts().to_dict()
        
        # Recent feedback (last 10)
        recent_feedback = df.tail(10).fillna("").to_dict(orient='records')
        
        return {
            "sentiment_distribution": sentiment_counts,
            "category_distribution": category_counts,
            "recent_feedback": recent_feedback
        }
    except Exception as e:
        return {"error": str(e)}
