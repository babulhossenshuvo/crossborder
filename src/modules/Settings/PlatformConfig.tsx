import React from 'react';
import {
    Package, Mail,
    MessageSquare, Globe, Shield,
    Bell, Save
} from 'lucide-react';

export const PlatformConfig: React.FC = () => {
    return (
        <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                    <h1 style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>Platform Config</h1>
                    <p style={{ color: 'var(--text-secondary)' }}>Workflow rules, branding, and automation templates</p>
                </div>
                <button className="btn btn-primary">
                    <Save size={18} /> Save All Changes
                </button>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '2rem' }}>
                {/* Navigation / Categories */}
                <div className="card" style={{ height: 'fit-content' }}>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                        {[
                            { icon: Package, label: 'White Labeling' },
                            { icon: Mail, label: 'Email Templates' },
                            { icon: MessageSquare, label: 'SMS Gateway' },
                            { icon: Globe, label: 'Domain Settings' },
                            { icon: Shield, label: 'Security & Access' },
                            { icon: Bell, label: 'Notifications' },
                        ].map((item, i) => (
                            <button
                                key={i}
                                className="btn-ghost"
                                style={{
                                    justifyContent: 'flex-start',
                                    border: i === 0 ? '1px solid var(--primary)' : 'none',
                                    background: i === 0 ? 'var(--primary)11' : 'transparent',
                                    color: i === 0 ? 'var(--primary)' : 'var(--text-secondary)'
                                }}
                            >
                                <item.icon size={18} />
                                {item.label}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Content Area */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
                    <div className="card">
                        <h3 style={{ marginBottom: '1.5rem' }}>Packaging & Branding Rules</h3>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                                <div>
                                    <label style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '0.5rem', display: 'block' }}>Default Invoice Logo</label>
                                    <div style={{ border: '2px dashed var(--glass-border)', padding: '2rem', borderRadius: '8px', textAlign: 'center' }}>
                                        <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Drag & drop or click to upload</p>
                                    </div>
                                </div>
                                <div>
                                    <label style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '0.5rem', display: 'block' }}>Default Packaging Type</label>
                                    <select style={{ width: '100%', padding: '0.8rem', background: 'var(--bg-main)', border: '1px solid var(--glass-border)', color: 'white', borderRadius: '8px' }}>
                                        <option>Standard Bubble Wrap</option>
                                        <option>Premium Box (Eco-friendly)</option>
                                        <option>Plain White Bag (No Brand)</option>
                                    </select>
                                </div>
                            </div>

                            <div style={{ borderTop: '1px solid var(--glass-border)', paddingTop: '1.5rem' }}>
                                <h4 style={{ marginBottom: '1rem' }}>Advanced Rule Engine</h4>
                                <div className="glass" style={{ padding: '1rem', borderRadius: '8px' }}>
                                    <p style={{ fontSize: '0.85rem', marginBottom: '0.5rem' }}>IF <span style={{ color: 'var(--primary)' }}>Merchant = "FashionBD"</span> THEN <span style={{ color: 'var(--secondary)' }}>Use Customized Cardboard Box</span></p>
                                    <button className="btn-ghost" style={{ fontSize: '0.75rem', padding: '4px 8px' }}>Edit Rule</button>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="card">
                        <h3 style={{ marginBottom: '1.5rem' }}>Automation Templates</h3>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                            <div>
                                <label style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '0.5rem', display: 'block' }}>Order Arrived in China (SMS)</label>
                                <textarea
                                    defaultValue="Hi {{customer_name}}, your order {{order_id}} has arrived at our China warehouse. It's now being prepared for shipping to Bangladesh!"
                                    style={{
                                        width: '100%',
                                        height: '80px',
                                        padding: '1rem',
                                        background: 'var(--bg-main)',
                                        border: '1px solid var(--glass-border)',
                                        color: 'white',
                                        borderRadius: '8px',
                                        fontFamily: 'inherit',
                                        resize: 'none'
                                    }}
                                />
                            </div>
                            <div>
                                <label style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '0.5rem', display: 'block' }}>Customs Clearance (Email)</label>
                                <div className="glass" style={{ height: '120px', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyItems: 'center', justifyContent: 'center' }}>
                                    <p style={{ color: 'var(--text-muted)' }}>Rich HTML Editor Placeholder</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};
