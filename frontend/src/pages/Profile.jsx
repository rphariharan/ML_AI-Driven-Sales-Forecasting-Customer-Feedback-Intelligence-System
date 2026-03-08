import React from 'react'
import { User, Mail, Briefcase, Award } from 'lucide-react'

export default function Profile() {
  return (
    <div className="animate-fade-in">
        <header className="page-header">
            <h1 className="page-title">User Profile</h1>
            <p className="page-subtitle">Executive account details</p>
        </header>

        <div className="glass-panel" style={{maxWidth: '800px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '24px', padding: '48px 24px'}}>
            
            <div style={{
                width: '120px', 
                height: '120px', 
                borderRadius: '50%', 
                background: 'linear-gradient(135deg, #58a6ff, #a371f7)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#fff',
                marginBottom: '16px'
            }}>
                <User size={64}/>
            </div>

            <div style={{textAlign: 'center'}}>
                <h2 style={{fontSize: '2rem', marginBottom: '8px'}}>System Administrator</h2>
                <div style={{display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', color: 'var(--text-secondary)'}}>
                    <Briefcase size={16}/> VP of Operations
                </div>
            </div>

            <div style={{display: 'flex', gap: '40px', marginTop: '32px', borderTop: '1px solid var(--panel-border)', paddingTop: '32px', width: '100%', justifyContent: 'center'}}>
                <div style={{textAlign: 'center'}}>
                    <div style={{color: 'var(--text-secondary)', marginBottom: '8px'}}>Assigned Role</div>
                    <div style={{fontWeight: 600, color: 'var(--accent-color)', display: 'flex', alignItems: 'center', gap: '8px', justifyContent: 'center'}}>
                        <Award size={18}/> Super Admin
                    </div>
                </div>
                <div style={{textAlign: 'center'}}>
                    <div style={{color: 'var(--text-secondary)', marginBottom: '8px'}}>Data Access</div>
                    <div style={{fontWeight: 600}}>Global (All Regions)</div>
                </div>
            </div>

        </div>
    </div>
  )
}
