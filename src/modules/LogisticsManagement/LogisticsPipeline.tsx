import React from 'react';
import {
    Ship, Plane, Calculator,
    Plus, FileText,
    Anchor, Navigation
} from 'lucide-react';

export const LogisticsPipeline: React.FC = () => {
    return (
        <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                    <h1 style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>Cross-Border Pipeline</h1>
                    <p style={{ color: 'var(--text-secondary)' }}>Logistics manifests, trip tracking, and volume optimization</p>
                </div>
                <button className="btn btn-primary">
                    <Plus size={18} /> Create New Shipment
                </button>
            </div>

            <div className="grid-cols-2-sidebar-responsive" style={{ gap: '2rem' }}>
                {/* Active Manifests */}
                <div className="card">
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                        <h3 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                            <Ship size={18} color="var(--primary)" />
                            Active Shipments
                        </h3>
                        <div style={{ display: 'flex', gap: '0.5rem' }}>
                            <div className="glass" style={{ padding: '0.4rem 0.8rem', borderRadius: '6px', fontSize: '0.8rem', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                                <Plane size={14} /> Air
                            </div>
                            <div className="glass" style={{ padding: '0.4rem 0.8rem', borderRadius: '6px', fontSize: '0.8rem', display: 'flex', alignItems: 'center', gap: '0.4rem', border: '1px solid var(--primary)' }}>
                                <Ship size={14} color="var(--primary)" /> Sea
                            </div>
                        </div>
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                        {[
                            { id: 'TRIP-4012', mode: 'Sea', from: 'Guangzhou', to: 'Chattogram', status: 'At Sea', progress: 65, eta: 'Jan 12' },
                            { id: 'TRIP-4015', mode: 'Air', from: 'Shenzhen', to: 'Dhaka', status: 'In Custom', progress: 90, eta: 'Jan 05' },
                            { id: 'TRIP-4018', mode: 'Sea', from: 'Guangzhou', to: 'Chattogram', status: 'Preparing', progress: 10, eta: 'Jan 28' },
                        ].map((trip, i) => (
                            <div key={i} className="glass" style={{ padding: '1.2rem', borderRadius: '12px', border: '1px solid var(--glass-border)' }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
                                    <div>
                                        <h4 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                            {trip.mode === 'Air' ? <Plane size={16} /> : <Ship size={16} />}
                                            {trip.id}
                                        </h4>
                                        <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{trip.from} {'→'} {trip.to}</p>
                                    </div>
                                    <div style={{ textAlign: 'right' }}>
                                        <span style={{
                                            fontSize: '0.75rem',
                                            background: 'var(--primary)22',
                                            color: 'var(--primary)',
                                            padding: '4px 8px',
                                            borderRadius: '4px',
                                            fontWeight: 600
                                        }}>{trip.status}</span>
                                        <p style={{ fontSize: '0.85rem', marginTop: '4px' }}>ETA: {trip.eta}</p>
                                    </div>
                                </div>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                                    <div style={{ flex: 1, height: '6px', background: 'var(--glass-bg)', borderRadius: '3px' }}>
                                        <div style={{ width: `${trip.progress}%`, height: '100%', background: 'var(--primary)', borderRadius: '3px' }} />
                                    </div>
                                    <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{trip.progress}%</span>
                                </div>
                                <div style={{ marginTop: '1rem', display: 'flex', gap: '1rem' }}>
                                    <button className="btn-ghost" style={{ flex: 1, fontSize: '0.75rem' }}><FileText size={14} /> Manifest</button>
                                    <button className="btn-ghost" style={{ flex: 1, fontSize: '0.75rem' }}><Navigation size={14} /> Track</button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Volume Calculator */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                    <div className="card">
                        <h3 style={{ marginBottom: '1.2rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                            <Calculator size={18} color="var(--secondary)" />
                            CBM & Weight Calculator
                        </h3>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                            <div className="grid-cols-3-responsive" style={{ gap: '0.8rem' }}>
                                <div>
                                    <label style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>Length (cm)</label>
                                    <input type="number" defaultValue="100" className="glass" style={{ width: '100%', padding: '0.5rem', borderRadius: '4px', border: '1px solid var(--glass-border)', color: 'white' }} />
                                </div>
                                <div>
                                    <label style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>Width (cm)</label>
                                    <input type="number" defaultValue="100" className="glass" style={{ width: '100%', padding: '0.5rem', borderRadius: '4px', border: '1px solid var(--glass-border)', color: 'white' }} />
                                </div>
                                <div>
                                    <label style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>Height (cm)</label>
                                    <input type="number" defaultValue="100" className="glass" style={{ width: '100%', padding: '0.5rem', borderRadius: '4px', border: '1px solid var(--glass-border)', color: 'white' }} />
                                </div>
                            </div>
                            <div style={{ padding: '1rem', background: 'var(--bg-main)', borderRadius: '8px', marginTop: '0.5rem' }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                                    <span style={{ fontSize: '0.85rem' }}>Total CBM</span>
                                    <span style={{ fontWeight: 600, color: 'var(--primary)' }}>1.00 m³</span>
                                </div>
                                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                                    <span style={{ fontSize: '0.85rem' }}>Chargable Weight</span>
                                    <span style={{ fontWeight: 600, color: 'var(--secondary)' }}>167.0 kg</span>
                                </div>
                            </div>
                            <p style={{ fontSize: '0.65rem', color: 'var(--text-muted)', textAlign: 'center' }}>* Based on standard volumetric factor for Air (1:6000)</p>
                        </div>
                    </div>

                    <div className="card">
                        <h3 style={{ marginBottom: '1.2rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                            <Anchor size={18} color="var(--accent)" />
                            Port Efficiency
                        </h3>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem' }}>
                            {[
                                { port: 'Chattogram Sea', time: '14.2 days', load: 'High' },
                                { port: 'Dhaka Air', time: '2.4 days', load: 'Normal' }
                            ].map((port, i) => (
                                <div key={i}>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.4rem', fontSize: '0.85rem' }}>
                                        <span>{port.port}</span>
                                        <span style={{ color: 'var(--primary)' }}>{port.time}</span>
                                    </div>
                                    <div style={{ width: '100%', height: '4px', background: 'var(--glass-bg)', borderRadius: '2px' }}>
                                        <div style={{ width: port.load === 'High' ? '85%' : '40%', height: '100%', background: port.load === 'High' ? 'var(--error)' : 'var(--success)' }} />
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
