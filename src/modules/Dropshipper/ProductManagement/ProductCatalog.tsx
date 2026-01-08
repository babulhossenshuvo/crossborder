import React from 'react';
import {
    Search,
    Filter,
    Plus,
    Download,
    ShoppingCart,
    Layers
} from 'lucide-react';

export const ProductCatalog: React.FC = () => {
    const categories = ['Electronics', 'Fashion', 'Home & Living', 'Beauty', 'Kids', 'Automotive', 'Gadgets'];
    const products = [
        { id: 1, name: 'TWS Wireless Earbuds Pro', price: '৳ 1,250', margin: '35%', stock: 450, image: 'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=400', category: 'Electronics' },
        { id: 2, name: 'Men\'s Leather Messenger Bag', price: '৳ 2,800', margin: '42%', stock: 120, image: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=400', category: 'Fashion' },
        { id: 3, name: 'Smart Home Security Camera', price: '৳ 3,500', margin: '28%', stock: 85, image: 'https://images.unsplash.com/photo-1558002038-10912c6fa92e?w=400', category: 'Home & Living' },
        { id: 4, name: 'Minimalist Analog Watch', price: '৳ 1,950', margin: '50%', stock: 200, image: 'https://images.unsplash.com/photo-1524805444758-089113d48a6d?w=400', category: 'Fashion' },
        { id: 5, name: 'RGB Mechanical Keyboard', price: '৳ 4,200', margin: '30%', stock: 60, image: 'https://images.unsplash.com/photo-1511467687858-23d96c32e4ae?w=400', category: 'Electronics' },
        { id: 6, name: 'Organic Face Serum', price: '৳ 850', margin: '60%', stock: 1000, image: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=400', category: 'Beauty' }
    ];

    return (
        <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <div>
                    <h1 style={{ fontSize: '2.5rem', marginBottom: '0.5rem', fontWeight: 800 }}>Product Catalog</h1>
                    <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem' }}>Browse our global inventory and push products to your store instantly.</p>
                </div>
                <div style={{ display: 'flex', gap: '1rem' }}>
                    <button className="btn btn-ghost" style={{ background: 'white' }}>
                        <Plus size={18} /> Request Product
                    </button>
                    <button className="btn btn-primary" style={{ padding: '0.8rem 1.8rem', borderRadius: '12px' }}>
                        <Download size={18} /> Import Bulk
                    </button>
                </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '260px 1fr', gap: '2rem' }}>
                {/* Filters Sidebar */}
                <div style={{ background: 'white', padding: '1.5rem', borderRadius: '24px', height: 'fit-content', position: 'sticky', top: '100px' }}>
                    <h3 style={{ fontSize: '1.1rem', fontWeight: 800, marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <Filter size={18} /> Filters
                    </h3>

                    <div style={{ marginBottom: '2rem' }}>
                        <h4 style={{ fontSize: '0.9rem', fontWeight: 700, color: '#64748b', marginBottom: '1rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Categories</h4>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
                            {categories.map(cat => (
                                <label key={cat} style={{ display: 'flex', alignItems: 'center', gap: '0.8rem', cursor: 'pointer', fontSize: '0.95rem', color: '#334155' }}>
                                    <input type="checkbox" style={{ accentColor: 'var(--primary)', width: '16px', height: '16px' }} />
                                    {cat}
                                </label>
                            ))}
                        </div>
                    </div>

                    <div>
                        <h4 style={{ fontSize: '0.9rem', fontWeight: 700, color: '#64748b', marginBottom: '1rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Price Range</h4>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                            <input placeholder="Min" style={{ width: '100%', padding: '0.5rem', borderRadius: '8px', border: '1px solid #e2e8f0', fontSize: '0.9rem' }} />
                            <span style={{ color: '#94a3b8' }}>-</span>
                            <input placeholder="Max" style={{ width: '100%', padding: '0.5rem', borderRadius: '8px', border: '1px solid #e2e8f0', fontSize: '0.9rem' }} />
                        </div>
                    </div>
                </div>

                {/* Product Grid */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: 'white', padding: '1rem', borderRadius: '16px' }}>
                        <div style={{ position: 'relative', width: '300px' }}>
                            <Search size={16} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                            <input placeholder="Search by name, SKU, or tag..." style={{ width: '100%', padding: '0.6rem 1rem 0.6rem 2.5rem', fontSize: '0.9rem', border: '1px solid #e2e8f0', borderRadius: '10px' }} />
                        </div>
                        <div style={{ display: 'flex', gap: '1rem', alignItems: 'center', fontSize: '0.9rem', color: '#64748b' }}>
                            <span>Showing <strong>{products.length}</strong> results</span>
                            <select style={{ padding: '0.5rem', borderRadius: '8px', border: '1px solid #e2e8f0', color: '#334155', fontWeight: 600 }}>
                                <option>Sort by: Best Match</option>
                                <option>Price: Low to High</option>
                                <option>Price: High to Low</option>
                                <option>Highest Margin</option>
                            </select>
                        </div>
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1.5rem' }}>
                        {products.map(product => (
                            <div key={product.id} className="card" style={{ padding: '0', overflow: 'hidden', transition: 'transform 0.2s', border: '1px solid #f1f5f9' }}>
                                <div style={{ height: '200px', position: 'relative' }}>
                                    <img src={product.image} alt={product.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                                    <span style={{ position: 'absolute', top: '10px', left: '10px', background: 'rgba(255,255,255,0.9)', padding: '4px 8px', borderRadius: '4px', fontSize: '0.75rem', fontWeight: 700, color: '#0f172a' }}>
                                        {product.category}
                                    </span>
                                </div>
                                <div style={{ padding: '1.2rem' }}>
                                    <h3 style={{ fontSize: '1rem', fontWeight: 700, marginBottom: '0.5rem', height: '2.5rem', lineHeight: 1.3, display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>{product.name}</h3>

                                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '1rem' }}>
                                        <div>
                                            <p style={{ fontSize: '0.75rem', color: '#64748b' }}>DROPSHIP PRICE</p>
                                            <p style={{ fontSize: '1.2rem', fontWeight: 800, color: 'var(--primary)' }}>{product.price}</p>
                                        </div>
                                        <div style={{ textAlign: 'right' }}>
                                            <p style={{ fontSize: '0.75rem', color: '#64748b' }}>MARGIN</p>
                                            <p style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--success)' }}>~{product.margin}</p>
                                        </div>
                                    </div>

                                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.2rem', fontSize: '0.8rem', color: '#64748b' }}>
                                        <Layers size={14} /> Stock: <span style={{ fontWeight: 600, color: product.stock < 100 ? 'var(--warning)' : '#334155' }}>{product.stock} units</span>
                                    </div>

                                    <button className="btn btn-primary" style={{ width: '100%', borderRadius: '10px', padding: '0.7rem' }}>
                                        <ShoppingCart size={16} /> Add to Store
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};
