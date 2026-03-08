import React, { useEffect, useState } from 'react'
import axios from 'axios'
import {
  BarChart, Bar, PieChart, Pie, Cell, Legend, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer
} from 'recharts'
import { MessageSquare, BarChart2 } from 'lucide-react'

const API_URL = 'http://localhost:8000/api'
const COLORS = ['#58a6ff', '#238636', '#f85149', '#a371f7']

export default function FeedbackNLP() {
  const [loading, setLoading] = useState(true)
  const [nlpData, setNlpData] = useState(null)

  useEffect(() => {
    const fetchData = async () => {
      try {
        const nlpRes = await axios.get(`${API_URL}/nlp/feedback`)
        setNlpData(nlpRes.data)
      } catch (error) {
        console.error("Error fetching NLP data:", error)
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
          <div>Analyzing Customer Sentiment...</div>
        </div>
    )
  }

  const sentimentData = nlpData?.sentiment_distribution ? Object.entries(nlpData.sentiment_distribution).map(([name, value]) => ({ name, value })) : []
  const categoryData = nlpData?.category_distribution ? Object.entries(nlpData.category_distribution).map(([name, value]) => ({ name, value })) : []

  return (
    <div className="animate-fade-in">
        <header className="page-header">
            <h1 className="page-title">Customer Feedback NLP</h1>
            <p className="page-subtitle">Natural Language Processing Classification & Sentiment Scoring</p>
        </header>

        <section className="charts-grid" style={{ marginBottom: '40px' }}>
          <div className="glass-panel" style={{height: '400px'}}>
            <h2 className="chart-header"><BarChart2 size={20} color="#238636"/> Feedback Density by Category</h2>
            <ResponsiveContainer width="100%" height="85%">
              <BarChart data={categoryData} margin={{ top: 10, right: 30, left: 0, bottom: 20 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#30363d" vertical={false}/>
                <XAxis dataKey="name" stroke="#7d8590" tick={{fontSize: 12}} angle={-15} textAnchor="end" />
                <YAxis stroke="#7d8590" tick={{fontSize: 12}} />
                <Tooltip cursor={{fill: 'rgba(255,255,255,0.05)'}} contentStyle={{backgroundColor: '#0d1117', border: '1px solid #30363d', borderRadius: '8px'}} />
                <Bar dataKey="value" fill="#238636" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
          
          <div className="glass-panel" style={{height: '400px'}}>
            <h2 className="chart-header"><MessageSquare size={20} color="#f85149"/> Global Sentiment Distribution</h2>
            <ResponsiveContainer width="100%" height="85%">
              <PieChart>
                <Pie
                  data={sentimentData}
                  cx="50%"
                  cy="50%"
                  innerRadius={80}
                  outerRadius={120}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {sentimentData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{backgroundColor: '#0d1117', borderRadius: '8px', border: '1px solid #30363d'}} />
                <Legend layout="horizontal" verticalAlign="bottom" align="center" />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </section>

        <section className="glass-panel">
            <h2 className="chart-header">Recent Classified Messages</h2>
            <div style={{overflowX: 'auto'}}>
                <table style={{width: '100%', borderCollapse: 'collapse', textAlign: 'left', marginTop: '16px'}}>
                    <thead>
                        <tr style={{borderBottom: '1px solid var(--panel-border)'}}>
                            <th style={{padding: '12px', color: 'var(--text-secondary)'}}>Date</th>
                            <th style={{padding: '12px', color: 'var(--text-secondary)'}}>Category</th>
                            <th style={{padding: '12px', color: 'var(--text-secondary)'}}>Sentiment</th>
                            <th style={{padding: '12px', color: 'var(--text-secondary)'}}>Review Text</th>
                        </tr>
                    </thead>
                    <tbody>
                        {nlpData?.recent_feedback?.map((fb, idx) => (
                            <tr key={idx} style={{borderBottom: '1px solid rgba(48, 54, 61, 0.3)'}}>
                                <td style={{padding: '12px', whiteSpace: 'nowrap'}}>{new Date(fb.date).toLocaleDateString()}</td>
                                <td style={{padding: '12px', textTransform: 'capitalize'}}>{fb.category.replace('_', ' ')}</td>
                                <td style={{padding: '12px'}}>
                                    <span style={{
                                        color: fb.sentiment_label === 'positive' ? '#58a6ff' : fb.sentiment_label === 'negative' ? '#f85149' : '#a371f7',
                                        background: fb.sentiment_label === 'positive' ? 'rgba(88, 166, 255, 0.1)' : fb.sentiment_label === 'negative' ? 'rgba(248, 81, 73, 0.1)' : 'rgba(163, 113, 247, 0.1)',
                                        padding: '4px 8px',
                                        borderRadius: '4px',
                                        fontSize: '0.85rem'
                                    }}>
                                        {fb.sentiment_label}
                                    </span>
                                </td>
                                <td style={{padding: '12px', color: 'var(--text-secondary)'}}>{fb.text}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </section>
    </div>
  )
}
