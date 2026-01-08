import React from 'react';
import { NavLink } from 'react-router-dom';
import {
    LayoutDashboard,
    Warehouse,
    Truck,
    Users,
    ShoppingBag,
    Settings,
    FileText,
    ShieldCheck,
    Zap,
    Database,
    Search,
    Users2,
    Wallet,
    BarChart3,
    Briefcase,
    Smartphone,
    Image as ImageIcon,
    UserCheck,
    ChevronRight,
    MessageSquare,
    MapPin,
    Network,
    Code
} from 'lucide-react';

interface NavItem {
    icon: any;
    label: string;
    path: string;
    badge?: string;
}

interface NavGroup {
    group: string;
    items: NavItem[];
}

const navigation: NavGroup[] = [
    {
        group: 'Operational Command',
        items: [
            { icon: LayoutDashboard, label: 'Global Dashboard', path: '/admin' },
            { icon: Zap, label: 'Massive Sync Engine', path: '/admin/products', badge: 'Live' },
            { icon: Warehouse, label: 'Cross-Border WMS', path: '/admin/wms' },
            { icon: Truck, label: 'Logistics Pipeline', path: '/admin/logistics' },
            { icon: MapPin, label: 'Dispatch Control', path: '/admin/dispatch' },
        ]
    },
    {
        group: 'Commerce & Partners',
        items: [
            { icon: ShoppingBag, label: 'Order Fulfillment', path: '/admin/fulfillment' },
            { icon: Users, label: 'Dropshipper Network', path: '/admin/dropshippers' },
            { icon: Users2, label: 'Customer CRM', path: '/admin/customers' },
            { icon: Database, label: 'Merchant Portal', path: '/admin/merchants' },
            { icon: Network, label: 'Affiliate Network', path: '/admin/affiliates' },
            { icon: Code, label: 'Developer API', path: '/admin/developer-api' },
        ]
    },
    {
        group: 'Finance & BI',
        items: [
            { icon: Wallet, label: 'Wallet & Finance', path: '/admin/finance' },
            { icon: BarChart3, label: 'Growth Reports', path: '/admin/reports' },
        ]
    },
    {
        group: 'Enterprise Setup',
        items: [
            { icon: Briefcase, label: 'Business Setup', path: '/admin/business-setup' },
            { icon: Settings, label: 'System Settings', path: '/admin/settings' },
            { icon: UserCheck, label: 'Staff & RBAC', path: '/admin/staff' },
            { icon: Smartphone, label: 'Marketing & SMS', path: '/admin/marketing' },
            { icon: ImageIcon, label: 'Media Library', path: '/admin/media' },
        ]
    },
    {
        group: 'Support & Resources',
        items: [
            { icon: MessageSquare, label: 'Support Tickets', path: '/admin/support' },
            { icon: FileText, label: 'System Blueprints', path: '/admin/docs' },
        ]
    }
];

