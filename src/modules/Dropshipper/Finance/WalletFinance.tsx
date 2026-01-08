import React from 'react';
import {
    Wallet,
    ArrowDownLeft,
    CreditCard,
    History,
    Download
} from 'lucide-react';

export const WalletFinance: React.FC = () => {
    return (
        <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <div>
                    <h1 style={{ fontSize: '2.5rem', marginBottom: '0.5rem', fontWeight: 800 }}>Finance & Wallet</h1>
                    <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem' }}>Manage your funds, top-up balance, and view transaction history.</p>
                </div>
                <div style={{ display: 'flex', gap: '1rem' }}>
                    <button className="btn btn-ghost" style={{ background: 'white' }}>
                        <History size={18} /> History
                    </button>
                    <button className="btn btn-primary" style={{ padding: '0.8rem 1.8rem', borderRadius: '12px' }}>
                        <ArrowDownLeft size={18} /> Add Funds
                    </button>
                </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1.5fr 1fr', gap: '2rem' }}>
                {/* Balance Card */}
                <div style={{
                    background: 'linear-gradient(135deg, #4f46e5 0%, #3730a3 100%)',
                    borderRadius: '24px',
                    padding: '2.5rem',
                    color: 'white',
                    position: 'relative',
                    overflow: 'hidden'
                }}>
                    <div style={{ position: 'relative', zIndex: 2 }}>
                        <p style={{ fontSize: '0.9rem', opacity: 0.8, fontWeight: 600, marginBottom: '0.5rem' }}>AVAILABLE BALANCE</p>
                        <h2 style={{ fontSize: '3.5rem', fontWeight: 800, marginBottom: '2rem', lineHeight: 1 }}>৳ 15,200.00</h2>

                        <div style={{ display: 'flex', gap: '3rem' }}>
                            <div>
                                <p style={{ fontSize: '0.8rem', opacity: 0.8, marginBottom: '0.2rem' }}>Last Deposit</p>
                                <p style={{ fontSize: '1.2rem', fontWeight: 700 }}>+ ৳ 10,000</p>
                            </div>
                            <div>
                                <p style={{ fontSize: '0.8rem', opacity: 0.8, marginBottom: '0.2rem' }}>Spent this Month</p>
                                <p style={{ fontSize: '1.2rem', fontWeight: 700 }}>- ৳ 4,500</p>
                            </div>
                        </div>
                    </div>
                    {/* Decorative Elements */}
                    <Wallet size={300} color="white" style={{ position: 'absolute', right: '-50px', bottom: '-80px', opacity: 0.1, transform: 'rotate(-15deg)' }} />
                </div>

                {/* Quick Actions / Payment Methods */}
                <div className="card">
                    <h3 style={{ marginBottom: '1.5rem', fontWeight: 800 }}>Payment Methods</h3>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', padding: '1rem', border: '1px solid #e2e8f0', borderRadius: '12px' }}>
                            <div style={{ width: '40px', height: '40px', background: '#f8fafc', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                <CreditCard size={20} color="var(--primary)" />
                            </div>
                            <div style={{ flex: 1 }}>
                                <p style={{ fontWeight: 700, fontSize: '0.9rem' }}>Visa Ending in 4242</p>
                                <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Expiry 12/28</p>
                            </div>
                            <span style={{ fontSize: '0.7rem', fontWeight: 700, padding: '2px 8px', background: 'var(--success)11', color: 'var(--success)', borderRadius: '4px' }}>Primary</span>
                        </div>
                        <button className="btn btn-ghost" style={{ border: '1px dashed #cbd5e1', justifyContent: 'center', color: 'var(--text-muted)' }}>
                            + Add New Method
                        </button>
                    </div>
                </div>
            </div>

            {/* Transaction History */}
            <div className="card">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                    <h3 style={{ fontWeight: 800 }}>Recent Transactions</h3>
                    <button style={{ background: 'none', border: 'none', color: 'var(--primary)', fontSize: '0.9rem', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '0.4rem', cursor: 'pointer' }}>
                        <Download size={16} /> Export Statement
                    </button>
                </div>

                <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                    <thead>
                        <tr style={{ textAlign: 'left', borderBottom: '1px solid #f1f5f9', color: 'var(--text-muted)', fontSize: '0.8rem' }}>
                            <th style={{ paddingBottom: '1rem' }}>Transaction ID</th>
                            <th style={{ paddingBottom: '1rem' }}>Date</th>
                            <th style={{ paddingBottom: '1rem' }}>Description</th>
                            <th style={{ paddingBottom: '1rem' }}>Amount</th>
                            <th style={{ paddingBottom: '1rem' }}>Status</th>
                        </tr>
                    </thead>
                    <tbody>
                        {[
                            { id: 'TXN-8821', date: 'Oct 24, 2025', desc: 'Order #DS-8842 Fulfillment', amt: '- ৳ 1,250', type: 'debit' },
                            { id: 'TXN-8820', date: 'Oct 22, 2025', desc: 'Wallet Top-up (Bkash)', amt: '+ ৳ 10,000', type: 'credit' },
                            { id: 'TXN-8819', date: 'Oct 20, 2025', desc: 'Subscription Fee (Pro)', amt: '- ৳ 500', type: 'debit' },
                        ].map((tx, i) => (
                            <tr key={i} style={{ borderBottom: '1px solid #f1f5f9', fontSize: '0.9rem' }}>
                                <td style={{ padding: '1rem 0', fontWeight: 600, fontFamily: 'monospace', color: 'var(--text-secondary)' }}>{tx.id}</td>
                                <td style={{ color: 'var(--text-secondary)' }}>{tx.date}</td>
                                <td style={{ fontWeight: 600 }}>{tx.desc}</td>
                                <td style={{ fontWeight: 700, color: tx.type === 'credit' ? 'var(--success)' : 'var(--text-primary)' }}>{tx.amt}</td>
                                <td>
                                    <span style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--success)', display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                                        Completed
                                    </span>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};
