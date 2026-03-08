import os
from google import genai
from dotenv import load_dotenv

# Load API key from backend/.env
load_dotenv(os.path.join(os.path.dirname(os.path.dirname(__file__)), '.env'))

api_key = os.getenv("GEMINI_API_KEY")

def generate_narrative_insight(sales_data, nlp_data):
    """
    Real GenAI Insight Generator using Google Gemini (v2 SDK).
    """
    try:
        # Calculate some quick context metrics
        forecast_sum = sum([item['sales'] for item in sales_data.get('forecast', [])])
        historical_sum = sum([item['sales'] for item in sales_data.get('historical', [])])
        growth = ((forecast_sum - historical_sum) / historical_sum) * 100 if historical_sum > 0 else 0
        
        sent_dist = nlp_data.get('sentiment_distribution', {})
        cat_dist = nlp_data.get('category_distribution', {})
        
        dominant_sentiment = max(sent_dist, key=sent_dist.get) if sent_dist else "neutral"
        top_category = max(cat_dist, key=cat_dist.get) if cat_dist else "unknown"

        # If API key is available, call Gemini
        if api_key:
            client = genai.Client(api_key=api_key)
            prompt = f"""
            Act as an expert retail data analyst and executive reporting AI. 
            I have analyzed my company's recent eCommerce data using Time Series Forecasting and NLP on customer feedback.
            
            Here are the statistical outputs:
            1. Sales Forecasting (Next 30 Days): We project a {growth:.1f}% growth/decline compared to the previous 30 days.
            2. Customer Feedback NLP: Out of recent classified feedback, the dominant sentiment is '{dominant_sentiment}'.
            3. Sentiment Distribution: Positive ({sent_dist.get('positive', 0)}), Neutral ({sent_dist.get('neutral', 0)}), Negative ({sent_dist.get('negative', 0)}).
            4. Top Feedback Driving Factors: The most discussed category by customers is '{top_category}'.
            
            Write a concise, professional, 3-point Executive Summary narrative (about 3-4 sentences total) for the CEO dashboard. 
            Highlight the forecasted revenue direction and correlate it with the customer sentiment drivers. Mention specific areas of improvement based on the top feedback category. Format it cleanly without markdown headers. Do not include your own intro or outro.
            """
            response = client.models.generate_content(
                model='gemini-2.5-flash',
                contents=prompt
            )
            return {"narrative": response.text.strip()}
            
        else:
            # Fallback mock if no API key
            insight = f"Executive Summary (Mock Mode):\n\n"
            insight += f"1. Sales Prediction: Over the next 30 days, we forecast a {growth:.1f}% {'increase' if growth > 0 else 'decrease'} in sales compared to the previous 30 days.\n"
            insight += f"2. Customer Sentiment: The overall sentiment is predominantly '{dominant_sentiment}'.\n"
            insight += f"3. Key Drivers: The most frequently discussed topic among customers is '{top_category}'. Addressing feedback in this area could further improve the predominant sentiment."
            return {"narrative": insight}
            
    except Exception as e:
        print(f"GenAI Error: {e}")
        return {"error": str(e), "narrative": "Insight AI engine encountered an error generating the narrative. Please check the API configuration or logs."}
