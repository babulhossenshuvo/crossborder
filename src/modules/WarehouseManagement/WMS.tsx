import React, { useState } from 'react';
import {
    Scan, MapPin,
    Package,
    ArrowUpRight,
    ArrowDownLeft,
    Truck,
    AlertTriangle,
    Search,
    Filter,
    RefreshCw,
    Activity,
    Box,
    Layers,
    Clock,
    Printer,
    Edit
} from 'lucide-react';
import { useWarehouseManager } from './hooks/useWarehouse';
import { WarehouseSelector } from './components/WarehouseSelector';

export const WMS: React.FC = () => {
    const { activeWarehouse, setActiveWarehouse, warehouses, loading } = useWarehouseManager('china-gz');
    const [activeTab, setActiveTab] = useState<'overview' | 'inventory' | 'shipments'>('overview');

    if (loading) return <div style={{ color: 'var(--text-secondary)', padding: '2rem' }}>Optimizing Nodes...</div>;

    return (
        <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                    <h1 style={{ fontSize: '2rem', marginBottom: '0.5rem', fontWeight: 800 }}>Warehouse Management System</h1>
                    <p style={{ color: 'var(--text-secondary)' }}>Advanced Inventory, Flow Tracking & Shipment Control</p>
                </div>
                <div style={{ display: 'flex', gap: '1rem' }}>
                    <WarehouseSelector
                        selectedId={activeWarehouse}
                        warehouses={warehouses}
                        onSelect={setActiveWarehouse}
                    />
                    <button className="btn btn-primary" style={{ gap: '0.5rem' }}>
                        <Scan size={18} /> Quick Scan
                    </button>
                </div>
            </div>

            {/* Navigation Tabs */}
            <div style={{ borderBottom: '1px solid var(--glass-border)', display: 'flex', gap: '2rem' }}>
                {['overview', 'inventory', 'shipments'].map((tab) => (
                    <button
                        key={tab}
                        onClick={() => setActiveTab(tab as any)}
                        style={{
                            padding: '1rem 0',
                            background: 'none',
                            border: 'none',
                            borderBottom: activeTab === tab ? '2px solid var(--primary)' : '2px solid transparent',
                            color: activeTab === tab ? 'var(--primary)' : 'var(--text-muted)',
                            fontWeight: 700,
                            cursor: 'pointer',
                            fontSize: '1rem',
                            textTransform: 'capitalize'
                        }}
                    >
                        {tab}
                    </button>
                ))}
            </div>

            {activeTab === 'overview' && (
                <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
                    {/* Key Metrics */}
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '1.5rem' }}>
                        {/* Total Products */}
                        <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                                <div style={{ padding: '0.8rem', background: 'var(--primary)15', borderRadius: '12px', color: 'var(--primary)' }}>
                                    <Package size={24} />
                                </div>
                                <span style={{ fontSize: '0.8rem', color: 'var(--success)', background: 'var(--success)15', padding: '2px 8px', borderRadius: '50px', fontWeight: 600 }}>+12%</span>
                            </div>
                            <h3 style={{ fontSize: '1.8rem', fontWeight: 800, marginTop: '0.5rem' }}>24,592</h3>
                            <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Total Products In Stock</p>
                        </div>

                        {/* Inbound Today */}
                        <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                                <div style={{ padding: '0.8rem', background: 'var(--success)15', borderRadius: '12px', color: 'var(--success)' }}>
                                    <ArrowDownLeft size={24} />
                                </div>
                                <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Today</span>
                            </div>
                            <h3 style={{ fontSize: '1.8rem', fontWeight: 800, marginTop: '0.5rem' }}>1,240</h3>
                            <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Products Received (In)</p>
                        </div>

                        {/* Outbound Today */}
                        <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                                <div style={{ padding: '0.8rem', background: 'var(--warning)15', borderRadius: '12px', color: 'var(--warning)' }}>
                                    <ArrowUpRight size={24} />
                                </div>
                                <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Today</span>
                            </div>
                            <h3 style={{ fontSize: '1.8rem', fontWeight: 800, marginTop: '0.5rem' }}>856</h3>
                            <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Products Shipped (Out)</p>
                        </div>

                        {/* Alerts */}
                        <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                                <div style={{ padding: '0.8rem', background: 'var(--error)15', borderRadius: '12px', color: 'var(--error)' }}>
                                    <AlertTriangle size={24} />
                                </div>
                                <span style={{ fontSize: '0.8rem', color: 'var(--error)', fontWeight: 700 }}>Action Needed</span>
                            </div>
                            <h3 style={{ fontSize: '1.8rem', fontWeight: 800, marginTop: '0.5rem' }}>12</h3>
                            <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Low Stock Alerts</p>
                        </div>
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '2rem' }}>
                        {/* Flow Chart (Mockup) and Categories */}
                        <div className="card">
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                                <h3 style={{ fontSize: '1.2rem', fontWeight: 800, display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                    <Activity size={20} color="var(--primary)" /> Warehouse Flow - In vs Out
                                </h3>
                                <select style={{ padding: '0.4rem', borderRadius: '6px', border: '1px solid var(--glass-border)', background: 'var(--bg-main)', color: 'var(--text-secondary)' }}>
                                    <option>Last 7 Days</option>
                                    <option>This Month</option>
                                </select>
                            </div>
                            {/* Simple Visual Bar Representation */}
                            <div style={{ display: 'flex', alignItems: 'flex-end', height: '200px', gap: '1rem', paddingBottom: '1rem', borderBottom: '1px solid var(--glass-border)' }}>
                                {[60, 45, 80, 50, 90, 70, 85].map((h, i) => (
                                    <div key={i} style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '4px' }}>
                                        <div style={{ height: `${h}%`, background: 'var(--success)', borderRadius: '4px', opacity: 0.7 }} title="In"></div>
                                        <div style={{ height: `${h * 0.7}%`, background: 'var(--warning)', borderRadius: '4px', opacity: 0.7 }} title="Out"></div>
                                        <span style={{ fontSize: '0.7rem', textAlign: 'center', color: 'var(--text-muted)' }}>{['M', 'T', 'W', 'T', 'F', 'S', 'S'][i]}</span>
                                    </div>
                                ))}
                            </div>

                            <div style={{ marginTop: '1.5rem' }}>
                                <h4 style={{ fontSize: '1rem', fontWeight: 700, marginBottom: '1rem' }}>Category Breakdown</h4>
                                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                                    {[
                                        { label: 'Electronics', count: 8430, color: '#3b82f6' },
                                        { label: 'Fashion', count: 5210, color: '#ec4899' },
                                        { label: 'Home & Garden', count: 4100, color: '#10b981' },
                                        { label: 'Automotive', count: 2150, color: '#f59e0b' },
                                    ].map((cat) => (
                                        <div key={cat.label} style={{ display: 'flex', alignItems: 'center', gap: '0.8rem' }}>
                                            <div style={{ width: '10px', height: '10px', borderRadius: '50%', background: cat.color }}></div>
                                            <div style={{ flex: 1 }}>
                                                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', marginBottom: '4px' }}>
                                                    <span>{cat.label}</span>
                                                    <span style={{ fontWeight: 600 }}>{cat.count}</span>
                                                </div>
                                                <div style={{ width: '100%', height: '4px', background: 'var(--bg-secondary)', borderRadius: '10px' }}>
                                                    <div style={{ width: '60%', height: '100%', background: cat.color, borderRadius: '10px' }}></div>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>

                        {/* Recent Activity Log */}
                        <div className="card">
                            <h3 style={{ fontSize: '1.2rem', fontWeight: 800, marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                <Clock size={20} color="var(--text-secondary)" /> Recent Activity
                            </h3>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem' }}>
                                {[
                                    { action: 'Stock In', item: 'Wireless Earbuds', time: '10:42 AM', user: 'Operator A' },
                                    { action: 'Updated', item: 'Nike Sneakers', time: '10:35 AM', user: 'Manager B' },
                                    { action: 'Shipped', item: 'Order #9921', time: '10:15 AM', user: 'System' },
                                    { action: 'Stock In', item: 'USB Cables', time: '09:55 AM', user: 'Operator A' },
                                    { action: 'Alert', item: 'Low Stock: Tablets', time: '09:30 AM', user: 'System' },
                                ].map((act, i) => (
                                    <div key={i} style={{ display: 'flex', gap: '1rem', alignItems: 'start' }}>
                                        <div style={{
                                            padding: '8px',
                                            borderRadius: '50%',
                                            background: 'var(--bg-secondary)',
                                            fontSize: '0.8rem',
                                            fontWeight: 700,
                                            minWidth: '32px',
                                            textAlign: 'center'
                                        }}>
                                            {act.action === 'Stock In' ? 'IN' : act.action === 'Shipped' ? 'OUT' : 'UPD'}
                                        </div>
                                        <div>
                                            <p style={{ fontSize: '0.9rem', fontWeight: 600 }}>{act.item}</p>
                                            <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{act.user} • {act.time}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                            <button className="btn btn-ghost" style={{ marginTop: '1rem', width: '100%' }}>View Full Log</button>
                        </div>
                    </div>
                </div>
            )}

            {activeTab === 'inventory' && (
                <div className="animate-fade-in card" style={{ padding: '0', overflow: 'hidden' }}>
                    <div style={{ padding: '1.5rem', borderBottom: '1px solid var(--glass-border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                            <div style={{ position: 'relative', width: '300px' }}>
                                <Search size={18} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                                <input
                                    placeholder="Search by SKU, Product Name..."
                                    style={{ width: '100%', padding: '0.75rem 0.75rem 0.75rem 2.8rem', borderRadius: '8px', border: '1px solid var(--glass-border)', background: 'var(--bg-main)' }}
                                />
                            </div>
                            <button className="btn btn-ghost"><Filter size={18} /> Filters</button>
                        </div>
                        <div style={{ display: 'flex', gap: '1rem' }}>
                            <button className="btn btn-ghost"><Printer size={18} /> Print Labels</button>
                            <button className="btn btn-primary"><RefreshCw size={18} /> Update Stock</button>
                        </div>
                    </div>

                    <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                        <thead style={{ background: 'var(--bg-secondary)' }}>
                            <tr>
                                <th style={{ padding: '1rem 1.5rem', color: 'var(--text-muted)', fontSize: '0.85rem' }}>Product Info</th>
                                <th style={{ padding: '1rem 1.5rem', color: 'var(--text-muted)', fontSize: '0.85rem' }}>SKU</th>
                                <th style={{ padding: '1rem 1.5rem', color: 'var(--text-muted)', fontSize: '0.85rem' }}>Location (Bin)</th>
                                <th style={{ padding: '1rem 1.5rem', color: 'var(--text-muted)', fontSize: '0.85rem' }}>Stock Level</th>
                                <th style={{ padding: '1rem 1.5rem', color: 'var(--text-muted)', fontSize: '0.85rem' }}>Status</th>
                                <th style={{ padding: '1rem 1.5rem', color: 'var(--text-muted)', fontSize: '0.85rem' }}>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {[
                                { name: 'Premium Leather Bag', sku: 'SKU-8821', bin: 'A-12-04', stock: 145, status: 'In Stock' },
                                { name: 'Wireless Bluetooth Headphones', sku: 'SKU-9920', bin: 'B-05-02', stock: 24, status: 'Low Stock' },
                                { name: 'Smart Watch Series 6', sku: 'SKU-7732', bin: 'A-10-01', stock: 320, status: 'In Stock' },
                                { name: 'Cotton T-Shirt L', sku: 'SKU-5541', bin: 'C-02-11', stock: 0, status: 'Out of Stock' },
                                { name: 'Gaming Mouse', sku: 'SKU-3321', bin: 'B-08-05', stock: 85, status: 'In Stock' },
                            ].map((item, i) => (
                                <tr key={i} style={{ borderBottom: '1px solid var(--glass-border)' }}>
                                    <td style={{ padding: '1rem 1.5rem', fontWeight: 600 }}>{item.name}</td>
                                    <td style={{ padding: '1rem 1.5rem', color: 'var(--text-secondary)', fontFamily: 'monospace' }}>{item.sku}</td>
                                    <td style={{ padding: '1rem 1.5rem' }}>
                                        <span style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.9rem' }}>
                                            <MapPin size={14} color="var(--primary)" /> {item.bin}
                                        </span>
                                    </td>
                                    <td style={{ padding: '1rem 1.5rem', fontWeight: 700 }}>{item.stock}</td>
                                    <td style={{ padding: '1rem 1.5rem' }}>
                                        <span style={{
                                            padding: '4px 10px',
                                            borderRadius: '50px',
                                            fontSize: '0.75rem',
                                            fontWeight: 700,
                                            background: item.status === 'In Stock' ? 'var(--success)11' : item.status === 'Out of Stock' ? 'var(--error)11' : 'var(--warning)11',
                                            color: item.status === 'In Stock' ? 'var(--success)' : item.status === 'Out of Stock' ? 'var(--error)' : 'var(--warning)'
                                        }}>
                                            {item.status}
                                        </span>
                                    </td>
                                    <td style={{ padding: '1rem 1.5rem' }}>
                                        <button className="btn-ghost" title="Edit Item">
                                            <Edit size={16} />
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}

            {activeTab === 'shipments' && (
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>
                    <div className="card">
                        <h3 style={{ fontSize: '1.2rem', fontWeight: 800, marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                            <Truck size={20} color="var(--primary)" /> Active Shipments
                        </h3>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                            {[1, 2, 3].map((s) => (
                                <div key={s} style={{ padding: '1rem', border: '1px solid var(--glass-border)', borderRadius: '12px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                                        <div style={{ padding: '10px', background: 'var(--bg-secondary)', borderRadius: '8px' }}>
                                            <Box size={24} color="var(--text-primary)" />
                                        </div>
                                        <div>
                                            <p style={{ fontWeight: 700, fontSize: '0.95rem' }}>Shipment #SHP-2024-{s}82</p>
                                            <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>To: Dhaka Distribution Hub • 45 Items</p>
                                        </div>
                                    </div>
                                    <div style={{ textAlign: 'right' }}>
                                        <span style={{ fontSize: '0.8rem', color: 'var(--primary)', fontWeight: 700 }}>In Transit</span>
                                        <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>ETA: 2 Days</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="card">
                        <h3 style={{ fontSize: '1.2rem', fontWeight: 800, marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                            <Layers size={20} color="var(--secondary)" /> Consolidation Queue
                        </h3>
                        <div style={{ padding: '2rem', textAlign: 'center', border: '2px dashed var(--glass-border)', borderRadius: '12px', color: 'var(--text-muted)' }}>
                            <Package size={40} style={{ opacity: 0.3, marginBottom: '1rem' }} />
                            <p>Drag products here to create a new shipment batch</p>
                            <button className="btn btn-primary" style={{ marginTop: '1rem' }}>Create Batch</button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};
