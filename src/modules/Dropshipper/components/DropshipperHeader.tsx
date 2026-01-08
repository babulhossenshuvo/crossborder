import React from 'react';
import { Bell, Search, Wallet } from 'lucide-react';

export const DropshipperHeader: React.FC = () => {
    return (
        <header style={{
            height: '80px',
            padding: '0 2.5rem',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            background: 'rgba(255, 255, 255, 0.8)',
            backdropFilter: 'blur(10px)',
            borderBottom: '1px solid var(--glass-border)',
            position: 'sticky',
            top: 0,
            zIndex: 10
        }}>
            <div style={{ position: 'relative', width: '350px' }}>
                <Search size={18} style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                <input
                    type="text"
                    placeholder="Search products or orders..."
                    style={{
                        width: '100%',
                        padding: '0.75rem 1rem 0.75rem 2.8rem',
                        background: '#f1f5f9',
                        border: '1px solid transparent',
                        borderRadius: '12px',
                        color: 'var(--text-primary)',
                        outline: 'none',
                        fontSize: '0.9rem'
                    }}
                />
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '2rem' }}>
                {/* Wallet Widget */}
                <div style={{
                    padding: '0.5rem 1.2rem',
                    borderRadius: '12px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '1rem',
                    background: '#ffffff',
                    boxShadow: '0 4px 6px -1px rgba(0,0,0,0.05)',
                    border: '1px solid #f1f5f9'
                }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                        <div style={{ width: '28px', height: '28px', borderRadius: '8px', background: '#eef2ff', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                            <Wallet size={16} color="var(--primary)" />
                        </div>
                        <div>
                            <p style={{ fontSize: '0.65rem', color: 'var(--text-muted)', fontWeight: 700, textTransform: 'uppercase' }}>Balance</p>
                            <p style={{ fontWeight: 800, color: 'var(--text-primary)', lineHeight: 1 }}>৳ 15,200.00</p>
                        </div>
                    </div>
                    <button style={{ padding: '4px 12px', background: 'var(--primary)', color: 'white', border: 'none', borderRadius: '6px', fontSize: '0.75rem', fontWeight: 700, cursor: 'pointer' }}>
                        Top Up
                    </button>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '1.2rem' }}>
                    <button className="btn-ghost" style={{ padding: '10px', borderRadius: '12px', position: 'relative', border: 'none', background: '#f8fafc' }}>
                        <Bell size={20} color="var(--text-secondary)" />
                        <span style={{ position: 'absolute', top: '8px', right: '8px', width: '8px', height: '8px', background: 'var(--error)', borderRadius: '50%', border: '2px solid white' }} />
                    </button>

                    <div style={{ width: '1px', height: '32px', background: '#e2e8f0' }} />

                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem', cursor: 'pointer' }}>
                        <div style={{ width: '40px', height: '40px', borderRadius: '12px', background: 'linear-gradient(135deg, #6366f1 0%, #4f46e5 100%)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontWeight: 700 }}>
                            DS
                        </div>
                        <div>
                            <p style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--text-primary)' }}>Dropship Partner</p>
                            <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Pro Tier</p>
                        </div>
                    </div>
                </div>
            </div>
        </header>
    );
};
