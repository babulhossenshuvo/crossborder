import React, { useState } from 'react';
import {
    Download, Calculator,
    Layers, Database, Cpu,
    Terminal, ShieldCheck, Activity, Globe, Scale
} from 'lucide-react';

export const ProductSync: React.FC = () => {
    const [url, setUrl] = useState('');
    const [isSyncing, setIsSyncing] = useState(false);

    const handleSync = () => {
        setIsSyncing(true);
        setTimeout(() => setIsSyncing(false), 2000);
    };

    return (
        <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '2.5rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <div>
                    <h1 style={{ fontSize: '2.5rem', marginBottom: '0.5rem', fontWeight: 800 }}>Massive Sync Engine</h1>
                    <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem' }}>High-concurrency data bridge for global marketplace indexing</p>
                </div>
                <div style={{ display: 'flex', gap: '1rem' }}>
                    <div className="card" style={{ padding: '0.5rem 1.2rem', display: 'flex', alignItems: 'center', gap: '0.8rem', background: 'var(--primary)08', borderColor: 'var(--primary)22' }}>
                        <Activity size={18} color="var(--primary)" />
                        <div>
                            <p style={{ fontSize: '0.7rem', color: 'var(--text-muted)', fontWeight: 600, textTransform: 'uppercase' }}>Current Throughput</p>
                            <p style={{ fontSize: '1rem', fontWeight: 800, color: 'var(--primary)' }}>125K SKU/min</p>
                        </div>
                    </div>
                </div>
            </div>

            <div className="grid-cols-3-responsive" style={{ gap: '1.5rem' }}>
                <div className="card" style={{ borderLeft: '4px solid var(--primary)' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem', marginBottom: '1rem' }}>
                        <Database size={20} color="var(--primary)" />
                        <h4 style={{ fontWeight: 700 }}>Cluster Shard A-1</h4>
                    </div>
                    <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Handling products from South China region. 40ms average sync latency.</p>
                </div>
                <div className="card" style={{ borderLeft: '4px solid var(--secondary)' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem', marginBottom: '1rem' }}>
                        <Scale size={20} color="var(--secondary)" />
                        <h4 style={{ fontWeight: 700 }}>Load Balancer</h4>
                    </div>
                    <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Currently distributing traffic across 24 worker nodes globally.</p>
                </div>
                <div className="card" style={{ borderLeft: '4px solid var(--success)' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem', marginBottom: '1rem' }}>
                        <ShieldCheck size={20} color="var(--success)" />
                        <h4 style={{ fontWeight: 700 }}>Validation Engine</h4>
                    </div>
                    <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Automated schema verification and image optimization active.</p>
                </div>
            </div>

            <div className="grid-cols-2-sidebar-responsive" style={{ gap: '2rem' }}>
                {/* Control Panel */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
                    <div className="card">
                        <h3 style={{ marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                            <Terminal size={20} color="var(--primary)" />
                            Command Hub
                        </h3>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem' }}>
                            <div>
                                <label style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '0.6rem', display: 'block' }}>Fetch Point (URL/CSV/JSON)</label>
                                <div style={{ display: 'flex', gap: '0.8rem' }}>
                                    <input
                                        type="text"
                                        value={url}
                                        onChange={(e) => setUrl(e.target.value)}
                                        placeholder="Enter market endpoint..."
                                        style={{
                                            flex: 1,
                                            padding: '0.9rem 1.2rem',
                                            borderRadius: '12px',
                                            fontSize: '0.95rem'
                                        }}
                                    />
                                    <button className="btn btn-primary" onClick={handleSync} disabled={!url || isSyncing} style={{ padding: '0 1.5rem' }}>
                                        {isSyncing ? 'Processing...' : 'Execute'}
                                    </button>
                                </div>
                            </div>

                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                                <button className="btn btn-ghost" style={{ width: '100%', justifyContent: 'center', background: 'white' }}>
                                    <Globe size={16} /> Multi-Market
                                </button>
                                <button className="btn btn-ghost" style={{ width: '100%', justifyContent: 'center', background: 'white' }}>
                                    <Layers size={16} /> Bulk Layers
                                </button>
                            </div>
                        </div>
                    </div>

                    <div className="card">
                        <h3 style={{ marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                            <Calculator size={20} color="var(--secondary)" />
                            Price & Elastic Margin
                        </h3>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                            <div style={{ background: '#f8fafc', padding: '1.5rem', borderRadius: '16px', border: '1px solid #f1f5f9' }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
                                    <span style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', fontWeight: 500 }}>Global Marketplace Cost</span>
                                    <span style={{ fontWeight: 800, color: 'var(--text-primary)', fontSize: '1.1rem' }}>¥ 458.00</span>
                                </div>
                                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                                    <div style={{ height: '6px', width: '100%', background: '#e2e8f0', borderRadius: '3px', position: 'relative' }}>
                                        <div style={{ position: 'absolute', left: 0, top: 0, height: '100%', width: '65%', background: 'linear-gradient(to right, var(--primary), var(--accent))', borderRadius: '3px' }} />
                                    </div>
                                    <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textAlign: 'right' }}>Margin Protection: ACTIVE</p>
                                </div>
                            </div>
                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.2rem' }}>
                                <div className="card" style={{ padding: '1rem', background: 'white', textAlign: 'center' }}>
                                    <p style={{ fontSize: '0.7rem', color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: 700 }}>Min Target</p>
                                    <p style={{ fontSize: '1.2rem', fontWeight: 800 }}>৳ 12,450</p>
                                </div>
                                <div className="card" style={{ padding: '1rem', background: 'white', textAlign: 'center' }}>
                                    <p style={{ fontSize: '0.7rem', color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: 700 }}>Wholesale</p>
                                    <p style={{ fontSize: '1.2rem', fontWeight: 800, color: 'var(--success)' }}>৳ 9,200</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Preview & Mapper */}
                <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <h3 style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                            <Cpu size={20} color="var(--accent)" />
                            Real-time Mapper (Preview)
                        </h3>
                        <div style={{ display: 'flex', gap: '0.5rem' }}>
                            <button className="btn btn-ghost" style={{ padding: '0.5rem', background: 'white' }}><Download size={16} /></button>
                            <button className="btn btn-primary" style={{ fontSize: '0.85rem' }}>Optimize & Push</button>
                        </div>
                    </div>

                    <div style={{ background: '#f8fafc', padding: '1.5rem', borderRadius: '20px', border: '1px solid #f1f5f9', position: 'relative' }}>
                        <div style={{ position: 'absolute', top: '1rem', right: '1rem', padding: '4px 12px', background: 'var(--success)', color: 'white', borderRadius: '20px', fontSize: '0.7rem', fontWeight: 800 }}>LIVE PREVIEW</div>
                        <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'center' }}>
                            <div style={{ width: '140px', height: '140px', borderRadius: '16px', overflow: 'hidden', border: '5px solid white', boxShadow: 'var(--shadow-lg)' }}>
                                <img src="https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400" alt="Product" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                            </div>
                            <div style={{ flex: 1 }}>
                                <h4 style={{ fontSize: '1.25rem', fontWeight: 800, marginBottom: '0.4rem' }}>Alpha Performance Sneaker</h4>
                                <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', fontWeight: 500, display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                    <Globe size={14} /> ID: GLOBAL-9428-Z
                                </p>
                                <div style={{ marginTop: '1rem', display: 'flex', gap: '0.5rem' }}>
                                    <span style={{ padding: '3px 8px', background: 'white', borderRadius: '6px', fontSize: '0.7rem', border: '1px solid #e2e8f0', fontWeight: 600 }}>1688 v4 API</span>
                                    <span style={{ padding: '3px 8px', background: 'white', borderRadius: '6px', fontSize: '0.7rem', border: '1px solid #e2e8f0', fontWeight: 600 }}>HEATER-VALID</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div style={{ marginTop: '0.5rem' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.2rem' }}>
                            <h4 style={{ fontWeight: 800 }}>Execution Pipeline</h4>
                            <span style={{ fontSize: '0.8rem', color: 'var(--primary)', fontWeight: 700 }}>98.2% Accurate</span>
                        </div>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
                            {[1, 2, 3, 4].map((_, i) => (
                                <div key={i} className="glass" style={{ padding: '1rem 1.2rem', borderRadius: '12px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: 'white', border: '1px solid #f1f5f9' }}>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                                        <div style={{ width: '32px', height: '32px', borderRadius: '8px', background: i === 0 ? 'var(--primary)11' : '#f1f5f9', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                            <Activity size={16} color={i === 0 ? 'var(--primary)' : 'var(--text-muted)'} />
                                        </div>
                                        <div>
                                            <p style={{ fontSize: '0.85rem', fontWeight: 700 }}>{i === 0 ? 'Sharding Cluster #4 Node 2' : 'Indexing Entity ' + (9421 + i)}</p>
                                            <p style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>Status: {i === 0 ? 'SYNCHRONIZING' : 'COMPLETE'}</p>
                                        </div>
                                    </div>
                                    <div style={{ width: '40px', height: '4px', background: '#f1f5f9', borderRadius: '2px' }}>
                                        <div style={{ width: i === 0 ? '45%' : '100%', height: '100%', background: i === 0 ? 'var(--primary)' : 'var(--success)', borderRadius: '2px' }} />
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};
