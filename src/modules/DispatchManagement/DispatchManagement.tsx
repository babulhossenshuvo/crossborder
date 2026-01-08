import React from 'react';
import {
    Truck,
    MapPin,
    Package,
    Navigation,
    CheckCircle2,
    Clock,
    Zap,
    Filter,
    MoreVertical,
    Activity,
    ArrowUpRight
} from 'lucide-react';

export const DispatchManagement: React.FC = () => {
    const shipments = [
        { id: 'DSP-8820', dest: 'Dhaka, BD', courier: 'Steadfast', status: 'In Transit', items: 12, load: '92%' },
        { id: 'DSP-8821', dest: 'Chittagong, BD', courier: 'Pathao', status: 'Pending Pickup', items: 45, load: '100%' },
        { id: 'DSP-8822', dest: 'Rajshahi, BD', courier: 'Paperfly', status: 'Manifested', items: 0, load: '0%' },
        { id: 'DSP-8823', dest: 'Sylhet, BD', courier: 'RedX', status: 'Delivered', items: 28, load: '100%' },
    ];

    return (
        <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <div>
                    <h1 style={{ fontSize: '2.5rem', marginBottom: '0.5rem', fontWeight: 800 }}>Dispatch Control</h1>
                    <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem' }}>Final mile orchestration and courier coordination</p>
                </div>
                <div style={{ display: 'flex', gap: '1rem' }}>
                    <button className="btn btn-ghost" style={{ background: 'white' }}>
                        <Navigation size={18} />
                        Live Map
                    </button>
                    <button className="btn btn-primary" style={{ padding: '0.8rem 1.8rem', borderRadius: '12px' }}>
                        <Zap size={18} />
                        Optimize Manifests
                    </button>
                </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '1.5rem' }}>
                {[
                    { label: 'Pending Dispatch', value: '142', icon: Package, color: 'var(--primary)' },
                    { label: 'Out for Delivery', value: '2,401', icon: Truck, color: 'var(--warning)' },
                    { label: 'Delivered (24h)', value: '1,892', icon: CheckCircle2, color: 'var(--success)' },
                    { label: 'RTO Risk', value: '12', icon: Activity, color: 'var(--error)' },
                ].map((stat, i) => (
                    <div key={i} className="card">
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1.2rem' }}>
                            <div style={{ width: '40px', height: '40px', borderRadius: '10px', background: stat.color + '11', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                <stat.icon size={20} color={stat.color} />
                            </div>
                            <span style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--success)' }}>+12% ↑</span>
                        </div>
                        <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', fontWeight: 600 }}>{stat.label}</p>
                        <h3 style={{ fontSize: '1.8rem', fontWeight: 800, marginTop: '0.2rem' }}>{stat.value}</h3>
                    </div>
                ))}
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '1.5rem' }}>
                <div className="card">
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                        <h3 style={{ display: 'flex', alignItems: 'center', gap: '0.8rem' }}>
                            <Truck size={20} color="var(--primary)" />
                            Active Shipments
                        </h3>
                        <div style={{ display: 'flex', gap: '0.5rem' }}>
                            <input placeholder="Track ID..." style={{ padding: '0.5rem 1rem', fontSize: '0.8rem', width: '200px' }} />
                            <button className="btn btn-ghost" style={{ padding: '0.5rem', background: 'white' }}><Filter size={16} /></button>
                        </div>
                    </div>

                    <div style={{ overflowX: 'auto' }}>
                        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                            <thead>
                                <tr style={{ textAlign: 'left', background: '#f8fafc', color: 'var(--text-muted)', fontSize: '0.75rem', textTransform: 'uppercase' }}>
                                    <th style={{ padding: '1.2rem' }}>Manifest ID</th>
                                    <th>Destination</th>
                                    <th>Courier</th>
                                    <th>Load State</th>
                                    <th>Status</th>
                                    <th>Action</th>
                                </tr>
                            </thead>
                            <tbody>
                                {shipments.map((ship, i) => (
                                    <tr key={i} style={{ borderBottom: '1px solid #f1f5f9', fontSize: '0.85rem' }}>
                                        <td style={{ padding: '1.2rem', fontWeight: 700, color: 'var(--primary)' }}>{ship.id}</td>
                                        <td style={{ fontWeight: 600 }}><MapPin size={12} style={{ marginRight: '4px' }} /> {ship.dest}</td>
                                        <td style={{ fontWeight: 500 }}>{ship.courier}</td>
                                        <td>
                                            <div style={{ width: '60px', height: '4px', background: '#f1f5f9', borderRadius: '2px', position: 'relative' }}>
                                                <div style={{ width: ship.load, height: '100%', background: 'var(--primary)', borderRadius: '2px' }} />
                                            </div>
                                        </td>
                                        <td>
                                            <span style={{ padding: '4px 8px', borderRadius: '4px', fontSize: '0.7rem', fontWeight: 700, background: ship.status === 'In Transit' ? 'var(--primary)11' : '#f1f5f9', color: ship.status === 'In Transit' ? 'var(--primary)' : 'var(--text-muted)' }}>
                                                {ship.status}
                                            </span>
                                        </td>
                                        <td><MoreVertical size={16} color="var(--text-muted)" /></td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                    <div className="card" style={{ background: 'var(--primary)', color: 'white' }}>
                        <h4 style={{ color: 'white', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                            <Activity size={18} /> Courier Health
                        </h4>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                            {['Steadfast', 'Pathao', 'RedX'].map(c => (
                                <div key={c} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                    <span style={{ fontSize: '0.85rem' }}>{c} Gateway</span>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                        <span style={{ fontSize: '0.75rem', opacity: 0.8 }}>99.2%</span>
                                        <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#4ade80' }} />
                                    </div>
                                </div>
                            ))}
                        </div>
                        <button className="btn btn-ghost" style={{ width: '100%', marginTop: '1.5rem', background: 'rgba(255,255,255,0.1)', color: 'white', border: 'none' }}>
                            View All Partner Nodes <ArrowUpRight size={14} />
                        </button>
                    </div>

                    <div className="card">
                        <h4 style={{ marginBottom: '1.2rem' }}>Performance Alert</h4>
                        <div style={{ padding: '1rem', background: 'var(--error)11', borderRadius: '12px', border: '1px solid var(--error)22' }}>
                            <div style={{ display: 'flex', gap: '0.8rem', marginBottom: '0.5rem' }}>
                                <Clock size={16} color="var(--error)" />
                                <span style={{ fontSize: '0.85rem', fontWeight: 800, color: 'var(--error)' }}>Delay Warning</span>
                            </div>
                            <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', lineHeight: '1.4' }}>Chattogram port clearance experiencing 12h latency due to seasonal volume surge.</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};
