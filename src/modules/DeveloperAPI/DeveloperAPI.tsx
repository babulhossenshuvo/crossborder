import React from 'react';
import {
    Key,
    Activity,
    FileText,
    Zap,
    Plus,
    Copy,
    Shield,
    Database,
    Cpu,
    Webhook
} from 'lucide-react';

export const DeveloperAPI: React.FC = () => {
    return (
        <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <div>
                    <h1 style={{ fontSize: '2.5rem', marginBottom: '0.5rem', fontWeight: 800 }}>Developer Console</h1>
                    <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem' }}>Billion-scale API orchestration and middleware management</p>
                </div>
                <div style={{ display: 'flex', gap: '1rem' }}>
                    <button className="btn btn-ghost" style={{ background: 'white' }}>
                        <FileText size={18} />
                        Docs
                    </button>
                    <button className="btn btn-primary" style={{ padding: '0.8rem 1.8rem', borderRadius: '12px' }}>
                        <Plus size={18} />
                        Create API Key
                    </button>
                </div>
            </div>

            {/* Architecture Stats */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '1.5rem' }}>
                {[
                    { label: 'Total API Requests', value: '42.8M', icon: Activity, color: 'var(--primary)' },
                    { label: 'Avg Latency', value: '14ms', icon: Zap, color: 'var(--success)' },
                    { label: 'Active Webhooks', value: '284', icon: Webhook, color: 'var(--warning)' },
                    { label: 'Data Throughput', value: '2.4 TB', icon: Database, color: 'var(--secondary)' },
                ].map((stat, i) => (
                    <div key={i} className="card">
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1.2rem' }}>
                            <div style={{ width: '40px', height: '40px', borderRadius: '10px', background: stat.color + '11', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                <stat.icon size={20} color={stat.color} />
                            </div>
                            <span style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--success)' }}>99.99%</span>
                        </div>
                        <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', fontWeight: 600 }}>{stat.label}</p>
                        <h3 style={{ fontSize: '1.8rem', fontWeight: 800, marginTop: '0.2rem' }}>{stat.value}</h3>
                    </div>
                ))}
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1.5fr 1fr', gap: '1.5rem' }}>
                <div className="card">
                    <h3 style={{ marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.8rem' }}>
                        <Key size={20} color="var(--primary)" />
                        Active API Keys
                    </h3>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                        {[
                            { name: 'Production - Mobile App', key: 'pk_live_************************', created: '2025-12-01', scope: 'Read/Write' },
                            { name: 'Testing - Web Staging', key: 'pk_test_************************', created: '2025-12-15', scope: 'Read Only' },
                            { name: 'Middleware Connector', key: 'pk_live_************************', created: '2026-01-02', scope: 'Full Access' },
                        ].map((item, i) => (
                            <div key={i} style={{ padding: '1.2rem', background: '#f8fafc', borderRadius: '12px', border: '1px solid #f1f5f9' }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
                                    <h4 style={{ fontWeight: 800 }}>{item.name}</h4>
                                    <span style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--primary)' }}>{item.scope}</span>
                                </div>
                                <div style={{ display: 'flex', gap: '0.8rem', alignItems: 'center', background: 'white', padding: '0.5rem 1rem', borderRadius: '8px', border: '1px solid #e2e8f0' }}>
                                    <code style={{ fontSize: '0.85rem', color: '#64748b', flex: 1 }}>{item.key}</code>
                                    <button style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--primary)' }}><Copy size={14} /></button>
                                </div>
                                <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '0.8rem' }}>Created on {item.created}</p>
                            </div>
                        ))}
                    </div>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                    <div className="card" style={{ background: 'var(--primary)', color: 'white' }}>
                        <h4 style={{ color: 'white', marginBottom: '1.2rem', display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                            <Cpu size={18} /> Node Reliability
                        </h4>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                            {['API Gateway (Primary)', 'Product Sync Cluster', 'Order Management Shard'].map(n => (
                                <div key={n} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                    <span style={{ fontSize: '0.85rem' }}>{n}</span>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                        <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#4ade80' }} />
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="card">
                        <h4 style={{ marginBottom: '1.2rem', display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                            <Shield size={18} color="var(--primary)" /> Security Intelligence
                        </h4>
                        <div style={{ padding: '1rem', background: 'var(--success)11', borderRadius: '12px', border: '1px solid var(--success)22' }}>
                            <p style={{ fontSize: '0.8rem', color: '#0f172a', fontWeight: 600 }}>IP Whitelisting Active</p>
                            <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', marginTop: '0.2rem' }}>All requests from unauthorized IPs are being rejected by the edge layer.</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};
