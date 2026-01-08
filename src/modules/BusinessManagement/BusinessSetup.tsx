import React, { useState } from 'react';
import {
    Building2,
    MapPin,
    Globe2,
    CreditCard,
    ShieldCheck,
    Sticker,
    Clock,
    Save,
    CheckCircle2,
    AlertCircle
} from 'lucide-react';

export const BusinessSetup: React.FC = () => {
    const [activeTab, setActiveTab] = useState('general');
    const [saved, setSaved] = useState(false);

    const handleSave = () => {
        setSaved(true);
        setTimeout(() => setSaved(false), 3000);
    };

    const tabs = [
        { id: 'general', label: 'General Info', icon: Building2 },
        { id: 'regional', label: 'Regional & Tax', icon: Globe2 },
        { id: 'financial', label: 'Financial Rules', icon: CreditCard },
        { id: 'compliance', label: 'Compliance & Legal', icon: ShieldCheck },
    ];

    return (
        <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <div>
                    <h1 style={{ fontSize: '2.5rem', marginBottom: '0.5rem', fontWeight: 800 }}>Business Setup</h1>
                    <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem' }}>Configure global enterprise entities and operational standards</p>
                </div>
                <button className="btn btn-primary" onClick={handleSave} style={{ padding: '0.8rem 1.8rem', borderRadius: '12px' }}>
                    {saved ? <CheckCircle2 size={18} /> : <Save size={18} />}
                    {saved ? 'Settings Updated' : 'Save Configuration'}
                </button>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '280px 1fr', gap: '2.5rem' }}>
                {/* Navigation Sidebar for Setup */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                    {tabs.map((tab) => (
                        <button
                            key={tab.id}
                            onClick={() => setActiveTab(tab.id)}
                            style={{
                                display: 'flex',
                                alignItems: 'center',
                                gap: '1rem',
                                padding: '1.2rem',
                                borderRadius: '16px',
                                border: '1px solid ' + (activeTab === tab.id ? 'var(--primary)22' : 'transparent'),
                                background: activeTab === tab.id ? 'white' : 'transparent',
                                color: activeTab === tab.id ? 'var(--primary)' : 'var(--text-secondary)',
                                boxShadow: activeTab === tab.id ? 'var(--shadow-md)' : 'none',
                                fontWeight: activeTab === tab.id ? 700 : 500,
                                textAlign: 'left',
                                cursor: 'pointer',
                                transition: 'all 0.2s ease'
                            }}
                        >
                            <tab.icon size={20} />
                            <span style={{ flex: 1 }}>{tab.label}</span>
                            {activeTab === tab.id && <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: 'var(--primary)' }} />}
                        </button>
                    ))}

                    <div style={{ marginTop: '2rem', padding: '1.5rem', background: 'var(--primary)05', borderRadius: '20px', border: '1px dashed var(--primary)22' }}>
                        <p style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--primary)', marginBottom: '0.5rem', textTransform: 'uppercase' }}>Structure Status</p>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
                            <CheckCircle2 size={14} color="var(--success)" />
                            <span style={{ fontSize: '0.85rem', color: 'var(--text-primary)', fontWeight: 600 }}>Entity Verified</span>
                        </div>
                        <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', lineHeight: '1.4' }}>All tax certifications for China and BD regions are currently up to date.</p>
                    </div>
                </div>

                {/* Content Area */}
                <div className="card" style={{ padding: '2.5rem' }}>
                    {activeTab === 'general' && (
                        <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '2.5rem' }}>
                            <div>
                                <h3 style={{ fontSize: '1.5rem', marginBottom: '1.5rem' }}>Primary Business Identity</h3>
                                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>
                                    <div>
                                        <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 700, marginBottom: '0.6rem' }}>Parent Company Name</label>
                                        <input style={{ width: '100%', padding: '1rem' }} defaultValue="BillionIndex Logistics Group" />
                                    </div>
                                    <div>
                                        <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 700, marginBottom: '0.6rem' }}>Trade License Number</label>
                                        <input style={{ width: '100%', padding: '1rem' }} defaultValue="TRAD-HK-94281-Z" />
                                    </div>
                                    <div style={{ gridColumn: 'span 2' }}>
                                        <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 700, marginBottom: '0.6rem' }}>Registered Head Office</label>
                                        <div style={{ position: 'relative' }}>
                                            <MapPin size={18} style={{ position: 'absolute', left: '1rem', top: '1rem', color: 'var(--text-muted)' }} />
                                            <input style={{ width: '100%', padding: '1rem 1rem 1rem 3rem' }} defaultValue="Suite 902, International Commerce Centre, West Kowloon, Hong Kong" />
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div>
                                <h3 style={{ fontSize: '1.5rem', marginBottom: '1.5rem' }}>Public Branding</h3>
                                <div style={{ display: 'flex', gap: '2rem', alignItems: 'center' }}>
                                    <div style={{ width: '120px', height: '120px', background: '#f8fafc', border: '2px dashed #e2e8f0', borderRadius: '16px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                        <Sticker size={32} color="#cbd5e1" />
                                    </div>
                                    <div style={{ flex: 1 }}>
                                        <p style={{ fontWeight: 700, marginBottom: '0.4rem' }}>Enterprise Logo</p>
                                        <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '1rem' }}>Logo used for invoices, manifests, and partner dashboards.</p>
                                        <div style={{ display: 'flex', gap: '1rem' }}>
                                            <button className="btn btn-ghost" style={{ background: 'white' }}>Upload New</button>
                                            <button className="btn btn-ghost" style={{ color: 'var(--error)', background: 'white' }}>Remove</button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}

                    {activeTab === 'regional' && (
                        <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
                            <div style={{ padding: '1.5rem', background: 'var(--warning)11', border: '1px solid var(--warning)33', borderRadius: '12px', display: 'flex', gap: '1rem' }}>
                                <AlertCircle color="var(--warning)" />
                                <p style={{ fontSize: '0.9rem', color: 'var(--warning)', fontWeight: 500 }}>Global duty schedules for 2026 have been synchronized. Please review Bangladeshi port VAT updates.</p>
                            </div>

                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>
                                <div className="card" style={{ background: '#f8fafc' }}>
                                    <h4 style={{ marginBottom: '1rem' }}>China Region Config</h4>
                                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                                        <div>
                                            <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: 700, color: 'var(--text-muted)' }}>LOCAL VAT NUMBER</label>
                                            <input style={{ width: '100%', padding: '0.8rem', background: 'white' }} defaultValue="CN-VAT-8902" />
                                        </div>
                                        <div>
                                            <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: 700, color: 'var(--text-muted)' }}>DEFAULT SHARD</label>
                                            <select style={{ width: '100%', padding: '0.8rem', background: 'white' }}>
                                                <option>Guangzhou Cluster A</option>
                                                <option>Shenzhen Cluster B</option>
                                            </select>
                                        </div>
                                    </div>
                                </div>

                                <div className="card" style={{ background: '#f8fafc' }}>
                                    <h4 style={{ marginBottom: '1rem' }}>Bangladesh Region Config</h4>
                                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                                        <div>
                                            <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: 700, color: 'var(--text-muted)' }}>BIN NUMBER</label>
                                            <input style={{ width: '100%', padding: '0.8rem', background: 'white' }} defaultValue="0021-93821-1209" />
                                        </div>
                                        <div>
                                            <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: 700, color: 'var(--text-muted)' }}>PORT AUTHORITY</label>
                                            <input style={{ width: '100%', padding: '0.8rem', background: 'white' }} defaultValue="Chattogram Port Authority" />
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}

                    {activeTab === 'financial' && (
                        <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
                            <div className="card" style={{ border: 'none', background: 'linear-gradient(to right, #4f46e5 0%, #7c3aed 100%)', color: 'white' }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                    <div>
                                        <p style={{ opacity: 0.8, fontSize: '0.9rem' }}>Base Settlement Currency</p>
                                        <h2 style={{ color: 'white', fontSize: '1.8rem' }}>US Dollar (USD)</h2>
                                    </div>
                                    <div style={{ padding: '1rem', background: 'rgba(255,255,255,0.1)', borderRadius: '12px' }}>
                                        <CreditCard size={32} />
                                    </div>
                                </div>
                            </div>

                            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1.5rem' }}>
                                <div style={{ padding: '1.5rem', background: '#f8fafc', borderRadius: '16px' }}>
                                    <Clock size={20} color="var(--primary)" style={{ marginBottom: '0.8rem' }} />
                                    <h4 style={{ fontSize: '0.9rem', marginBottom: '0.5rem' }}>Default Credit Days</h4>
                                    <input type="number" defaultValue="15" style={{ width: '100%', padding: '0.6rem', border: '1px solid #e2e8f0', borderRadius: '8px' }} />
                                </div>
                                <div style={{ padding: '1.5rem', background: '#f8fafc', borderRadius: '16px' }}>
                                    <AlertCircle size={20} color="var(--error)" style={{ marginBottom: '0.8rem' }} />
                                    <h4 style={{ fontSize: '0.9rem', marginBottom: '0.5rem' }}>Min Margin Protection</h4>
                                    <input type="number" defaultValue="12" style={{ width: '100%', padding: '0.6rem', border: '1px solid #e2e8f0', borderRadius: '8px' }} />
                                </div>
                                <div style={{ padding: '1.5rem', background: '#f8fafc', borderRadius: '16px' }}>
                                    <CheckCircle2 size={20} color="var(--success)" style={{ marginBottom: '0.8rem' }} />
                                    <h4 style={{ fontSize: '0.9rem', marginBottom: '0.5rem' }}>Auto-Settle Threshold</h4>
                                    <input type="number" defaultValue="5000" style={{ width: '100%', padding: '0.6rem', border: '1px solid #e2e8f0', borderRadius: '8px' }} />
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};
