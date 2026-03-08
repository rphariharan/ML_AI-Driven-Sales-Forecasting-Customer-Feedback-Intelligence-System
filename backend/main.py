from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from ml.time_series import train_and_forecast_sales
from ml.nlp import analyze_customer_feedback
from ml.genai import generate_narrative_insight
import uvicorn

app = FastAPI(title="AI Sales & Feedback Intelligence API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def health_check():
    return {"status": "ok", "message": "API is running."}

@app.get("/api/forecast")
def get_sales_forecast(days: int = 30):
    return train_and_forecast_sales(forecast_days=days)

@app.get("/api/nlp/feedback")
def get_feedback_analysis():
    return analyze_customer_feedback()

@app.get("/api/insights/narrative")
def get_ai_insights():
    sales = train_and_forecast_sales(forecast_days=30)
    nlp = analyze_customer_feedback()
    return generate_narrative_insight(sales, nlp)

if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
