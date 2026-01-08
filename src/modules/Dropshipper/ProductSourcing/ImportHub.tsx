import React, { useState } from 'react';
import {
    Search,
    DownloadCloud,
    Loader2
} from 'lucide-react';

export const ImportHub: React.FC = () => {
    const [url, setUrl] = useState('');
    const [status, setStatus] = useState<'idle' | 'analyzing' | 'ready'>('idle');

    const handleAnalyze = () => {
        setStatus('analyzing');
        setTimeout(() => setStatus('ready'), 2000); // Simulate analysis
    };

    return (
        <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            <div>
                <h1 style={{ fontSize: '2.5rem', marginBottom: '0.5rem', fontWeight: 800 }}>Product Sourcing Hub</h1>
                <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem' }}>Import products from global marketplaces directly to your store.</p>
            </div>

            {/* URL Input */}
            <div className="card" style={{ padding: '3rem', textAlign: 'center', background: 'linear-gradient(135deg, #ffffff 0%, #f8fafc 100%)' }}>
                <div style={{ maxWidth: '700px', margin: '0 auto' }}>
                    <h3 style={{ fontSize: '1.5rem', fontWeight: 800, marginBottom: '1.5rem' }}>Paste Product URL</h3>
                    <div style={{ display: 'flex', gap: '1rem', marginBottom: '1.5rem' }}>
                        <div style={{ position: 'relative', flex: 1 }}>
                            <Search size={20} style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                            <input
                                value={url}
                                onChange={(e) => setUrl(e.target.value)}
                                placeholder="https://detail.1688.com/offer/..."
                                style={{
                                    width: '100%',
                                    padding: '1rem 1rem 1rem 3rem',
                                    borderRadius: '12px',
                                    border: '1px solid #e2e8f0',
                                    fontSize: '1rem',
                                    boxShadow: '0 4px 6px -1px rgba(0,0,0,0.05)'
                                }}
                            />
                        </div>
                        <button
                            className="btn btn-primary"
                            onClick={handleAnalyze}
                            disabled={status === 'analyzing'}
                            style={{ padding: '0 2rem', borderRadius: '12px', fontSize: '1rem' }}
                        >
                            {status === 'analyzing' ? <Loader2 className="animate-spin" /> : 'Analyze'}
                        </button>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'center', gap: '1.5rem', fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                        <span>Supported:</span>
                        <span style={{ fontWeight: 600, color: '#f97316' }}>AliExpress</span>
                        <span style={{ fontWeight: 600, color: '#f59e0b' }}>1688</span>
                        <span style={{ fontWeight: 600, color: '#000000' }}>Taobao</span>
                        <span style={{ fontWeight: 600, color: '#ff6a00' }}>Alibaba</span>
                        <span style={{ fontWeight: 600, color: '#d81e05' }}>Made In China</span>
                    </div>
                </div>
            </div>

            {/* Analysis Result */}
            {status === 'ready' && (
                <div className="card animate-fade-in" style={{ display: 'grid', gridTemplateColumns: '300px 1fr', gap: '2rem' }}>
                    <div>
                        <img
                            src="https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600"
                            style={{ width: '100%', borderRadius: '12px' }}
                            alt="Product Preview"
                        />
                    </div>
                    <div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
                            <div>
                                <h2 style={{ fontSize: '1.5rem', fontWeight: 800 }}>Premium Wireless Headphones</h2>
                                <p style={{ color: 'var(--text-muted)' }}>Supplier: Shenzhen Audio Co. Ltd</p>
                            </div>
                            <span style={{ background: 'var(--success)22', color: 'var(--success)', padding: '4px 12px', borderRadius: '50px', fontSize: '0.8rem', fontWeight: 700 }}>
                                Verified Supplier
                            </span>
                        </div>

                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1rem', marginBottom: '2rem' }}>
                            <div style={{ background: '#f8fafc', padding: '1rem', borderRadius: '12px' }}>
                                <p style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--text-muted)' }}>COST PRICE</p>
                                <p style={{ fontSize: '1.2rem', fontWeight: 800, color: 'var(--primary)' }}>৳ 1,250</p>
                            </div>
                            <div style={{ background: '#f8fafc', padding: '1rem', borderRadius: '12px' }}>
                                <p style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--text-muted)' }}>MIN. SELL PRICE</p>
                                <p style={{ fontSize: '1.2rem', fontWeight: 800 }}>৳ 2,400</p>
                            </div>
                            <div style={{ background: '#f8fafc', padding: '1rem', borderRadius: '12px' }}>
                                <p style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--text-muted)' }}>EST. MARGIN</p>
                                <p style={{ fontSize: '1.2rem', fontWeight: 800, color: 'var(--success)' }}>48%</p>
                            </div>
                        </div>

                        <div style={{ display: 'flex', gap: '1rem' }}>
                            <button className="btn btn-primary" style={{ flex: 1, padding: '1rem', borderRadius: '12px' }}>
                                <DownloadCloud size={18} /> Import to My Store
                            </button>
                            <button className="btn btn-ghost" style={{ border: '1px solid #e2e8f0', padding: '1rem', borderRadius: '12px' }}>
                                Edit Details
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};
