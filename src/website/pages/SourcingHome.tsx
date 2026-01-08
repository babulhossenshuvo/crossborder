import React, { useState } from 'react';
import { WebsiteHeader } from '../components/WebsiteHeader';
import { WebsiteFooter } from '../components/WebsiteFooter';
import {
    Database,
    Link as LinkIcon,
    ArrowRight,
    Zap,
    TrendingUp,
    Globe,
    Truck,
    Building2,
    CheckCircle2,
    BarChart3
} from 'lucide-react';

export const SourcingHome: React.FC = () => {
    const [url, setUrl] = useState('');

    return (
        <div style={{ background: '#ffffff', minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
            <WebsiteHeader />

            {/* Hero / Sourcing Input */}
            <section style={{
                paddingTop: '180px',
                paddingBottom: '100px',
                paddingLeft: '5%',
                paddingRight: '5%',
                background: 'linear-gradient(135deg, #0f172a 0%, #1e293b 100%)',
                color: 'white'
            }}>
                <div style={{ maxWidth: '1000px', margin: '0 auto', textAlign: 'center' }}>
                    <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.6rem', color: 'var(--primary)', fontWeight: 800, textTransform: 'uppercase', fontSize: '0.8rem', letterSpacing: '0.2em', marginBottom: '1.5rem' }}>
                        <Zap size={16} fill="var(--primary)" /> Enterprise B2B Engine
                    </div>
                    <h1 style={{ fontSize: '4.5rem', fontWeight: 900, letterSpacing: '-2px', lineHeight: 1.1, marginBottom: '1.5rem', color: 'white' }}>
                        Global Sourcing <br /> <span style={{ color: 'var(--primary)' }}>Made Intelligent</span>
                    </h1>
                    <p style={{ fontSize: '1.25rem', color: '#94a3b8', lineHeight: 1.6, marginBottom: '3.5rem', maxWidth: '800px', margin: '0 auto 3.5rem' }}>
                        Direct access to 1688, AliExpress, and Global Manufacturers. <br />
                        Paste any product link to calculate landed costs, duties, and logistics instantly.
                    </p>

                    <div style={{
                        background: 'white',
                        padding: '1rem',
                        borderRadius: '100px',
                        display: 'flex',
                        gap: '0.5rem',
                        boxShadow: '0 20px 50px rgba(0,0,0,0.3)',
                        maxWidth: '900px',
                        margin: '0 auto'
                    }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem', paddingLeft: '1.5rem', flex: 1 }}>
                            <LinkIcon size={20} color="#94a3b8" />
                            <input
                                type="text"
                                value={url}
                                onChange={(e) => setUrl(e.target.value)}
                                placeholder="Paste 1688.com, AliExpress, or Alibaba product URL..."
                                style={{
                                    flex: 1,
                                    border: 'none',
                                    fontSize: '1.1rem',
                                    outline: 'none',
                                    color: '#0f172a',
                                    fontWeight: 500
                                }}
                            />
                        </div>
                        <button className="btn btn-primary" style={{ padding: '1rem 3rem', borderRadius: '100px', fontSize: '1.1rem', fontWeight: 700 }}>
                            Analyze & Source <ArrowRight size={20} />
                        </button>
                    </div>

                    <div style={{ display: 'flex', justifyContent: 'center', gap: '2rem', marginTop: '2.5rem', fontSize: '0.9rem', color: '#64748b' }}>
                        <span style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}><CheckCircle2 size={16} color="var(--success)" /> Landed Cost Calculation</span>
                        <span style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}><CheckCircle2 size={16} color="var(--success)" /> Custom Duty Estimate</span>
                        <span style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}><CheckCircle2 size={16} color="var(--success)" /> QC at Warehouse</span>
                    </div>
                </div>
            </section>

            {/* Market Stats */}
            <section style={{ padding: '0 5%', marginTop: '-50px' }}>
                <div style={{
                    maxWidth: '1200px',
                    margin: '0 auto',
                    background: 'white',
                    borderRadius: '24px',
                    padding: '2.5rem',
                    display: 'grid',
                    gridTemplateColumns: 'repeat(4, 1fr)',
                    gap: '2rem',
                    boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.08)',
                    border: '1px solid #f1f5f9'
                }}>
                    {[
                        { label: 'Current Exchange Rate', val: '৳ 121.50', sub: 'CNY to BDT', icon: TrendingUp, color: 'var(--success)' },
                        { label: 'China Air Freight', val: '৳ 650/KG', sub: 'Est. 7-10 Days', icon: Truck, color: 'var(--primary)' },
                        { label: 'Merchant Nodes', val: '24,000+', sub: 'Verified Partners', icon: Building2, color: 'var(--accent)' },
                        { label: 'Sourcing Accuracy', val: '99.98%', sub: 'AI Verification', icon: BarChart3, color: 'var(--secondary)' },
                    ].map((stat, i) => (
                        <div key={i} style={{ borderRight: i === 3 ? 'none' : '1px solid #f1f5f9', paddingRight: '1rem' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', color: '#64748b', fontSize: '0.85rem', marginBottom: '0.6rem', fontWeight: 600 }}>
                                <stat.icon size={16} color={stat.color} /> {stat.label}
                            </div>
                            <h3 style={{ fontSize: '1.8rem', fontWeight: 800, color: '#0f172a' }}>{stat.val}</h3>
                            <p style={{ fontSize: '0.8rem', color: '#94a3b8', marginTop: '0.2rem' }}>{stat.sub}</p>
                        </div>
                    ))}
                </div>
            </section>

            {/* Featured B2B Collections */}
            <section style={{ padding: '100px 5%' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '4rem' }}>
                    <div>
                        <h2 style={{ fontSize: '2.5rem', fontWeight: 800, letterSpacing: '-1px' }}>Trending Wholesalers</h2>
                        <p style={{ color: '#64748b', marginTop: '0.5rem', fontSize: '1.1rem' }}>High-yield products for your retail or dropshipping business.</p>
                    </div>
                    <button className="btn btn-ghost" style={{ background: 'white', fontWeight: 700 }}>View Marketplace <ArrowRight size={18} /></button>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '2rem' }}>
                    {[1, 2, 3].map((i) => (
                        <div key={i} className="card" style={{ padding: '0', borderRadius: '24px', overflow: 'hidden', border: '1px solid #f1f5f9' }}>
                            <div style={{ height: '240px', background: '#f8fafc', position: 'relative' }}>
                                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', height: '100%' }}>
                                    <div style={{ borderRight: '1px solid #ffffff', padding: '1px' }}><img src={`https://images.unsplash.com/photo-${1500000000000 + i}?w=300`} style={{ width: '100%', height: '100%', objectFit: 'cover' }} /></div>
                                    <div style={{ display: 'grid', gridTemplateRows: '1fr 1fr' }}>
                                        <div style={{ borderBottom: '1px solid #ffffff' }}><img src={`https://images.unsplash.com/photo-${1600000000000 + i}?w=300`} style={{ width: '100%', height: '100%', objectFit: 'cover' }} /></div>
                                        <div><img src={`https://images.unsplash.com/photo-${1700000000000 + i}?w=300`} style={{ width: '100%', height: '100%', objectFit: 'cover' }} /></div>
                                    </div>
                                </div>
                                <div style={{ position: 'absolute', top: '1.5rem', left: '1.5rem', background: 'white', padding: '0.5rem 1rem', borderRadius: '12px', fontWeight: 800, fontSize: '0.8rem' }}>
                                    WH-GUANGZHOU-A{i}
                                </div>
                            </div>
                            <div style={{ padding: '2rem' }}>
                                <h4 style={{ fontSize: '1.3rem', fontWeight: 800, marginBottom: '0.5rem' }}>Consumer Electronics Bundle</h4>
                                <p style={{ color: '#64748b', fontSize: '0.9rem', marginBottom: '1.5rem' }}>Minimum Order: 50 Units | Est. Margin: 45%</p>
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                    <div>
                                        <p style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--text-muted)' }}>BULK PRICE</p>
                                        <p style={{ fontSize: '1.2rem', fontWeight: 800, color: 'var(--primary)' }}>৳ 12,450 <span style={{ fontSize: '0.8rem', fontWeight: 500, color: '#94a3b8' }}>/ unit</span></p>
                                    </div>
                                    <button className="btn btn-primary" style={{ padding: '0.8rem 1.2rem' }}>Source All</button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* Global Map Section */}
            <section style={{ padding: '80px 5%', background: '#f8fafc' }}>
                <div style={{
                    display: 'grid',
                    gridTemplateColumns: '1fr 1.2fr',
                    gap: '5rem',
                    alignItems: 'center',
                    maxWidth: '1200px',
                    margin: '0 auto'
                }}>
                    <div>
                        <div style={{ width: '56px', height: '56px', background: 'var(--primary)', borderRadius: '16px', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1.5rem' }}>
                            <Globe color="white" size={32} />
                        </div>
                        <h2 style={{ fontSize: '2.5rem', fontWeight: 800, letterSpacing: '-1px', marginBottom: '1.5rem' }}>Our Global Infrastructure</h2>
                        <p style={{ fontSize: '1.1rem', color: '#475569', lineHeight: 1.6, marginBottom: '2rem' }}>
                            We operate our own fulfillment clusters in **Guangzhou, Shenzhen, and Hong Kong**.
                            Combined with our proprietary Air Cargo pipeline, we ensure your B2B inventory moves faster than any agent.
                        </p>
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
                            <div className="card" style={{ background: 'white', border: 'none' }}>
                                <h4 style={{ fontWeight: 800, marginBottom: '0.4rem' }}>Active Shards</h4>
                                <p style={{ fontSize: '1.8rem', fontWeight: 900, color: 'var(--primary)' }}>12 Nodes</p>
                            </div>
                            <div className="card" style={{ background: 'white', border: 'none' }}>
                                <h4 style={{ fontWeight: 800, marginBottom: '0.4rem' }}>Daily Capacity</h4>
                                <p style={{ fontSize: '1.8rem', fontWeight: 900, color: 'var(--success)' }}>4 \u2708 Cargo</p>
                            </div>
                        </div>
                    </div>
                    <div style={{ position: 'relative' }}>
                        <div style={{
                            width: '100%',
                            height: '400px',
                            background: '#1e293b',
                            borderRadius: '32px',
                            overflow: 'hidden',
                            boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)'
                        }}>
                            {/* Decorative Map Placeholder */}
                            <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: 0.2 }}>
                                <Database size={200} color="white" />
                            </div>
                            <div style={{ position: 'absolute', top: '20%', left: '30%', width: '12px', height: '12px', background: 'var(--primary)', borderRadius: '50%', boxShadow: '0 0 20px var(--primary)' }} />
                            <div style={{ position: 'absolute', bottom: '30%', right: '20%', width: '12px', height: '12px', background: 'var(--primary)', borderRadius: '50%', boxShadow: '0 0 20px var(--primary)' }} />
                            <div style={{ position: 'absolute', top: '40%', right: '40%', width: '12px', height: '12px', background: 'var(--success)', borderRadius: '50%', boxShadow: '0 0 20px var(--success)' }} />
                        </div>
                    </div>
                </div>
            </section>

            <WebsiteFooter />
        </div>
    );
};
