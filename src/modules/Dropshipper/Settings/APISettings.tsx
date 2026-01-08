import React from 'react';
import {
    Code,
    Copy,
    ShieldCheck,
    RefreshCw,
    Terminal,
    ArrowRight
} from 'lucide-react';

export const APISettings: React.FC = () => {
    const apiKey = 'ds_live_8f92************************';

    const [activeTab, setActiveTab] = React.useState<'my-api' | 'marketplaces'>('my-api');

    return (
        <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <div>
                    <h1 style={{ fontSize: '2.5rem', marginBottom: '0.5rem', fontWeight: 800 }}>API & Integrations</h1>
                    <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem' }}>Manage your API keys and external marketplace connections.</p>
                </div>
            </div>

            {/* Tab Navigation */}
            <div style={{ borderBottom: '1px solid var(--glass-border)', display: 'flex', gap: '2rem' }}>
                <button
                    onClick={() => setActiveTab('my-api')}
                    style={{
                        padding: '1rem 0',
                        background: 'none',
                        border: 'none',
                        borderBottom: activeTab === 'my-api' ? '2px solid var(--primary)' : '2px solid transparent',
                        color: activeTab === 'my-api' ? 'var(--primary)' : 'var(--text-muted)',
                        fontWeight: 700,
                        cursor: 'pointer',
                        fontSize: '1rem'
                    }}
                >
                    My API Keys
                </button>
                <button
                    onClick={() => setActiveTab('marketplaces')}
                    style={{
                        padding: '1rem 0',
                        background: 'none',
                        border: 'none',
                        borderBottom: activeTab === 'marketplaces' ? '2px solid var(--primary)' : '2px solid transparent',
                        color: activeTab === 'marketplaces' ? 'var(--primary)' : 'var(--text-muted)',
                        fontWeight: 700,
                        cursor: 'pointer',
                        fontSize: '1rem'
                    }}
                >
                    Marketplace Configuration
                </button>
            </div>

            {activeTab === 'my-api' ? (
                <div style={{ display: 'flex', gap: '2rem', flexWrap: 'wrap' }}>
                    <div style={{ flex: 1, minWidth: '500px' }}>

                        {/* API Key Card */}
                        <div className="card" style={{ marginBottom: '2rem' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                                <h3 style={{ fontSize: '1.3rem', fontWeight: 800, display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                                    <Code size={20} color="var(--primary)" /> API Credentials
                                </h3>
                                <span style={{ fontSize: '0.8rem', padding: '4px 10px', background: 'var(--success)11', color: 'var(--success)', borderRadius: '50px', fontWeight: 700 }}>Active</span>
                            </div>
                            <p style={{ fontSize: '0.9rem', color: '#64748b', marginBottom: '1.5rem' }}>
                                Use this key to authenticate requests to the product sync endpoints. Keep this key secret.
                            </p>

                            <div style={{ background: '#f8fafc', padding: '1rem', borderRadius: '12px', border: '1px solid #e2e8f0', display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
                                <code style={{ flex: 1, fontSize: '1rem', color: '#334155', fontWeight: 600 }}>{apiKey}</code>
                                <button style={{ background: 'none', border: 'none', cursor: 'pointer' }} title="Copy">
                                    <Copy size={18} color="#64748b" />
                                </button>
                            </div>

                            <div style={{ display: 'flex', gap: '1rem' }}>
                                <button className="btn btn-ghost" style={{ border: '1px solid #e2e8f0' }}>
                                    <RefreshCw size={16} /> Regenerate Key
                                </button>
                                <button className="btn btn-ghost" style={{ border: '1px solid #e2e8f0', color: 'var(--error)' }}>
                                    Revoke Token
                                </button>
                            </div>
                        </div>

                        {/* Docs Preview */}
                        <div className="card" style={{ background: '#0f172a', color: 'white' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                                <h3 style={{ fontSize: '1.3rem', fontWeight: 800, display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                                    <Terminal size={20} color="#4ade80" /> Quick Start
                                </h3>
                                <button style={{ background: 'rgba(255,255,255,0.1)', color: 'white', border: 'none', padding: '0.5rem 1rem', borderRadius: '8px', fontSize: '0.8rem', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '0.4rem', cursor: 'pointer' }}>
                                    View Full Docs <ArrowRight size={14} />
                                </button>
                            </div>

                            <div style={{ fontFamily: 'monospace', fontSize: '0.9rem', lineHeight: 1.6, color: '#e2e8f0' }}>
                                <p><span style={{ color: '#c084fc' }}>curl</span> -X GET \</p>
                                <p>  https://api.globaltrade.com/v1/products \</p>
                                <p>  -H <span style={{ color: '#86efac' }}>"Authorization: Bearer {apiKey}"</span> \</p>
                                <p>  -d <span style={{ color: '#86efac' }}>"category=electronics"</span></p>
                            </div>
                        </div>

                    </div>

                    <div style={{ flex: 1, minWidth: '350px' }}>
                        <div className="card">
                            <h3 style={{ fontSize: '1.2rem', fontWeight: 800, marginBottom: '1.5rem' }}>Integration Features</h3>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                                {[
                                    { title: 'Product Sync API', desc: 'Real-time inventory and price updates.', active: true },
                                    { title: 'Order Push API', desc: 'Send orders from your site directly to us.', active: true },
                                    { title: 'Tracking Webhook', desc: 'Receive shipping updates instantly.', active: false },
                                ].map((feat, i) => (
                                    <div key={i} style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
                                        <div style={{ marginTop: '4px' }}>
                                            <ShieldCheck size={20} color={feat.active ? 'var(--success)' : '#cbd5e1'} />
                                        </div>
                                        <div>
                                            <h4 style={{ fontWeight: 700, marginBottom: '0.2rem' }}>{feat.title}</h4>
                                            <p style={{ fontSize: '0.85rem', color: '#64748b' }}>{feat.desc}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            ) : (
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))', gap: '1.5rem' }}>
                    {[
                        { name: '1688', color: '#ff6200', desc: 'Leading Chinese B2B marketplace.' },
                        { name: 'Taobao', color: '#ff4400', desc: 'Huge product variety for sourcing.' },
                        { name: 'AliExpress', color: '#ff3000', desc: 'Global retail marketplace.' },
                        { name: 'Alibaba', color: '#ff6a00', desc: 'International B2B trading.' },
                        { name: 'Made In China', color: '#d81e05', desc: 'Connect with Chinese suppliers.' },
                    ].map((platform) => (
                        <div key={platform.name} className="card" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                <h3 style={{ fontSize: '1.2rem', fontWeight: 800 }}>{platform.name}</h3>
                                <div style={{
                                    width: '10px', height: '10px', borderRadius: '50%',
                                    background: platform.name === 'AliExpress' ? 'var(--success)' : '#cbd5e1',
                                    boxShadow: platform.name === 'AliExpress' ? '0 0 10px var(--success)' : 'none'
                                }}></div>
                            </div>
                            <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>{platform.desc}</p>

                            <div style={{ marginTop: '0.5rem' }}>
                                <label style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-secondary)', marginBottom: '0.3rem', display: 'block' }}>App Key / Client ID</label>
                                <input
                                    type="password"
                                    defaultValue={platform.name === 'AliExpress' ? '****************' : ''}
                                    placeholder="Enter App Key"
                                    style={{ width: '100%', padding: '0.7rem', borderRadius: '8px', border: '1px solid #e2e8f0', fontSize: '0.9rem' }}
                                />
                            </div>

                            <div>
                                <label style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-secondary)', marginBottom: '0.3rem', display: 'block' }}>App Secret</label>
                                <input
                                    type="password"
                                    defaultValue={platform.name === 'AliExpress' ? '****************' : ''}
                                    placeholder="Enter App Secret"
                                    style={{ width: '100%', padding: '0.7rem', borderRadius: '8px', border: '1px solid #e2e8f0', fontSize: '0.9rem' }}
                                />
                            </div>

                            <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '0.5rem' }}>
                                <button className="btn btn-ghost" style={{ fontSize: '0.85rem', color: 'var(--primary)' }}>Test Connection</button>
                                <button className="btn btn-primary" style={{ fontSize: '0.85rem', padding: '0.5rem 1rem' }}>Save</button>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};
