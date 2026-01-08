import React from 'react';
import {
    Users, Wallet, Key, ShieldCheck,
    Plus, ExternalLink,
    BadgeCheck, Clock
} from 'lucide-react';

export const PartnerPortal: React.FC = () => {
    return (
        <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                    <h1 style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>Partner Ecosystem</h1>
                    <p style={{ color: 'var(--text-secondary)' }}>Merchant directory, wallet balances, and API integrations</p>
                </div>
                <button className="btn btn-primary">
                    <Plus size={18} /> Onboard New Partner
                </button>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '1.5rem' }}>
                <div className="card" style={{ borderLeft: '4px solid var(--primary)' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
                        <Wallet size={20} color="var(--primary)" />
                        <span style={{ fontSize: '0.8rem', color: 'var(--success)' }}>+৳ 450k today</span>
                    </div>
                    <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Total Merchant Credit</p>
                    <h2 style={{ fontSize: '1.8rem' }}>৳ 8,245,000</h2>
                </div>
                <div className="card" style={{ borderLeft: '4px solid var(--secondary)' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
                        <Users size={20} color="var(--secondary)" />
                        <span style={{ fontSize: '0.8rem', color: 'var(--primary)' }}>+12 new</span>
                    </div>
                    <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Active Dropshippers</p>
                    <h2 style={{ fontSize: '1.8rem' }}>1,284</h2>
                </div>
                <div className="card" style={{ borderLeft: '4px solid var(--accent)' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
                        <ShieldCheck size={20} color="var(--accent)" />
                        <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>99.9% uptime</span>
                    </div>
                    <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>API Health</p>
                    <h2 style={{ fontSize: '1.8rem' }}>Optimal</h2>
                </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '2rem' }}>
                {/* Merchant Directory */}
                <div className="card">
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                        <h3>Merchant Directory</h3>
                        <div style={{ position: 'relative' }}>
                            <input type="text" placeholder="Filter partners..." className="glass" style={{ padding: '0.5rem 1rem', borderRadius: '6px', fontSize: '0.85rem' }} />
                        </div>
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                        {[
                            { name: 'FashionBD', store: 'WordPress', status: 'Active', balance: '৳ 42,000', api: 'Connected' },
                            { name: 'TechHub Solutions', store: 'Laravel', status: 'Pending', balance: '৳ 0', api: 'Disconnected' },
                            { name: 'Urban Cart', store: 'Shopify', status: 'Active', balance: '৳ 128,500', api: 'Connected' },
                            { name: 'Gadget Freak', store: 'Custom React', status: 'Active', balance: '৳ 15,300', api: 'Connected' },
                        ].map((m, i) => (
                            <div key={i} className="glass" style={{ padding: '1rem', borderRadius: '8px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                                    <div style={{ width: '40px', height: '40px', background: 'var(--glass-bg)', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                        <Users size={18} />
                                    </div>
                                    <div>
                                        <h4 style={{ fontSize: '0.95rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                            {m.name}
                                            {m.status === 'Active' && <BadgeCheck size={14} color="var(--success)" />}
                                        </h4>
                                        <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Software: {m.store}</p>
                                    </div>
                                </div>
                                <div style={{ display: 'flex', gap: '2rem', alignItems: 'center' }}>
                                    <div style={{ textAlign: 'right' }}>
                                        <p style={{ fontSize: '0.9rem', fontWeight: 600 }}>{m.balance}</p>
                                        <p style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>Wallet Balance</p>
                                    </div>
                                    <div style={{ textAlign: 'right' }}>
                                        <span style={{ fontSize: '0.75rem', color: m.api === 'Connected' ? 'var(--success)' : 'var(--error)' }}>
                                            API {m.api}
                                        </span>
                                    </div>
                                    <button className="btn-ghost" style={{ padding: '6px' }}><ExternalLink size={14} /></button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Top-up Requests & API Keys */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                    <div className="card">
                        <h3 style={{ marginBottom: '1.2rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                            <Clock size={18} color="var(--warning)" />
                            Pending Top-ups
                        </h3>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                            {[
                                { name: 'FashionBD', amount: '৳ 10,000', via: 'Bkash' },
                                { name: 'Urban Cart', amount: '৳ 50,000', via: 'Bank' }
                            ].map((t, i) => (
                                <div key={i} style={{ padding: '0.8rem', background: 'var(--bg-main)', borderRadius: '8px', border: '1px solid var(--glass-border)' }}>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                                        <span style={{ fontSize: '0.85rem', fontWeight: 600 }}>{t.name}</span>
                                        <span style={{ fontSize: '0.85rem', color: 'var(--success)' }}>{t.amount}</span>
                                    </div>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                        <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Via {t.via}</span>
                                        <div style={{ display: 'flex', gap: '0.4rem' }}>
                                            <button className="btn-ghost" style={{ padding: '4px 8px', fontSize: '0.7rem' }}>Decline</button>
                                            <button className="btn btn-primary" style={{ padding: '4px 8px', fontSize: '0.7rem' }}>Approve</button>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="card">
                        <h3 style={{ marginBottom: '1.2rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                            <Key size={18} color="var(--accent)" />
                            API Key Management
                        </h3>
                        <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: '1rem' }}>Generate secure keys for merchant store integrations.</p>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
                            <div className="glass" style={{ padding: '0.6rem', borderRadius: '4px', fontSize: '0.75rem', fontFamily: 'monospace', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                                pk_live_4921x...942k
                            </div>
                            <button className="btn btn-ghost" style={{ width: '100%', justifyContent: 'center' }}>
                                <Key size={14} /> Rotated Keys
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};
