import React from 'react';
import {
    Instagram,
    Facebook,
    Twitter
} from 'lucide-react';

export const WebsiteFooter: React.FC = () => {
    return (
        <footer style={{
            background: '#ffffff',
            color: '#1a1a1a',
            padding: '80px 5% 40px',
            marginTop: 'auto',
            borderTop: '1px solid #e5e5e5'
        }}>
            <div style={{ maxWidth: '1400px', margin: '0 auto' }}>
                <div style={{ paddingBottom: '60px', borderBottom: '1px solid #e5e5e5', marginBottom: '60px' }}>
                    <div style={{ maxWidth: '400px' }}>
                        <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: '2rem', marginBottom: '1rem', color: '#1a1a1a' }}>
                            Discover products on the go with the GlobalTrade app
                        </h2>
                        <div style={{ display: 'flex', gap: '1rem' }}>
                            <button style={{ background: 'black', color: 'white', border: 'none', borderRadius: '4px', padding: '0.8rem 1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer' }}>
                                <span style={{ fontSize: '1.2rem' }}></span> App Store
                            </button>
                            <button style={{ background: 'black', color: 'white', border: 'none', borderRadius: '4px', padding: '0.8rem 1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer' }}>
                                <span style={{ fontSize: '1.2rem' }}>▶</span> Google Play
                            </button>
                        </div>
                    </div>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '4rem', marginBottom: '60px' }}>

                    {/* Columns */}
                    <div>
                        <h4 style={{ fontSize: '0.9rem', fontWeight: 600, marginBottom: '1.5rem', color: '#1a1a1a' }}>Company</h4>
                        <ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                            {['About us', 'Newsroom', 'Careers', 'Affiliates', 'Blog'].map(link => (
                                <li key={link}><a href="#" style={{ color: '#525252', textDecoration: 'none', fontSize: '0.9rem' }}>{link}</a></li>
                            ))}
                        </ul>
                    </div>

                    <div>
                        <h4 style={{ fontSize: '0.9rem', fontWeight: 600, marginBottom: '1.5rem', color: '#1a1a1a' }}>Explore</h4>
                        <ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                            {['Help center', 'Open with GlobalTrade', 'GlobalTrade Markets', 'Sell on GlobalTrade', 'Small Business Grant'].map(link => (
                                <li key={link}><a href="#" style={{ color: '#525252', textDecoration: 'none', fontSize: '0.9rem' }}>{link}</a></li>
                            ))}
                        </ul>
                    </div>

                    <div></div>

                    <div style={{ display: 'flex', gap: '1rem', justifyContent: 'flex-end' }}>
                        <Instagram size={20} color="#1a1a1a" cursor="pointer" />
                        <Facebook size={20} color="#1a1a1a" cursor="pointer" />
                        <Twitter size={20} color="#1a1a1a" cursor="pointer" />
                    </div>
                </div>

                <div style={{ fontSize: '0.8rem', color: '#737373', display: 'flex', gap: '1.5rem' }}>
                    <span>©2026 GlobalTrade Wholesale, Inc.</span>
                    <a href="#" style={{ color: '#737373', textDecoration: 'none' }}>Terms of Service</a>
                    <a href="#" style={{ color: '#737373', textDecoration: 'none' }}>Privacy Policy</a>
                    <a href="#" style={{ color: '#737373', textDecoration: 'none' }}>Cookie Policy</a>
                </div>
            </div>
        </footer>
    );
};
