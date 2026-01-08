import React from 'react';
import {
    XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area
} from 'recharts';
import {
    Activity, Zap, Server, Search, Filter, Globe, Database, Cpu
} from 'lucide-react';

const data = [
    { name: 'Mon', revenue: 4000, items: 2400000 },
    { name: 'Tue', revenue: 3000, items: 1980000 },
    { name: 'Wed', revenue: 2000, items: 9800000 },
    { name: 'Thu', revenue: 2780, items: 3900000 },
    { name: 'Fri', revenue: 1890, items: 4800000 },
    { name: 'Sat', revenue: 2390, items: 3800000 },
    { name: 'Sun', revenue: 3490, items: 4300000 },
];

const clusterData = [
    { region: 'CN-East', load: 45, status: 'Healthy' },
    { region: 'CN-South', load: 82, status: 'High Traffic' },
    { region: 'BD-Dhaka', load: 30, status: 'Healthy' },
    { region: 'EU-West', load: 12, status: 'Idle' },
];

export const GlobalDashboard: React.FC = () => {
    return (
        <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
                <div>
                    <h1 style={{ fontSize: '2.5rem', marginBottom: '0.5rem', fontWeight: 800, letterSpacing: '-1px' }}>Global Index Command</h1>
                    <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem' }}>Managing 1.2 Billion+ Cross-Border Product Entities</p>
                </div>
                <div style={{ display: 'flex', gap: '1rem' }}>
                    <div style={{ background: '#f1f5f9', padding: '0.5rem 1rem', borderRadius: '12px', display: 'flex', alignItems: 'center', gap: '0.8rem', border: '1px solid #e2e8f0' }}>
                        <Activity size={16} color="var(--success)" />
                        <span style={{ fontSize: '0.85rem', fontWeight: 600 }}>System Latency: 12ms</span>
                    </div>
                    <button className="btn btn-primary" style={{ padding: '0.8rem 1.5rem' }}>
                        <Zap size={18} />
                        Sync Massive Batch
                    </button>
                </div>
            </div>

            {/* Scale KPI Cards */}
            <div className="grid-responsive-kpi" style={{ display: 'grid', gap: '1.5rem' }}>
                {[
                    { label: 'Total Indexed Products', value: '1.24B', trend: 'Global Reach', icon: Database, color: 'var(--primary)' },
                    { label: 'Active Sync Streams', value: '42,400', trend: 'Real-time', icon: Zap, color: 'var(--success)' },
                    { label: 'Marketplace Nodes', value: '18', trend: 'CN/US/EU', icon: Globe, color: 'var(--accent)' },
                    { label: 'Search Queries/Sec', value: '250K', trend: '0.4s p99', icon: Search, color: 'var(--secondary)' },
                ].map((kpi, i) => (
                    <div key={i} className="card" style={{ padding: '1.8rem' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1.2rem' }}>
                            <div style={{ padding: '0.6rem', borderRadius: '12px', background: kpi.color + '11' }}>
                                <kpi.icon size={24} color={kpi.color} />
                            </div>
                            <span style={{ fontSize: '0.8rem', padding: '4px 10px', borderRadius: '20px', background: '#f8fafc', color: 'var(--text-muted)', fontWeight: 600, border: '1px solid #f1f5f9' }}>
                                {kpi.trend}
                            </span>
                        </div>
                        <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', fontWeight: 500 }}>{kpi.label}</p>
                        <h3 style={{ fontSize: '2.2rem', marginTop: '0.5rem', fontWeight: 800 }}>{kpi.value}</h3>
                    </div>
                ))}
            </div>

            <div className="grid-responsive-charts" style={{ display: 'grid', gap: '1.5rem' }}>
                {/* Elastic Search Analytics */}
                <div className="card">
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                        <div>
                            <h3>Index Growth & Query Volume</h3>
                            <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Aggregate synchronization across all global shards</p>
                        </div>
                        <select className="btn-ghost" style={{ padding: '0.4rem 0.8rem', fontSize: '0.8rem' }}>
                            <option>Last 24 Hours</option>
                            <option>Last 7 Days</option>
                        </select>
                    </div>
                    <div style={{ height: '350px' }}>
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={data}>
                                <defs>
                                    <linearGradient id="colorItems" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="var(--primary)" stopOpacity={0.15} />
                                        <stop offset="95%" stopColor="var(--primary)" stopOpacity={0} />
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
                                <XAxis dataKey="name" stroke="var(--text-muted)" fontSize={12} tickLine={false} axisLine={false} />
                                <YAxis stroke="var(--text-muted)" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(value) => `${value / 1000000}M`} />
                                <Tooltip
                                    contentStyle={{ background: 'white', border: 'none', borderRadius: '12px', boxShadow: 'var(--shadow-lg)' }}
                                />
                                <Area type="monotone" dataKey="items" stroke="var(--primary)" fillOpacity={1} fill="url(#colorItems)" strokeWidth={4} />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* Node Cluster Health */}
                <div className="card">
                    <h3 style={{ marginBottom: '1.5rem' }}>Elastic Cluster Status</h3>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem' }}>
                        {clusterData.map((node, i) => (
                            <div key={i} style={{ padding: '1.2rem', background: '#f8fafc', borderRadius: '16px', border: '1px solid #f1f5f9' }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.8rem' }}>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem' }}>
                                        <Server size={18} color={node.load > 80 ? 'var(--error)' : 'var(--primary)'} />
                                        <span style={{ fontWeight: 700, fontSize: '1rem' }}>{node.region}</span>
                                    </div>
                                    <span style={{ fontSize: '0.8rem', fontWeight: 600, color: node.load > 80 ? 'var(--error)' : 'var(--success)' }}>
                                        {node.status}
                                    </span>
                                </div>
                                <div style={{ width: '100%', height: '8px', background: '#e2e8f0', borderRadius: '4px', overflow: 'hidden' }}>
                                    <div style={{ width: `${node.load}%`, height: '100%', background: node.load > 80 ? 'var(--error)' : 'var(--primary)', transition: 'width 1s ease' }} />
                                </div>
                                <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '0.6rem', fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                                    <span>Load: {node.load}%</span>
                                    <span>Available Bins: 1.2M</span>
                                </div>
                            </div>
                        ))}
                    </div>
                    <button className="btn btn-ghost" style={{ width: '100%', marginTop: '1.5rem', justifyContent: 'center', background: 'white' }}>
                        Manage Cluster Shards
                    </button>
                </div>
            </div>

            {/* High Density Product Search Engine Interface */}
            <div className="card">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                        <Cpu size={24} color="var(--primary)" />
                        <h3>Billion-Scale Global Search Engine</h3>
                    </div>
                    <div style={{ display: 'flex', gap: '0.8rem' }}>
                        <div style={{ position: 'relative' }}>
                            <Search size={16} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                            <input placeholder="Global UID, SKU, or Keyword..." style={{ padding: '0.6rem 1rem 0.6rem 2.5rem', width: '300px', fontSize: '0.85rem' }} />
                        </div>
                        <button className="btn btn-ghost" style={{ background: 'white' }}><Filter size={16} /> Filters</button>
                    </div>
                </div>

                <div style={{ overflowX: 'auto' }}>
                    <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                        <thead>
                            <tr style={{ textAlign: 'left', background: '#f8fafc', color: 'var(--text-muted)', fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                                <th style={{ padding: '1.2rem' }}>Product Node ID</th>
                                <th>Source Marketplace</th>
                                <th>Global Category</th>
                                <th>Index Status</th>
                                <th>Load Speed</th>
                                <th>Latency</th>
                                <th>Action</th>
                            </tr>
                        </thead>
                        <tbody>
                            {[1, 2, 3, 4, 5].map((_, i) => (
                                <tr key={i} style={{ borderBottom: '1px solid #f1f5f9', fontSize: '0.9rem' }}>
                                    <td style={{ padding: '1.2rem', fontWeight: 700, color: 'var(--primary)' }}>#ENT-902-X{8421 + i}</td>
                                    <td>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                            <div style={{ width: '24px', height: '24px', borderRadius: '4px', background: '#f1f5f9' }} />
                                            1688 / AliExpress
                                        </div>
                                    </td>
                                    <td>Electronics {'>'} Components</td>
                                    <td>
                                        <span style={{ padding: '4px 10px', borderRadius: '6px', fontSize: '0.75rem', background: '#ecfdf5', color: 'var(--success)', fontWeight: 600 }}>
                                            Indexed
                                        </span>
                                    </td>
                                    <td>0.24s</td>
                                    <td style={{ fontWeight: 600 }}>12ms</td>
                                    <td>
                                        <button className="btn-ghost" style={{ padding: '6px 12px', fontSize: '0.8rem', borderRadius: '8px' }}>Deep Audit</button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            <style>{`
                .grid-responsive-kpi {
                    grid-template-columns: repeat(4, 1fr);
                }
                .grid-responsive-charts {
                    grid-template-columns: 1.8fr 1.2fr;
                }
                @media (max-width: 1280px) {
                    .grid-responsive-kpi {
                        grid-template-columns: repeat(2, 1fr);
                    }
                    .grid-responsive-charts {
                        grid-template-columns: 1fr;
                    }
                }
                @media (max-width: 640px) {
                    .grid-responsive-kpi {
                        grid-template-columns: 1fr;
                    }
                }
            `}</style>
        </div >
    );
};
