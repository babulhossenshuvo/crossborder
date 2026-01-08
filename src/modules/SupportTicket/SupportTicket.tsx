import React, { useState } from 'react';
import {
    MessageSquare,
    Search,
    Filter,
    Clock,
    User,
    Tag,
    AlertCircle,
    CheckCircle2,
    LifeBuoy,
    ChevronRight,
    Plus
} from 'lucide-react';

export const SupportTicket: React.FC = () => {
    const [activeFilter, setActiveFilter] = useState('open');

    const tickets = [
        { id: 'TIC-9402', title: 'Product Sync Conflict - Cluster A', user: 'Admin_Sarah', priority: 'HIGH', status: 'open', age: '12m' },
        { id: 'TIC-9403', title: 'Wallet Balance Mismatch (ID: 8821)', user: 'Merchant_Joldi', priority: 'MEDIUM', status: 'open', age: '1h' },
        { id: 'TIC-9404', title: 'CN-GZ Warehouse Scanning Slow', user: 'WH_Operator_04', priority: 'URGENT', status: 'open', age: '22m' },
        { id: 'TIC-9405', title: 'API Gateway Timeout - BKash', user: 'System_Auto', priority: 'HIGH', status: 'resolved', age: '5h' },
    ];

    const getPriorityColor = (p: string) => {
        switch (p) {
            case 'URGENT': return 'var(--error)';
            case 'HIGH': return 'var(--warning)';
            case 'MEDIUM': return 'var(--primary)';
            default: return 'var(--text-muted)';
        }
    };

    return (
        <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <div>
                    <h1 style={{ fontSize: '2.5rem', marginBottom: '0.5rem', fontWeight: 800 }}>Support Command</h1>
                    <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem' }}>Enterprise help desk for merchants and operations</p>
                </div>
                <button className="btn btn-primary" style={{ padding: '0.8rem 1.8rem', borderRadius: '12px' }}>
                    <Plus size={18} />
                    Launch New Ticket
                </button>
            </div>

            {/* KPI Stats */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '1.5rem' }}>
                {[
                    { label: 'Unassigned', value: '12', color: 'var(--primary)', icon: LifeBuoy },
                    { label: 'Avg Response', value: '14m', color: 'var(--success)', icon: Clock },
                    { label: 'Critical Esc.', value: '03', color: 'var(--error)', icon: AlertCircle },
                    { label: 'Resolution Rate', value: '98.2%', color: 'var(--accent)', icon: CheckCircle2 },
                ].map((stat, i) => (
                    <div key={i} className="card" style={{ display: 'flex', alignItems: 'center', gap: '1.2rem' }}>
                        <div style={{ width: '45px', height: '45px', borderRadius: '12px', background: stat.color + '11', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                            <stat.icon size={22} color={stat.color} />
                        </div>
                        <div>
                            <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', fontWeight: 600 }}>{stat.label}</p>
                            <h3 style={{ fontSize: '1.4rem', fontWeight: 800 }}>{stat.value}</h3>
                        </div>
                    </div>
                ))}
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '1.5rem' }}>
                <div className="card">
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                        <div style={{ display: 'flex', gap: '1.5rem' }}>
                            {['open', 'waiting', 'resolved'].map(f => (
                                <button
                                    key={f}
                                    onClick={() => setActiveFilter(f)}
                                    style={{
                                        background: 'none',
                                        border: 'none',
                                        fontSize: '0.9rem',
                                        fontWeight: 700,
                                        color: activeFilter === f ? 'var(--primary)' : 'var(--text-muted)',
                                        cursor: 'pointer',
                                        position: 'relative',
                                        paddingBottom: '0.5rem',
                                        textTransform: 'capitalize'
                                    }}
                                >
                                    {f}
                                    {activeFilter === f && <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: '3px', background: 'var(--primary)', borderRadius: '2px' }} />}
                                </button>
                            ))}
                        </div>
                        <div style={{ display: 'flex', gap: '0.8rem' }}>
                            <div style={{ position: 'relative' }}>
                                <Search size={16} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                                <input placeholder="Search tickets..." style={{ padding: '0.6rem 1rem 0.6rem 2.5rem', fontSize: '0.85rem', width: '250px' }} />
                            </div>
                            <button className="btn btn-ghost" style={{ background: 'white' }}><Filter size={16} /> Filters</button>
                        </div>
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
                        {tickets.filter(t => t.status === activeFilter).map(ticket => (
                            <div key={ticket.id} className="glass" style={{ padding: '1.2rem', borderRadius: '16px', display: 'flex', alignItems: 'center', gap: '1.5rem', cursor: 'pointer', transition: 'transform 0.2s', border: '1px solid #f1f5f9' }}>
                                <div style={{ padding: '0.8rem', background: '#f8fafc', borderRadius: '12px' }}>
                                    <MessageSquare size={20} color="var(--primary)" />
                                </div>
                                <div style={{ flex: 1 }}>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem', marginBottom: '0.3rem' }}>
                                        <span style={{ fontSize: '0.75rem', fontWeight: 800, color: 'var(--primary)', background: 'var(--primary)11', padding: '2px 8px', borderRadius: '4px' }}>{ticket.id}</span>
                                        <h4 style={{ fontSize: '1rem', fontWeight: 700 }}>{ticket.title}</h4>
                                    </div>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '1.2rem', fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                                        <span style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}><User size={14} /> {ticket.user}</span>
                                        <span style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}><Tag size={14} /> Systems</span>
                                        <span style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}><Clock size={14} /> {ticket.age} ago</span>
                                    </div>
                                </div>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                                    <div style={{ textAlign: 'right' }}>
                                        <p style={{ fontSize: '0.7rem', fontWeight: 800, color: getPriorityColor(ticket.priority), marginBottom: '2px' }}>{ticket.priority}</p>
                                        <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Priority</p>
                                    </div>
                                    <ChevronRight size={18} color="var(--text-muted)" />
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};
