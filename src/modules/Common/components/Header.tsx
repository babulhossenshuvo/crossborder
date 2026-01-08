import { Bell, Search, DollarSign, TrendingUp, Menu } from 'lucide-react';
import { useStore } from '../stores/useStore';

interface HeaderProps {
    onMenuClick: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onMenuClick }) => {
    const { exchangeRate, toggleOverride } = useStore();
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
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <button
                    onClick={onMenuClick}
                    style={{
                        display: 'none', // Hidden on desktop, shown via CSS
                        background: 'transparent',
                        border: 'none',
                        cursor: 'pointer',
                        color: 'var(--text-primary)'
                    }}
                    className="mobile-menu-btn"
                >
                    <Menu size={24} />
                </button>

                <div style={{ position: 'relative', width: '350px' }} className="hide-mobile-search">
                    <Search size={18} style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                    <input
                        type="text"
                        placeholder="Search operations..."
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
            </div>

            <style>{`
                @media (max-width: 1024px) {
                    .mobile-menu-btn {
                        display: block !important;
                    }
                    .hide-mobile-search {
                        display: none !important;
                    }
                    header {
                        padding: 0 1rem !important;
                    }
                }
            `}</style>

            <div style={{ display: 'flex', alignItems: 'center', gap: '2rem' }}>
                {/* Exchange Rate Monitor */}
                <div style={{
                    padding: '0.5rem 1.2rem',
                    borderRadius: '12px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '1.2rem',
                    fontSize: '0.9rem',
                    background: '#ffffff',
                    boxShadow: '0 4px 6px -1px rgba(0,0,0,0.05)',
                    border: '1px solid #f1f5f9'
                }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                        <div style={{ width: '28px', height: '28px', borderRadius: '8px', background: '#ecfdf5', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                            <DollarSign size={16} color="var(--success)" />
                        </div>
                        <span style={{ fontWeight: 600, color: 'var(--text-primary)' }}>1 USD = {exchangeRate.toFixed(2)} BDT</span>
                        <TrendingUp size={14} color="var(--success)" />
                    </div>
                    <button
                        className="btn-ghost"
                        onClick={toggleOverride}
                        style={{ background: '#f8fafc', padding: '4px 10px', fontSize: '0.75rem', borderRadius: '6px', fontWeight: 600, border: '1px solid #e2e8f0' }}
                    >
                        Adjust
                    </button>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '1.2rem' }}>
                    <button className="btn-ghost" style={{ padding: '10px', borderRadius: '12px', position: 'relative', border: 'none', background: '#f8fafc' }}>
                        <Bell size={20} color="var(--text-secondary)" />
                        <span style={{ position: 'absolute', top: '8px', right: '8px', width: '8px', height: '8px', background: 'var(--error)', borderRadius: '50%', border: '2px solid white' }} />
                    </button>
                    <div style={{ height: '32px', width: '1px', background: '#e2e8f0' }} />
                    <div style={{ textAlign: 'right' }}>
                        <p style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--text-primary)', display: 'flex', alignItems: 'center', gap: '6px' }}>
                            System Live
                            <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: 'var(--success)', boxShadow: '0 0 0 3px rgba(5, 150, 105, 0.1)' }} />
                        </p>
                        <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Lat: 24ms</p>
                    </div>
                </div>
            </div>
        </header>
    );
};
