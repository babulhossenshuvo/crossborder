import React from 'react';
import { WebsiteHeader } from '../components/WebsiteHeader';
import { WebsiteFooter } from '../components/WebsiteFooter';
import { Menu, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export const StorefrontHome: React.FC = () => {
    // SkyBuyBD-inspired Home Page layout
    const categories = [
        'Women\'s Fashion', 'Men\'s Fashion', 'Phones & Telecommunications',
        'Computer, Office & Security', 'Consumer Electronics', 'Jewelry & Watches',
        'Home, Pet & Appliances', 'Bags & Shoes', 'Toys, Kids & Babies',
        'Outdoor Fun & Sports', 'Beauty, Health & Hair', 'Automobiles & Motorcycles',
        'Tools & Home Improvement'
    ];

    const sliderImages = [
        'https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=1600', // Shopping Bag
        'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=1600', // Fashion
        'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=1600'  // Product
    ];

    const products = [
        { name: 'Waterproof Smart Watch', price_bdt: 2500, sold: 120, img: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600' },
        { name: 'Casual Men Sneakers', price_bdt: 3200, sold: 85, img: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600' },
        { name: 'Bluetooth Headphones', price_bdt: 1800, sold: 200, img: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600' },
        { name: 'Gaming Mechanical Keyboard', price_bdt: 4500, sold: 50, img: 'https://images.unsplash.com/photo-1587829709187-523568a0c309?w=600' },
        { name: 'Wireless Mouse', price_bdt: 850, sold: 300, img: 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=600' },
        { name: 'Polarized Sunglasses', price_bdt: 1200, sold: 150, img: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=600' },
        { name: 'Designer Handbag', price_bdt: 5600, sold: 40, img: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=600' },
        { name: '4K Action Camera', price_bdt: 8900, sold: 25, img: 'https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=600' },
    ];

    return (
        <div style={{ background: '#f1f5f9', minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
            <WebsiteHeader />

            <div style={{ maxWidth: '1400px', margin: '0 auto', width: '100%', padding: '1rem 5%' }}>

                {/* Hero Area: Sidebar + Slider + Right Banners */}
                <div style={{ display: 'grid', gridTemplateColumns: '260px 1fr 280px', gap: '1.5rem', height: '450px', marginBottom: '2rem' }}>

                    {/* Left Sidebar - Categories */}
                    <div style={{ background: 'white', borderRadius: '8px', overflow: 'hidden', boxShadow: '0 1px 3px rgba(0,0,0,0.1)', display: 'flex', flexDirection: 'column' }}>
                        <div style={{ background: '#1a1a1a', color: 'white', padding: '1rem', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                            <Menu size={18} /> Categories
                        </div>
                        <div style={{ flex: 1, overflowY: 'auto', padding: '0.5rem 0' }}>
                            {categories.map(cat => (
                                <Link key={cat} to="#" style={{ display: 'flex', justifyContent: 'space-between', padding: '0.7rem 1rem', textDecoration: 'none', color: '#475569', fontSize: '0.9rem', borderBottom: '1px solid #f1f5f9', alignItems: 'center' }}>
                                    {cat} <ChevronRight size={14} color="#cbd5e1" />
                                </Link>
                            ))}
                        </div>
                    </div>

                    {/* Main Slider */}
                    <div style={{ borderRadius: '8px', overflow: 'hidden', position: 'relative' }}>
                        <img src={sliderImages[0]} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                        <div style={{ position: 'absolute', bottom: '2rem', left: '2rem', color: 'white' }}>
                            <h2 style={{ fontSize: '2.5rem', fontWeight: 800, textShadow: '0 2px 10px rgba(0,0,0,0.3)', marginBottom: '1rem' }}>Global Shopping Festival</h2>
                            <button className="btn" style={{ background: '#ea580c', color: 'white', border: 'none', padding: '0.8rem 2rem', fontWeight: 700, borderRadius: '4px' }}>Shop Now</button>
                        </div>
                    </div>

                    {/* Right Banners - User/Promo */}
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                        {/* User Widget */}
                        <div style={{ background: 'white', padding: '1.5rem', borderRadius: '8px', textAlign: 'center', boxShadow: '0 1px 3px rgba(0,0,0,0.1)' }}>
                            <div style={{ width: '60px', height: '60px', background: '#f1f5f9', borderRadius: '50%', margin: '0 auto 1rem', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                <span style={{ fontSize: '1.5rem' }}>👋</span>
                            </div>
                            <p style={{ fontWeight: 600, color: '#1e293b', marginBottom: '0.5rem' }}>Hi, Welcome to SkyBuy</p>
                            <div style={{ display: 'flex', gap: '0.5rem', justifyContent: 'center' }}>
                                <button style={{ background: '#fff7ed', color: '#c2410c', border: 'none', padding: '0.4rem 1rem', borderRadius: '4px', fontWeight: 600, fontSize: '0.8rem', cursor: 'pointer' }}>Login</button>
                                <button style={{ background: '#fff7ed', color: '#c2410c', border: 'none', padding: '0.4rem 1rem', borderRadius: '4px', fontWeight: 600, fontSize: '0.8rem', cursor: 'pointer' }}>Register</button>
                            </div>
                        </div>

                        {/* Promo Banner */}
                        <div style={{ flex: 1, background: '#1e293b', borderRadius: '8px', padding: '1.5rem', color: 'white', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                            <h3 style={{ fontSize: '1.2rem', fontWeight: 700, marginBottom: '0.5rem', color: '#fbbf24' }}>Request for Sourcing</h3>
                            <p style={{ fontSize: '0.9rem', color: '#94a3b8', marginBottom: '1rem', lineHeight: 1.4 }}>Can't find what you're looking for? Upload an image or link.</p>
                            <button style={{ background: 'white', color: '#0f172a', border: 'none', padding: '0.6rem 1rem', borderRadius: '4px', fontWeight: 600, fontSize: '0.9rem' }}>Submit Request</button>
                        </div>
                    </div>
                </div>

                {/* Just For You / Trending Grid */}
                <div style={{ background: 'white', borderRadius: '8px', padding: '1.5rem', boxShadow: '0 1px 3px rgba(0,0,0,0.05)' }}>
                    <h2 style={{ fontSize: '1.5rem', fontWeight: 700, color: '#1e293b', marginBottom: '1.5rem', borderBottom: '2px solid #f1f5f9', paddingBottom: '1rem' }}>Just For You</h2>

                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: '1.5rem' }}>
                        {products.map((prod, i) => (
                            <div key={i} style={{ border: '1px solid #f1f5f9', borderRadius: '8px', overflow: 'hidden', cursor: 'pointer', transition: 'transform 0.2s', background: 'white' }} className="hover-card">
                                <div style={{ position: 'relative', aspectRatio: '1/1', background: '#f8fafc' }}>
                                    <img src={prod.img} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                                </div>
                                <div style={{ padding: '1rem' }}>
                                    <h3 style={{ fontSize: '0.95rem', fontWeight: 600, color: '#334155', marginBottom: '0.5rem', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{prod.name}</h3>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                        <span style={{ color: '#ea580c', fontWeight: 700, fontSize: '1.1rem' }}>৳ {prod.price_bdt}</span>
                                        <span style={{ fontSize: '0.75rem', color: '#94a3b8' }}>{prod.sold} sold</span>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

            </div>

            <WebsiteFooter />
        </div>
    );
};
