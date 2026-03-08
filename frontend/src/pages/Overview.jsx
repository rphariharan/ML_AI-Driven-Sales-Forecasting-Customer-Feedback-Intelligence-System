import React, { useEffect, useState } from 'react'
import axios from 'axios'
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  BarChart, Bar, PieChart, Pie, Cell, Legend
} from 'recharts'
import { Lightbulb, TrendingUp, BarChart2, MessageSquare, Activity } from 'lucide-react'

const API_URL = 'http://localhost:8000/api'
const COLORS = ['#58a6ff', '#238636', '#f85149', '#a371f7']

export default function Overview() {
  const [loading, setLoading] = useState(true)
  const [salesData, setSalesData] = useState(null)
  const [nlpData, setNlpData] = useState(null)
  const [insights, setInsights] = useState(null)

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [salesRes, nlpRes, insightsRes] = await Promise.all([
          axios.get(`${API_URL}/forecast?days=30`),
          axios.get(`${API_URL}/nlp/feedback`),
          axios.get(`${API_URL}/insights/narrative`)
        ])
        
        const combinedSales = [
          ...(salesRes.data.historical || []).map(d => ({ ...d, type: 'Historical' })),
          ...(salesRes.data.forecast || []).map(d => ({ ...d, type: 'Forecast', forecastSales: d.sales }))
        ]
        
        setSalesData(combinedSales)
        setNlpData(nlpRes.data)
        setInsights(insightsRes.data.narrative)
      } catch (error) {
        console.error("Error fetching data:", error)
      } finally {
        setLoading(false)
      }
    }

    fetchData()
  }, [])

  if (loading) {
    return (
      <div className="loading-container" style={{height: '60vh'}}>
        <div className="spinner"></div>
        <div>Loading Overview Data...</div>
      </div>
    )
  }

  const sentimentData = nlpData?.sentiment_distribution ? Object.entries(nlpData.sentiment_distribution).map(([name, value]) => ({ name, value })) : []
  const categoryData = nlpData?.category_distribution ? Object.entries(nlpData.category_distribution).map(([name, value]) => ({ name, value })) : []

  const totalFeedback = sentimentData.reduce((acc, curr) => acc + curr.value, 0)
  const topCategoryStr = categoryData.length > 0 ? categoryData.sort((a,b)=>b.value-a.value)[0].name : "N/A"

  return (
    <>
      <header className="page-header animate-fade-in" style={{ animationDelay: '0.1s' }}>
        <h1 className="page-title">Executive Dashboard</h1>
        <p className="page-subtitle">AI-Driven Sales Forecasting & Customer Feedback Intelligence</p>
      </header>

      <section className="stats-grid">
        <div className="glass-panel stat-card animate-fade-in" style={{ animationDelay: '0.2s' }}>
          <div className="stat-header">
            <span>Forecast Window</span>
            <div className="stat-icon"><TrendingUp size={20}/></div>
          </div>
          <div className="stat-value">30 Days</div>
        </div>
        <div className="glass-panel stat-card animate-fade-in" style={{ animationDelay: '0.3s' }}>
          <div className="stat-header">
            <span>Total Feedback Analyzed</span>
            <div className="stat-icon" style={{color: '#a371f7', background: 'rgba(163, 113, 247, 0.1)'}}><MessageSquare size={20}/></div>
          </div>
          <div className="stat-value">{totalFeedback}</div>
        </div>
        <div className="glass-panel stat-card animate-fade-in" style={{ animationDelay: '0.4s' }}>
          <div className="stat-header">
            <span>Top Feedback Category</span>
            <div className="stat-icon" style={{color: '#238636', background: 'rgba(35, 134, 54, 0.1)'}}><BarChart2 size={20}/></div>
          </div>
          <div className="stat-value" style={{fontSize: '1.5rem', textTransform: 'capitalize', marginTop: 'auto'}}>{topCategoryStr.replace('_', ' ')}</div>
        </div>
      </section>

      <section className="charts-grid animate-fade-in" style={{ animationDelay: '0.5s' }}>
        <div className="glass-panel" style={{gridColumn: '1 / -1', height: '400px'}}>
          <h2 className="chart-header"><Activity size={20} color="#58a6ff"/> Automated SARIMAX Sales Forecast</h2>
          <ResponsiveContainer width="100%" height="90%">
            <AreaChart data={salesData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
              <defs>
                <linearGradient id="colorSales" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#58a6ff" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#58a6ff" stopOpacity={0}/>
                </linearGradient>
                <linearGradient id="colorForecast" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#a371f7" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#a371f7" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#30363d" vertical={false} />
              <XAxis dataKey="date" stroke="#7d8590" tick={{fontSize: 12}} minTickGap={30} />
              <YAxis stroke="#7d8590" tick={{fontSize: 12}} />
              <Tooltip contentStyle={{backgroundColor: '#0d1117', border: 'none', borderRadius: '8px'}}/>
              <Legend />
              <Area type="monotone" name="Historical Sales" dataKey="sales" stroke="#58a6ff" strokeWidth={2} fillOpacity={1} fill="url(#colorSales)" />
              <Area type="monotone" name="Forecasted Sales" dataKey="forecastSales" stroke="#a371f7" strokeWidth={2} strokeDasharray="5 5" fillOpacity={1} fill="url(#colorForecast)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </section>

      <section className="charts-grid animate-fade-in" style={{ animationDelay: '0.6s' }}>
        <div className="glass-panel insights-panel">
          <h2 className="chart-header" style={{color: '#a371f7'}}>
            <Lightbulb size={24} color="#a371f7"/> GenAI Narrative Insights
          </h2>
          <div className="insight-text">
            {insights || "No insights generated yet. AI is analyzing the data..."}
          </div>
        </div>
      </section>
    </>
  )
}
