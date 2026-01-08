import React, { useState } from 'react';
import {
    Globe,
    Mail,
    Lock,
    ArrowRight,
    CheckCircle2
} from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';

export const DropshipperLogin: React.FC = () => {
    const navigate = useNavigate();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const handleLogin = (e: React.FormEvent) => {
        e.preventDefault();
        // Mock authentication
        navigate('/dropshipper');
    };

    return (
        <div style={{
            minHeight: '100vh',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            background: 'linear-gradient(135deg, #0f172a 0%, #1e293b 100%)',
            padding: '2rem'
        }}>
            <div style={{
                display: 'grid',
                gridTemplateColumns: '1fr 1fr',
                background: 'white',
                borderRadius: '32px',
                overflow: 'hidden',
                maxWidth: '1000px',
                width: '100%',
                boxShadow: '0 50px 100px -20px rgba(0,0,0,0.5)'
            }}>
                {/* Left Side - Visual */}
                <div style={{
                    background: 'url(https://images.unsplash.com/photo-1556761175-5973dc0f32e7?w=800&q=80) center/cover',
                    position: 'relative',
                    padding: '3rem',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between'
                }}>
                    <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(99, 102, 241, 0.9), rgba(79, 70, 229, 0.4))' }}></div>

                    <div style={{ position: 'relative', zIndex: 10 }}>
                        <Link to="/" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '0.8rem', color: 'white' }}>
                            <div style={{ width: '40px', height: '40px', background: 'white', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                <Globe color="var(--primary)" size={24} />
                            </div>
                            <span style={{ fontSize: '1.5rem', fontWeight: 800 }}>GlobalTrade</span>
                        </Link>
                    </div>

                    <div style={{ position: 'relative', zIndex: 10, color: 'white' }}>
                        <h2 style={{ fontSize: '3rem', fontWeight: 900, lineHeight: 1.1, marginBottom: '1.5rem' }}>
                            Scale your <br /> Dropshipping <br /> Empire.
                        </h2>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                            {['Zero Inventory Risk', 'Global Sourcing', 'Automated Fulfillment'].map(item => (
                                <div key={item} style={{ display: 'flex', alignItems: 'center', gap: '0.8rem' }}>
                                    <CheckCircle2 color="#4ade80" size={20} />
                                    <span style={{ fontWeight: 600, fontSize: '1.1rem' }}>{item}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Right Side - Login Form */}
                <div style={{ padding: '4rem 3rem', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                    <div style={{ marginBottom: '2.5rem' }}>
                        <h2 style={{ fontSize: '2rem', fontWeight: 800, color: '#0f172a', marginBottom: '0.5rem' }}>Partner Login</h2>
                        <p style={{ color: '#64748b' }}>Access your sourcing dashboard and manage orders.</p>
                    </div>

                    <div style={{ display: 'flex', gap: '1rem', marginBottom: '2rem' }}>
                        <button style={{
                            flex: 1,
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            gap: '0.8rem',
                            padding: '0.8rem',
                            borderRadius: '12px',
                            border: '1px solid #e2e8f0',
                            background: 'white',
                            cursor: 'pointer',
                            fontWeight: 600,
                            color: '#475569'
                        }}>
                            <img src="https://www.svgrepo.com/show/475656/google-color.svg" width="20" alt="Google" />
                            Google
                        </button>
                        <button style={{
                            flex: 1,
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            gap: '0.8rem',
                            padding: '0.8rem',
                            borderRadius: '12px',
                            border: '1px solid #e2e8f0',
                            background: 'white',
                            cursor: 'pointer',
                            fontWeight: 600,
                            color: '#475569'
                        }}>
                            <img src="https://www.svgrepo.com/show/511330/apple-173.svg" width="20" alt="Apple" />
                            Apple
                        </button>
                    </div>

                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '2rem', color: '#94a3b8' }}>
                        <div style={{ height: '1px', background: '#e2e8f0', flex: 1 }} />
                        <span style={{ fontSize: '0.8rem', fontWeight: 600 }}>OR EMAIL</span>
                        <div style={{ height: '1px', background: '#e2e8f0', flex: 1 }} />
                    </div>

                    <form onSubmit={handleLogin} style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem' }}>
                        <div>
                            <label style={{ display: 'block', fontSize: '0.9rem', fontWeight: 700, color: '#334155', marginBottom: '0.5rem' }}>Work Email</label>
                            <div style={{ position: 'relative' }}>
                                <Mail size={18} style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)', color: '#94a3b8' }} />
                                <input
                                    type="email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    required
                                    placeholder="partner@company.com"
                                    style={{
                                        width: '100%',
                                        padding: '1rem 1rem 1rem 3rem',
                                        borderRadius: '12px',
                                        border: '1px solid #cbd5e1',
                                        fontSize: '1rem',
                                        outline: 'none',
                                        background: '#f8fafc'
                                    }}
                                />
                            </div>
                        </div>

                        <div style={{ marginBottom: '0.5rem' }}>
                            <label style={{ display: 'block', fontSize: '0.9rem', fontWeight: 700, color: '#334155', marginBottom: '0.5rem' }}>Password</label>
                            <div style={{ position: 'relative' }}>
                                <Lock size={18} style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)', color: '#94a3b8' }} />
                                <input
                                    type="password"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    required
                                    placeholder="••••••••"
                                    style={{
                                        width: '100%',
                                        padding: '1rem 1rem 1rem 3rem',
                                        borderRadius: '12px',
                                        border: '1px solid #cbd5e1',
                                        fontSize: '1rem',
                                        outline: 'none',
                                        background: '#f8fafc'
                                    }}
                                />
                            </div>
                        </div>

                        <button type="submit" className="btn btn-primary" style={{ padding: '1.2rem', borderRadius: '12px', fontSize: '1.1rem', fontWeight: 700, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '0.8rem', marginTop: '1rem' }}>
                            Log In to Dashboard <ArrowRight size={20} />
                        </button>
                    </form>

                    <p style={{ marginTop: '2rem', textAlign: 'center', color: '#64748b', fontSize: '0.95rem' }}>
                        Don't have a partner account?  <Link to="/dropship/register" style={{ color: 'var(--primary)', fontWeight: 700, textDecoration: 'none' }}>Apply Now</Link>
                    </p>
                </div>
            </div>
        </div>
    );
};