interface SidebarProps {
    isOpen: boolean;
    onClose: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ isOpen, onClose }) => {
    return (
        <>
            {/* Mobile Overlay */}
            {isOpen && (
                <div
                    className="mobile-sidebar-overlay"
                    onClick={onClose}
                    style={{
                        position: 'fixed',
                        inset: 0,
                        background: 'rgba(0,0,0,0.5)',
                        zIndex: 40,
                        display: 'none' // Default hidden, shown via media query logic in CSS or JS check
                    }}
                />
            )}

            <aside
                className={isOpen ? 'mobile-sidebar-open' : ''}
                style={{
                    width: 'var(--sidebar-width)',
                    height: '100vh',
                    position: 'sticky',
                    top: 0,
                    padding: '2rem 0',
                    display: 'flex',
                    flexDirection: 'column',
                    background: '#ffffff',
                    borderRight: '1px solid var(--glass-border)',
                    overflowY: 'auto',
                    zIndex: 50,
                    transition: 'transform 0.3s ease',
                    // Responsive logic will handle the transform
                }}>
                {/* Brand Header */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', padding: '0 2rem', marginBottom: '2.5rem' }}>
                    <div style={{
                        width: '40px',
                        height: '40px',
                        background: 'var(--primary)',
                        borderRadius: '12px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        boxShadow: '0 8px 16px -4px var(--primary-glow)'
                    }}>
                        <Database color="white" size={22} />
                    </div>
                    <div>
                        <h2 style={{ fontSize: '1.25rem', fontWeight: 800, letterSpacing: '-0.5px', color: 'var(--text-primary)', lineHeight: 1.1 }}>
                            Billion<span style={{ color: 'var(--primary)' }}>Index</span>
                        </h2>
                        <p style={{ fontSize: '0.65rem', color: 'var(--text-muted)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em', marginTop: '2px' }}>Enterprise ERP</p>
                    </div>
                </div>

                {/* Search Mini */}
                <div style={{ padding: '0 1.5rem', marginBottom: '2rem' }}>
                    <div style={{ position: 'relative' }}>
                        <Search size={14} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                        <input
                            placeholder="Quick search (⌘+K)"
                            style={{
                                width: '100%',
                                padding: '0.6rem 0.6rem 0.6rem 2.2rem',
                                fontSize: '0.8rem',
                                background: '#f8fafc',
                                border: '1px solid #f1f5f9',
                                borderRadius: '10px'
                            }}
                        />
                    </div>
                </div>

                {/* Navigation Groups */}
                <nav style={{ flex: 1, padding: '0 1rem', display: 'flex', flexDirection: 'column', gap: '1.8rem' }}>
                    {navigation.map((group) => (
                        <div key={group.group}>
                            <p style={{
                                fontSize: '0.7rem',
                                fontWeight: 800,
                                color: 'var(--text-muted)',
                                textTransform: 'uppercase',
                                letterSpacing: '0.1em',
                                padding: '0 1rem',
                                marginBottom: '0.8rem'
                            }}>
                                {group.group}
                            </p>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.2rem' }}>
                                {group.items.map((item) => (
                                    <NavLink
                                        key={item.path}
                                        to={item.path}
                                        style={({ isActive }) => ({
                                            display: 'flex',
                                            alignItems: 'center',
                                            gap: '0.8rem',
                                            padding: '0.7rem 1rem',
                                            borderRadius: '10px',
                                            color: isActive ? 'var(--primary)' : 'var(--text-secondary)',
                                            background: isActive ? 'var(--primary)08' : 'transparent',
                                            textDecoration: 'none',
                                            fontSize: '0.88rem',
                                            fontWeight: isActive ? 700 : 500,
                                            transition: 'all 0.2s ease',
                                            position: 'relative'
                                        })}
                                    >
                                        <item.icon size={18} style={{ opacity: 0.9 }} />
                                        <span style={{ flex: 1 }}>{item.label}</span>
                                        {item.badge && (
                                            <span style={{
                                                fontSize: '0.6rem',
                                                background: 'var(--success)',
                                                color: 'white',
                                                padding: '2px 6px',
                                                borderRadius: '10px',
                                                fontWeight: 800
                                            }}>
                                                {item.badge}
                                            </span>
                                        )}
                                        <ChevronRight size={14} style={{ opacity: 0.3 }} />
                                    </NavLink>
                                ))}
                            </div>
                        </div>
                    ))}
                </nav>

                {/* User Session Footer */}
                <div style={{ padding: '1.5rem 1rem 0', marginTop: '2rem', borderTop: '1px solid #f1f5f9' }}>
                    <div style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '1rem',
                        padding: '1rem',
                        background: '#f8fafc',
                        borderRadius: '16px',
                        border: '1px solid #f1f5f9'
                    }}>
                        <div style={{
                            width: '40px',
                            height: '40px',
                            borderRadius: '12px',
                            background: 'white',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            boxShadow: '0 4px 6px -1px rgba(0,0,0,0.05)',
                            position: 'relative'
                        }}>
                            <ShieldCheck color="var(--primary)" size={20} />
                            <div style={{
                                position: 'absolute',
                                bottom: '-2px',
                                right: '-2px',
                                width: '12px',
                                height: '12px',
                                background: 'var(--success)',
                                borderRadius: '50%',
                                border: '2px solid white'
                            }} />
                        </div>
                        <div style={{ flex: 1, minWidth: 0 }}>
                            <p style={{ fontSize: '0.85rem', fontWeight: 800, color: 'var(--text-primary)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>Babul Hossen</p>
                            <p style={{ fontSize: '0.7rem', color: 'var(--text-muted)', fontWeight: 600 }}>Master Admin</p>
                        </div>
                    </div>
                </div>
            </aside>
            <style>{`
            @media (max-width: 1024px) {
                aside {
                    position: fixed !important;
                    left: 0;
                    top: 0;
                    transform: translateX(-100%);
                }
                .mobile-sidebar-open {
                    transform: translateX(0) !important;
                }
                /* Show overlay when open on mobile */
                .mobile-sidebar-overlay {
                    display: block !important;
                }
            }
        `}</style>
        </>
    );
};
