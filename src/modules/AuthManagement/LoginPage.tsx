import React, { useState } from 'react';
import { Lock, User, Shield, AlertCircle } from 'lucide-react';

export const LoginPage: React.FC = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    return (
        <div className="flex-center" style={{ minHeight: '100vh', background: 'linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%)', padding: '1rem' }}>
            <div className="card animate-fade-in" style={{ width: '100%', maxWidth: '450px', padding: '3.5rem', boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.08)', border: 'none' }}>
                <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
                    <div style={{ width: '70px', height: '70px', borderRadius: '20px', margin: '0 auto 1.5rem', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'var(--primary)', boxShadow: '0 10px 20px -5px var(--primary-glow)' }}>
                        <Shield size={32} color="white" />
                    </div>
                    <h2 style={{ fontSize: '2rem', marginBottom: '0.5rem', fontWeight: 700 }}>Admin Hub</h2>
                    <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>Cross-border logistics & fulfillment</p>
                </div>

                <form onSubmit={(e) => {
                    e.preventDefault();
                    // For demo purposes, accept any email/password
                    if (email && password) {
                        window.location.href = '/admin';
                    }
                }} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                    <div>
                        <label style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-primary)', marginBottom: '0.6rem', display: 'block' }}>Corporate Email</label>
                        <div style={{ position: 'relative' }}>
                            <User size={18} style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                            <input
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                placeholder="name@company.com"
                                style={{ width: '100%', padding: '0.9rem 1rem 0.9rem 2.8rem', background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '12px', color: 'var(--text-primary)', outline: 'none' }}
                            />
                        </div>
                    </div>

                    <div>
                        <label style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-primary)', marginBottom: '0.6rem', display: 'block' }}>Secure Password</label>
                        <div style={{ position: 'relative' }}>
                            <Lock size={18} style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                            <input
                                type="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                placeholder="••••••••"
                                style={{ width: '100%', padding: '0.9rem 1rem 0.9rem 2.8rem', background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '12px', color: 'var(--text-primary)', outline: 'none' }}
                            />
                        </div>
                    </div>

                    <button type="submit" className="btn btn-primary" style={{ width: '100%', justifyContent: 'center', padding: '1rem', marginTop: '0.5rem', borderRadius: '12px', fontSize: '1rem', fontWeight: 600 }}>
                        Sign In to Dashboard
                    </button>
                </form>

                <div style={{ marginTop: '2.5rem', padding: '1rem', background: '#f1f5f9', borderRadius: '12px', display: 'flex', gap: '0.8rem', alignItems: 'center' }}>
                    <AlertCircle size={18} color="var(--primary)" />
                    <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', lineHeight: '1.4' }}>Security Protocol: Multi-factor authentication may be required for remote IPs.</p>
                </div>
            </div>
            <style>{`
                @media (max-width: 640px) {
                    .card {
                        padding: 2rem !important;
                    }
                }
            `}</style>
        </div>
    );
};
