import React from 'react';
import {
    Wallet,
    ArrowUpRight,
    ArrowDownLeft,
    DollarSign,
    PieChart,
    Download
} from 'lucide-react';

export const GlobalFinance: React.FC = () => {
    return (
        <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                    <h1 style={{ fontSize: '2rem', marginBottom: '0.5rem', fontWeight: 800 }}>Financial Overview</h1>
                    <p style={{ color: 'var(--text-secondary)' }}>Monitor platform revenue, payouts, and commission earnings.</p>
                </div>
                <div style={{ display: 'flex', gap: '1rem' }}>
                    <button className="btn btn-ghost" style={{ border: '1px solid var(--glass-border)' }}>
                        <Download size={18} /> Reports
                    </button>
                    <button className="btn btn-primary">
                        <Wallet size={18} /> Manage Payouts
                    </button>
                </div>
            </div>

            {/* Main Stats */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1.5rem' }}>
                {/* Total Balance */}
                <div className="card" style={{ background: 'linear-gradient(135deg, var(--primary) 0%, #4338ca 100%)', color: 'white', border: 'none' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1.5rem' }}>
                        <div style={{ background: 'rgba(255,255,255,0.2)', padding: '0.6rem', borderRadius: '10px' }}>
                            <Wallet size={24} color="white" />
                        </div>
                        <span style={{ fontSize: '0.8rem', fontWeight: 600, background: 'rgba(255,255,255,0.2)', padding: '4px 10px', borderRadius: '50px' }}>
                            +24.5% vs last month
                        </span>
                    </div>
                    <p style={{ fontSize: '0.9rem', opacity: 0.9, marginBottom: '0.2rem' }}>Total Platform Revenue</p>
                    <h2 style={{ fontSize: '2.5rem', fontWeight: 800 }}>৳ 4,520,000</h2>
                </div>

                {/* Processing */}
                <div className="card">
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1.5rem' }}>
                        <div style={{ background: 'var(--warning)11', padding: '0.6rem', borderRadius: '10px' }}>
                            <PieChart size={24} color="var(--warning)" />
                        </div>
                    </div>
                    <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', marginBottom: '0.2rem' }}>Pending Payouts</p>
                    <h2 style={{ fontSize: '2.5rem', fontWeight: 800, color: 'var(--text-primary)' }}>৳ 125,400</h2>
                    <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '0.5rem' }}>To 45 dropshippers</p>
                </div>

                {/* Net Profit */}
                <div className="card">
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1.5rem' }}>
                        <div style={{ background: 'var(--success)11', padding: '0.6rem', borderRadius: '10px' }}>
                            <DollarSign size={24} color="var(--success)" />
                        </div>
                    </div>
                    <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', marginBottom: '0.2rem' }}>Net Profit (Commissions)</p>
                    <h2 style={{ fontSize: '2.5rem', fontWeight: 800, color: 'var(--text-primary)' }}>৳ 850,000</h2>
                </div>
            </div>

            {/* Recent Transactions & Requests */}
            <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '2rem' }}>
                <div className="card">
                    <h3 style={{ fontSize: '1.2rem', fontWeight: 800, marginBottom: '1.5rem' }}>Recent Transactions</h3>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                        {[
                            { id: 'TRX-9981', to: 'Ahmed Retail Group', amount: '৳ 25,000', type: 'Payout', status: 'Completed', date: 'Today, 10:23 AM' },
                            { id: 'TRX-9982', to: 'Dhaka Gadgets', amount: '৳ 12,400', type: 'Payout', status: 'Processing', date: 'Yesterday' },
                            { id: 'TRX-9983', to: 'Platform Fee', amount: '৳ 450', type: 'Commission', status: 'Completed', date: 'Yesterday' },
                            { id: 'TRX-9984', to: 'Sylhet Organic', amount: '৳ 8,200', type: 'Payout', status: 'Completed', date: '2 days ago' },
                            { id: 'TRX-9985', to: 'Chittagong Mart', amount: '৳ 45,000', type: 'Payout', status: 'Failed', date: '3 days ago' },
                        ].map((trx, i) => (
                            <div key={i} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0.8rem', borderBottom: i !== 4 ? '1px solid var(--glass-border)' : 'none' }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                                    <div style={{
                                        padding: '0.6rem',
                                        borderRadius: '50%',
                                        background: trx.type === 'Payout' ? 'rgba(239, 68, 68, 0.1)' : 'rgba(34, 197, 94, 0.1)',
                                        color: trx.type === 'Payout' ? 'var(--error)' : 'var(--success)'
                                    }}>
                                        {trx.type === 'Payout' ? <ArrowUpRight size={18} /> : <ArrowDownLeft size={18} />}
                                    </div>
                                    <div>
                                        <p style={{ fontWeight: 600, color: 'var(--text-primary)' }}>{trx.to}</p>
                                        <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{trx.date} • {trx.id}</p>
                                    </div>
                                </div>
                                <div style={{ textAlign: 'right' }}>
                                    <p style={{ fontWeight: 800, fontSize: '1rem' }}>{trx.amount}</p>
                                    <span style={{
                                        fontSize: '0.7rem',
                                        fontWeight: 700,
                                        color: trx.status === 'Completed' ? 'var(--success)' : trx.status === 'Processing' ? 'var(--warning)' : 'var(--error)'
                                    }}>
                                        {trx.status}
                                    </span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="card" style={{ height: 'fit-content' }}>
                    <h3 style={{ fontSize: '1.2rem', fontWeight: 800, marginBottom: '1.5rem' }}>Quick Payout</h3>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                        <div>
                            <label style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '0.5rem', display: 'block' }}>Select Recipient</label>
                            <select style={{ width: '100%', padding: '0.8rem', borderRadius: '8px', border: '1px solid var(--glass-border)', background: 'var(--bg-main)', color: 'white' }}>
                                <option>Ahmed Retail Group</option>
                                <option>Dhaka Gadgets</option>
                            </select>
                        </div>
                        <div>
                            <label style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '0.5rem', display: 'block' }}>Amount (BDT)</label>
                            <div style={{ position: 'relative' }}>
                                <span style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', fontWeight: 700 }}>৳</span>
                                <input
                                    type="number"
                                    placeholder="0.00"
                                    style={{ width: '100%', padding: '0.8rem 0.8rem 0.8rem 2.5rem', borderRadius: '8px', border: '1px solid var(--glass-border)', background: 'var(--bg-main)', color: 'white' }}
                                />
                            </div>
                        </div>
                        <button className="btn btn-primary" style={{ marginTop: '0.5rem' }}>
                            Process Payout <ArrowUpRight size={16} />
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};
