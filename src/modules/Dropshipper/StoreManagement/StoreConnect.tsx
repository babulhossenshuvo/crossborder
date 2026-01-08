import React from 'react';
import {
    CheckCircle2,
    Plus,
    Store
} from 'lucide-react';

export const StoreConnect: React.FC = () => {
    return (
        <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                    <h1 style={{ fontSize: '2.5rem', marginBottom: '0.5rem', fontWeight: 800 }}>My Stores</h1>
                    <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem' }}>Connect your e-commerce platforms to sync orders automatically.</p>
                </div>
                <button className="btn btn-primary" style={{ padding: '0.8rem 1.8rem', borderRadius: '12px' }}>
                    <Plus size={18} />
                    Connect New Store
                </button>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1.5rem' }}>
                {/* Connected Store Card */}
                <div className="card" style={{ border: '2px solid var(--primary)' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1.5rem' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                            <div style={{ width: '48px', height: '48px', borderRadius: '12px', background: '#95bf4722', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                <img src="https://cdn.iconscout.com/icon/free/png-256/free-shopify-226579.png?f=webp" style={{ width: '28px' }} alt="Shopify" />
                            </div>
                            <div>
                                <h3 style={{ fontWeight: 800 }}>My Gadget Shop</h3>
                                <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Shopify • Connected</p>
                            </div>
                        </div>
                        <div style={{ padding: '4px', background: 'var(--success)22', borderRadius: '50%', height: 'fit-content' }}>
                            <CheckCircle2 size={16} color="var(--success)" />
                        </div>
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', padding: '1rem', background: '#f8fafc', borderRadius: '12px', marginBottom: '1.5rem' }}>
                        <div>
                            <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontWeight: 700 }}>ORDERS SYNCED</p>
                            <p style={{ fontWeight: 800, fontSize: '1.2rem' }}>1,204</p>
                        </div>
                        <div>
                            <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontWeight: 700 }}>LAST SYNC</p>
                            <p style={{ fontWeight: 800, fontSize: '1.2rem' }}>2m ago</p>
                        </div>
                    </div>

                    <button className="btn btn-ghost" style={{ width: '100%', border: '1px solid #e2e8f0' }}>
                        <SettingsIcon size={16} /> Manage Settings
                    </button>
                </div>

                {/* Available Platforms */}
                {[
                    { name: 'WooCommerce', color: '#96588a', icon: 'https://cdn.iconscout.com/icon/free/png-256/free-woocommerce-3521852-2945209.png?f=webp' },
                    { name: 'Daraz Store', color: '#ff6801', icon: 'Store' }
                ].map((platform, i) => (
                    <div key={i} className="card" style={{ opacity: 0.7, display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', textAlign: 'center', border: '2px dashed #e2e8f0', minHeight: '280px' }}>
                        <div style={{ width: '64px', height: '64px', borderRadius: '20px', background: '#f8fafc', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1.5rem' }}>
                            {typeof platform.icon === 'string' && platform.icon !== 'Store' ? (
                                <img src={platform.icon} style={{ width: '32px' }} alt={platform.name} />
                            ) : (
                                <Store size={32} color="#94a3b8" />
                            )}
                        </div>
                        <h3 style={{ fontWeight: 800, marginBottom: '0.5rem' }}>Connect {platform.name}</h3>
                        <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', marginBottom: '1.5rem' }}>Direct integration for auto-fulfillment.</p>
                        <button className="btn btn-ghost" style={{ border: '1px solid #e2e8f0', padding: '0.8rem 1.5rem' }}>
                            Connect Now
                        </button>
                    </div>
                ))}
            </div>
        </div>
    );
};

const SettingsIcon = ({ size }: { size: number }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.1a2 2 0 0 1-1-1.72v-.51a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z" />
        <circle cx="12" cy="12" r="3" />
    </svg>
);
