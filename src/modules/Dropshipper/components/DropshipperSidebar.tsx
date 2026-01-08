import React from 'react';
import { NavLink } from 'react-router-dom';
import {
    LayoutDashboard,
    Store,
    DownloadCloud,
    Package,
    Wallet,
    LogOut,
    ShoppingBag,
    Grid,
    Truck,
    Code,
    Globe
} from 'lucide-react';

export const DropshipperSidebar: React.FC = () => {
    return (
        <aside style={{
            width: 'var(--sidebar-width)',
            height: '100vh',
            position: 'sticky',
            top: 0,
            padding: '2rem 0',
            display: 'flex',
            flexDirection: 'column',
            background: '#ffffff',
            borderRight: '1px solid var(--glass-border)',
            overflowY: 'auto'
        }}>
            {/* Brand Header */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', padding: '0 2rem', marginBottom: '2.5rem' }}>
                <div style={{
                    width: '40px',
                    height: '40px',
                    background: 'var(--secondary)',
                    borderRadius: '12px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    boxShadow: '0 8px 16px -4px rgba(99, 102, 241, 0.25)'
                }}>
                    <Store color="white" size={22} />
                </div>
                <div>
                    <h2 style={{ fontSize: '1.25rem', fontWeight: 800, letterSpacing: '-0.5px', color: 'var(--text-primary)', lineHeight: 1.1 }}>
                        Partner<span style={{ color: 'var(--secondary)' }}>Hub</span>
                    </h2>
                    <p style={{ fontSize: '0.65rem', color: 'var(--text-muted)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em', marginTop: '2px' }}>Dropshipper Portal</p>
                </div>
            </div>

            {/* Navigation */}
            <nav style={{ flex: 1, padding: '0 1rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <p style={{
                    fontSize: '0.7rem',
                    fontWeight: 800,
                    color: 'var(--text-muted)',
                    textTransform: 'uppercase',
                    letterSpacing: '0.1em',
                    padding: '0 1rem',
                    marginBottom: '0.2rem'
                }}>
                    Main Menu
                </p>

                {[
                    { icon: LayoutDashboard, label: 'Dashboard', path: '/dropshipper' },
                    { icon: Grid, label: 'Product Catalog', path: '/dropshipper/products' },
                    { icon: DownloadCloud, label: 'Import Products', path: '/dropshipper/import' },
                    { icon: Globe, label: 'Sourcing Manager', path: '/dropshipper/sourcing-manager' },
                    { icon: ShoppingBag, label: 'My Stores', path: '/dropshipper/stores' },
                    { icon: Package, label: 'My Orders', path: '/dropshipper/orders' },
                    { icon: Truck, label: 'Courier Integration', path: '/dropshipper/couriers' },
                    { icon: Code, label: 'API Settings', path: '/dropshipper/api' },
                    { icon: Wallet, label: 'Wallet & Finance', path: '/dropshipper/wallet' },
                ].map((item) => (
                    <NavLink
                        key={item.path}
                        to={item.path}
                        end={item.path === '/dropshipper'}
                        className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
                        style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '1rem',
                            padding: '0.8rem 1rem',
                            borderRadius: '12px',
                            color: 'var(--text-secondary)',
                            textDecoration: 'none',
                            transition: 'all 0.2s ease',
                            fontWeight: 600,
                            fontSize: '0.9rem'
                        }}
                    >
                        <item.icon size={18} />
                        {item.label}
                    </NavLink>
                ))}
            </nav>

            <div style={{ padding: '0 1.5rem', marginTop: 'auto' }}>
                <button className="btn btn-ghost" style={{ width: '100%', justifyContent: 'flex-start', color: 'var(--error)' }}>
                    <LogOut size={18} />
                    Logout
                </button>
            </div>
        </aside>
    );
};
