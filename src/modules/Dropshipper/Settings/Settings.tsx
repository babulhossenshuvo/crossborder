import React from 'react';
import {
    User,
    Lock,
    Bell,
    Globe,
    CreditCard,
    Save
} from 'lucide-react';

export const DropshipperSettings: React.FC = () => {
    return (
        <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                    <h1 style={{ fontSize: '2.5rem', marginBottom: '0.5rem', fontWeight: 800 }}>Account Settings</h1>
                    <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem' }}>Manage your profile, security, and preferences.</p>
                </div>
                <button className="btn btn-primary">
                    <Save size={18} /> Save Changes
                </button>
            </div>

            <div style={{ display: 'flex', gap: '2rem' }}>
                {/* Sidebar */}
                <div style={{ width: '250px', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                    {[
                        { icon: User, label: 'Profile' },
                        { icon: Lock, label: 'Security' },
                        { icon: Bell, label: 'Notifications' },
                        { icon: Globe, label: 'Language & Region' },
                        { icon: CreditCard, label: 'Billing Method' },
                    ].map((item, i) => (
                        <button
                            key={i}
                            className="btn-ghost"
                            style={{
                                justifyContent: 'flex-start',
                                background: i === 0 ? 'var(--primary)11' : 'transparent',
                                color: i === 0 ? 'var(--primary)' : 'var(--text-secondary)',
                                border: i === 0 ? '1px solid var(--primary)' : 'none'
                            }}
                        >
                            <item.icon size={18} />
                            {item.label}
                        </button>
                    ))}
                </div>

                {/* Content */}
                <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '2rem' }}>

                    {/* Profile Information */}
                    <div className="card">
                        <h3 style={{ fontSize: '1.2rem', fontWeight: 800, marginBottom: '1.5rem' }}>Profile Information</h3>

                        <div style={{ display: 'flex', alignItems: 'center', gap: '2rem', marginBottom: '2rem' }}>
                            <div style={{ width: '100px', height: '100px', borderRadius: '50%', background: '#e2e8f0', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                <User size={40} color="#94a3b8" />
                            </div>
                            <div>
                                <button className="btn btn-ghost" style={{ border: '1px solid #e2e8f0', fontSize: '0.9rem', marginBottom: '0.5rem' }}>Change Avatar</button>
                                <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>JPG, GIF or PNG. Max size of 800K</p>
                            </div>
                        </div>

                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
                            <div>
                                <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: '0.5rem', color: '#475569' }}>Full Name</label>
                                <input defaultValue="Ahmed Khan" style={{ width: '100%', padding: '0.8rem', borderRadius: '8px', border: '1px solid #e2e8f0' }} />
                            </div>
                            <div>
                                <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: '0.5rem', color: '#475569' }}>Email Address</label>
                                <input defaultValue="ahmed@example.com" style={{ width: '100%', padding: '0.8rem', borderRadius: '8px', border: '1px solid #e2e8f0' }} />
                            </div>
                            <div>
                                <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: '0.5rem', color: '#475569' }}>Phone Number</label>
                                <input defaultValue="+880 1712 345678" style={{ width: '100%', padding: '0.8rem', borderRadius: '8px', border: '1px solid #e2e8f0' }} />
                            </div>
                            <div>
                                <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: '0.5rem', color: '#475569' }}>Company Name</label>
                                <input defaultValue="Ahmed Retail Group" style={{ width: '100%', padding: '0.8rem', borderRadius: '8px', border: '1px solid #e2e8f0' }} />
                            </div>
                        </div>
                    </div>

                    {/* Change Password */}
                    <div className="card">
                        <h3 style={{ fontSize: '1.2rem', fontWeight: 800, marginBottom: '1.5rem' }}>Change Password</h3>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', maxWidth: '400px' }}>
                            <input type="password" placeholder="Current Password" style={{ padding: '0.8rem', borderRadius: '8px', border: '1px solid #e2e8f0' }} />
                            <input type="password" placeholder="New Password" style={{ padding: '0.8rem', borderRadius: '8px', border: '1px solid #e2e8f0' }} />
                            <input type="password" placeholder="Confirm New Password" style={{ padding: '0.8rem', borderRadius: '8px', border: '1px solid #e2e8f0' }} />
                            <button className="btn btn-ghost" style={{ width: 'fit-content', border: '1px solid #e2e8f0', marginTop: '0.5rem' }}>Update Password</button>
                        </div>
                    </div>

                </div>
            </div>
        </div>
    );
};
