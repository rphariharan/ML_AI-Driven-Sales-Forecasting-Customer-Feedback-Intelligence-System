import pandas as pd
import numpy as np
from statsmodels.tsa.statespace.sarimax import SARIMAX
import os

model_path = os.path.join(os.path.dirname(os.path.dirname(__file__)), 'data', 'sales.csv')

def train_and_forecast_sales(forecast_days=30):
    try:
        df = pd.read_csv(model_path)
        df['date'] = pd.to_datetime(df['date'])
        df.set_index('date', inplace=True)
        # Resample to daily just in case
        df = df.resample('D').sum()
        
        # Train SARIMA model (p, d, q) x (P, D, Q, s)
        # Using a simpler order for speed
        model = SARIMAX(df['sales'], order=(1, 1, 1), seasonal_order=(1, 1, 1, 7))
        fitted = model.fit(disp=False)
        
        forecast = fitted.get_forecast(steps=forecast_days)
        # Safe get date index
        forecast_idx = pd.date_range(start=df.index[-1] + pd.Timedelta(days=1), periods=forecast_days)
        
        # create a return dict
        last_30_days = df.tail(30).reset_index()
        historical = [{"date": row['date'].strftime('%Y-%m-%d'), "sales": round(row['sales'], 2)} for _, row in last_30_days.iterrows()]
        
        predictions = [{"date": idx.strftime('%Y-%m-%d'), "sales": round(val, 2)} for idx, val in zip(forecast_idx, forecast.predicted_mean)]
        
        return {
            "historical": historical,
            "forecast": predictions
        }
    except Exception as e:
        print(f"Error in time series forecasting: {e}")
        return {"error": str(e)}
