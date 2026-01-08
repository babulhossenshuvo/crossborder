import React, { useState, useEffect } from 'react';
import {
    ShoppingBag,
    User,
    Phone,
    HelpCircle,
    ChevronDown,
    Camera
} from 'lucide-react';
import { Link } from 'react-router-dom';

export const WebsiteHeader: React.FC = () => {
    // SkyBuyBD Style Header
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 20);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <>
            {/* Top Bar - Contact & Currency */}
            <div style={{ background: '#f8fafc', borderBottom: '1px solid #e2e8f0', padding: '0.5rem 5%', fontSize: '0.85rem' }}>
                <div style={{ maxWidth: '1400px', margin: '0 auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div style={{ display: 'flex', gap: '1.5rem', color: '#64748b' }}>
                        <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}><Phone size={14} /> +880 1XXX-XXXXXX</span>
                        <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}><HelpCircle size={14} /> Help Center</span>
                    </div>
                    <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'center' }}>
                        <span style={{ cursor: 'pointer', color: '#64748b' }}>App Download</span>
                        <span style={{ display: 'flex', alignItems: 'center', gap: '4px', cursor: 'pointer', color: '#475569', fontWeight: 600 }}>
                            English <ChevronDown size={12} />
                        </span>
                        <span style={{ display: 'flex', alignItems: 'center', gap: '4px', cursor: 'pointer', color: '#475569', fontWeight: 600 }}>
                            BDT <ChevronDown size={12} />
                        </span>
                    </div>
                </div>
            </div>

            {/* Main Header - Sticky */}
            <header style={{
                position: 'sticky',
                top: 0,
                zIndex: 1000,
                background: '#ffffff',
                boxShadow: scrolled ? '0 4px 6px -1px rgba(0,0,0,0.05)' : 'none',
                borderBottom: '1px solid #e2e8f0',
                padding: '1rem 5%',
                transition: 'all 0.3s'
            }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '100%', maxWidth: '1400px', margin: '0 auto', gap: '2rem' }}>

                    {/* Logo */}
                    <Link to="/" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '0.8rem', minWidth: '180px' }}>
                        <span style={{
                            fontSize: '2rem',
                            fontFamily: 'var(--font-heading)',
                            fontWeight: 800,
                            color: 'var(--primary)',
                            letterSpacing: '-1px'
                        }}>
                            Sky<span style={{ color: '#0f172a' }}>Buy</span>
                        </span>
                    </Link>

                    {/* Search Bar - Massive */}
                    <div style={{ flex: 1, position: 'relative' }}>
                        <div style={{
                            display: 'flex',
                            border: '2px solid var(--primary)',
                            borderRadius: '8px',
                            overflow: 'hidden',
                            height: '48px',
                            background: '#f8fafc'
                        }}>
                            <div style={{ padding: '0 1rem', display: 'flex', alignItems: 'center', background: '#f8fafc', borderRight: '1px solid #e2e8f0', cursor: 'pointer', fontSize: '0.9rem', color: '#475569', gap: '4px' }}>
                                All <ChevronDown size={14} />
                            </div>
                            <input
                                placeholder="Search by keyword, or paste AliExpress / Amazon / 1688 link..."
                                style={{
                                    flex: 1,
                                    border: 'none',
                                    padding: '0 1rem',
                                    fontSize: '0.95rem',
                                    outline: 'none',
                                    background: 'transparent'
                                }}
                            />
                            <button style={{ padding: '0 1rem', background: 'transparent', border: 'none', borderLeft: '1px solid #e2e8f0', cursor: 'pointer', color: '#64748b', display: 'flex', alignItems: 'center' }}>
                                <Camera size={20} />
                            </button>
                            <button style={{ padding: '0 2rem', background: 'var(--primary)', border: 'none', color: 'white', fontWeight: 600, cursor: 'pointer', fontSize: '1rem' }}>
                                Search
                            </button>
                        </div>
                    </div>

                    {/* Actions */}
                    <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', minWidth: 'fit-content' }}>
                        <div style={{ textAlign: 'center', cursor: 'pointer' }}>
                            <User size={24} color="#475569" style={{ margin: '0 auto', display: 'block' }} />
                            <span style={{ fontSize: '0.75rem', color: '#64748b' }}>Account</span>
                        </div>
                        <div style={{ textAlign: 'center', cursor: 'pointer', position: 'relative' }}>
                            <ShoppingBag size={24} color="#475569" style={{ margin: '0 auto', display: 'block' }} />
                            <span style={{ fontSize: '0.75rem', color: '#64748b' }}>Cart</span>
                            <span style={{ position: 'absolute', top: '-5px', right: '-5px', background: 'var(--primary)', color: 'white', borderRadius: '50%', width: '18px', height: '18px', fontSize: '0.7rem', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700 }}>2</span>
                        </div>
                    </div>
                </div>
            </header>
        </>
    );
};
