import React, { useEffect, useState } from 'react'
import axios from 'axios'
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend
} from 'recharts'
import { TrendingUp, Activity, FileText } from 'lucide-react'

const API_URL = 'http://localhost:8000/api'

export default function Forecasting() {
  const [loading, setLoading] = useState(true)
  const [salesData, setSalesData] = useState(null)
  
  // Forecast horizon state
  const [days, setDays] = useState(30)

  useEffect(() => {
    fetchData()
  }, [days])
  
  const fetchData = async () => {
    setLoading(true)
    try {
      const salesRes = await axios.get(`${API_URL}/forecast?days=${days}`)
      
      const combinedSales = [
        ...(salesRes.data.historical || []).map(d => ({ ...d, type: 'Historical' })),
        ...(salesRes.data.forecast || []).map(d => ({ ...d, type: 'Forecast', forecastSales: d.sales }))
      ]
      
      setSalesData(combinedSales)
    } catch (error) {
      console.error("Error fetching forecasting data:", error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="animate-fade-in">
      <header className="page-header">
        <h1 className="page-title">Sales Forecasting Control Center</h1>
        <p className="page-subtitle">Advanced Time Series Modeling using SARIMAX constraints</p>
      </header>

      <div className="charts-grid" style={{ gridTemplateColumns: '1fr', marginBottom: '32px' }}>
        <div className="glass-panel" style={{display: 'flex', gap: '20px', alignItems: 'center'}}>
           <div style={{fontWeight: 600}}>Forecast Horizon:</div>
           {[7, 14, 30, 60, 90].map(d => (
             <button 
                key={d}
                onClick={() => setDays(d)}
                style={{
                  background: days === d ? 'var(--accent-color)' : 'transparent',
                  color: days === d ? '#fff' : 'var(--text-primary)',
                  border: `1px solid ${days === d ? 'var(--accent-color)' : 'var(--panel-border)'}`,
                  padding: '8px 16px',
                  borderRadius: '20px',
                  cursor: 'pointer',
                  fontWeight: 500,
                  transition: 'all 0.2s ease'
                }}
             >
               {d} Days
             </button>
           ))}
        </div>
      </div>

      {loading ? (
        <div className="loading-container" style={{height: '400px'}}>
             <div className="spinner"></div>
             <div>Recalculating Projections...</div>
        </div>
      ) : (
        <div className="glass-panel" style={{height: '500px'}}>
          <h2 className="chart-header"><Activity size={20} color="#58a6ff"/> Projected Revenue Outlook ({days} Days)</h2>
          <ResponsiveContainer width="100%" height="90%">
            <AreaChart data={salesData} margin={{ top: 20, right: 30, left: 0, bottom: 0 }}>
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
      )}
      
      {/* Model Stats Mock - Since SARIMAX model details aren't explicitly passed in JSON currently */}
      <div className="stats-grid" style={{marginTop: '32px'}}>
          <div className="glass-panel stat-card">
            <div className="stat-header">
              <span>Model Algorithm</span>
              <div className="stat-icon"><FileText size={20}/></div>
            </div>
            <div className="stat-value" style={{fontSize: '1.4rem', marginTop: '10px'}}>SARIMAX (1,1,1)x(1,1,1,7)</div>
          </div>
          <div className="glass-panel stat-card">
            <div className="stat-header">
              <span>Confidence Interval</span>
              <div className="stat-icon" style={{color: '#a371f7', background: 'rgba(163, 113, 247, 0.1)'}}><TrendingUp size={20}/></div>
            </div>
            <div className="stat-value" style={{fontSize: '1.4rem', marginTop: '10px'}}>95%</div>
          </div>
      </div>
    </div>
  )
}
