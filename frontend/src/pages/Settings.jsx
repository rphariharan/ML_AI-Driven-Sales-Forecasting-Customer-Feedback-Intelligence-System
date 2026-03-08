import React from 'react'
import { Settings as SettingsIcon, Database, Key, Bell, Shield } from 'lucide-react'

export default function Settings() {
  return (
    <div className="animate-fade-in">
        <header className="page-header">
            <h1 className="page-title">System Configuration</h1>
            <p className="page-subtitle">Manage APIs, Connections, and System Preferences</p>
        </header>

        <div className="glass-panel" style={{maxWidth: '800px'}}>
            <div style={{display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '32px', paddingBottom: '24px', borderBottom: '1px solid var(--panel-border)'}}>
                <div style={{background: 'rgba(163, 113, 247, 0.1)', color: '#a371f7', padding: '12px', borderRadius: '12px'}}>
                    <Key size={24}/>
                </div>
                <div>
                    <h3 style={{fontSize: '1.2rem', marginBottom: '4px'}}>GenAI Keys</h3>
                    <p style={{color: 'var(--text-secondary)', fontSize: '0.9rem'}}>Manage Google Gemini and OpenAI API Keys for Insight Generation.</p>
                </div>
                <button style={{marginLeft: 'auto', background: 'var(--panel-border)', border: 'none', color: '#fff', padding: '8px 16px', borderRadius: '6px', cursor: 'not-allowed', opacity: 0.5}}>Manage Keys</button>
            </div>

            <div style={{display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '32px', paddingBottom: '24px', borderBottom: '1px solid var(--panel-border)'}}>
                <div style={{background: 'rgba(88, 166, 255, 0.1)', color: '#58a6ff', padding: '12px', borderRadius: '12px'}}>
                    <Database size={24}/>
                </div>
                <div>
                    <h3 style={{fontSize: '1.2rem', marginBottom: '4px'}}>Kaggle Data Integration</h3>
                    <p style={{color: 'var(--text-secondary)', fontSize: '0.9rem'}}>Currently attached to `rohitsahoo/sales-forecasting` via System CLI.</p>
                </div>
                <button style={{marginLeft: 'auto', background: 'var(--panel-border)', border: 'none', color: '#fff', padding: '8px 16px', borderRadius: '6px', cursor: 'not-allowed', opacity: 0.5}}>Configure Data Source</button>
            </div>

            <div style={{display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '16px'}}>
                <div style={{background: 'rgba(248, 81, 73, 0.1)', color: '#f85149', padding: '12px', borderRadius: '12px'}}>
                    <Shield size={24}/>
                </div>
                <div>
                    <h3 style={{fontSize: '1.2rem', marginBottom: '4px'}}>Security & Access</h3>
                    <p style={{color: 'var(--text-secondary)', fontSize: '0.9rem'}}>Manage RBAC for dashboard viewers and editors.</p>
                </div>
                <button style={{marginLeft: 'auto', background: 'var(--panel-border)', border: 'none', color: '#fff', padding: '8px 16px', borderRadius: '6px', cursor: 'not-allowed', opacity: 0.5}}>View Access Logs</button>
            </div>
        </div>
    </div>
  )
}
