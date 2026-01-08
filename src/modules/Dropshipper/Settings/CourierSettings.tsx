import React, { useState } from 'react';
import {
    Truck,
    ToggleLeft,
    ToggleRight,
    Settings,
    Link as LinkIcon
} from 'lucide-react';

export const CourierSettings: React.FC = () => {
    const [couriers, setCouriers] = useState([
        { id: 'redx', name: 'RedX Delivery', status: 'Connected', logo: 'https://cdn.worldvectorlogo.com/logos/redx-1.svg', apiKey: 'rdx_live_****************' },
        { id: 'pathao', name: 'Pathao Courier', status: 'Not Connected', logo: 'https://seeklogo.com/images/P/pathao-logo-080D71B789-seeklogo.com.png', apiKey: '' },
        { id: 'steadfast', name: 'Steadfast Courier', status: 'Not Connected', logo: 'https://steadfast.com.bd/assets/landing-page/images/logo.png', apiKey: '' },
        { id: 'paperfly', name: 'Paperfly', status: 'Connected', logo: 'https://paperfly.com.bd/images/logo.png', apiKey: 'pf_live_****************' }
    ]);

    const toggleStatus = (id: string) => {
        setCouriers(couriers.map(c => c.id === id ? { ...c, status: c.status === 'Connected' ? 'Not Connected' : 'Connected' } : c));
    };

    return (
        <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            <div>
                <h1 style={{ fontSize: '2.5rem', marginBottom: '0.5rem', fontWeight: 800 }}>Courier Integration</h1>
                <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem' }}>Manage your logistics partners in Bangladesh. Connect APIs for auto-dispatch.</p>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '1.5rem' }}>
                {couriers.map(courier => (
                    <div key={courier.id} className="card" style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                            <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                                <div style={{ width: '64px', height: '64px', borderRadius: '12px', background: '#f8fafc', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '10px', border: '1px solid #e2e8f0' }}>
                                    {/* Placeholder logic for external logos, failing gracefully to icon */}
                                    <img src={courier.logo} alt={courier.name} style={{ width: '100%', height: '100%', objectFit: 'contain' }} onError={(e) => { e.currentTarget.style.display = 'none'; e.currentTarget.nextElementSibling?.removeAttribute('style'); }} />
                                    <Truck size={24} style={{ display: 'none' }} color="#94a3b8" />
                                </div>
                                <div>
                                    <h3 style={{ fontSize: '1.1rem', fontWeight: 800 }}>{courier.name}</h3>
                                    <p style={{ fontSize: '0.8rem', color: courier.status === 'Connected' ? 'var(--success)' : 'var(--text-muted)', fontWeight: 600 }}>
                                        {courier.status === 'Connected' ? '• Active Integration' : '• Disconnected'}
                                    </p>
                                </div>
                            </div>
                            <button onClick={() => toggleStatus(courier.id)} style={{ background: 'none', border: 'none', cursor: 'pointer' }}>
                                {courier.status === 'Connected' ? <ToggleRight size={32} color="var(--success)" /> : <ToggleLeft size={32} color="#cbd5e1" />}
                            </button>
                        </div>

                        {courier.status === 'Connected' ? (
                            <div style={{ background: '#f8fafc', padding: '1rem', borderRadius: '12px', border: '1px solid #e2e8f0' }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                                    <label style={{ fontSize: '0.75rem', fontWeight: 700, color: '#64748b' }}>API KEY</label>
                                    <button style={{ background: 'none', border: 'none', fontSize: '0.75rem', color: 'var(--primary)', fontWeight: 600, cursor: 'pointer' }}>Generate New</button>
                                </div>
                                <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                                    <code style={{ fontSize: '0.9rem', color: '#334155', flex: 1 }}>{courier.apiKey}</code>
                                    <Settings size={16} color="#94a3b8" style={{ cursor: 'pointer' }} />
                                </div>
                            </div>
                        ) : (
                            <button className="btn btn-primary" style={{ width: '100%', justifyContent: 'center', background: 'var(--primary)11', color: 'var(--primary)', border: 'none' }}>
                                <LinkIcon size={18} /> Connect Account
                            </button>
                        )}
                    </div>
                ))}
            </div>
        </div>
    );
};
