import { Cpu, Network, ShieldCheck, Database, Layers } from 'lucide-react';

export const SystemDocs: React.FC = () => {
    return (
        <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '2rem', maxWidth: '1000px' }}>
            <div>
                <h1 style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>System Architecture & Documentation</h1>
                <p style={{ color: 'var(--text-secondary)' }}>Micro-module design for high-scalable cross-border ERP</p>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1.5rem' }}>
                {[
                    { icon: Cpu, label: 'Modular Core', desc: 'Independent domain units with zero cross-imports.' },
                    { icon: Network, label: 'B2B Scalability', desc: 'Sync engine optimized for 100k+ concurrent requests.' },
                    { icon: ShieldCheck, label: 'Unified Auth', desc: 'Role-based access control with internal security logging.' },
                ].map((item, i) => (
                    <div key={i} className="card">
                        <item.icon size={24} color="var(--primary)" style={{ marginBottom: '1rem' }} />
                        <h4 style={{ marginBottom: '0.5rem' }}>{item.label}</h4>
                        <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', lineHeight: '1.4' }}>{item.desc}</p>
                    </div>
                ))}
            </div>

            <div className="card">
                <h3 style={{ marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <Layers size={18} color="var(--primary)" />
                    Frontend Micro-Module Directory
                </h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    {[
                        { mod: 'AuthManagement', task: 'Identity verification, RBAC, and session security.' },
                        { mod: 'Dashboard', task: 'Global aggregate metrics (Revenue, Order volume, System health).' },
                        { mod: 'ProductSourcing', task: 'Marketplace sync (1688/AliExpress) and auto-pricing.' },
                        { mod: 'WarehouseManagement', task: 'Inventory nodes, QR scanning, and consolidation.' },
                        { mod: 'LogisticsManagement', task: 'Cross-border manifests and CBM optimization.' },
                        { mod: 'MerchantManagement', task: 'Partner CRM, Wallet credit system, and API rotation.' },
                        { mod: 'OrderFulfillment', task: 'Courier loop, dispatch automation, and RTO tracking.' },
                    ].map((item, i) => (
                        <div key={i} className="glass" style={{ padding: '1rem', borderRadius: '8px', borderLeft: '3px solid var(--primary)' }}>
                            <h4 style={{ fontSize: '1rem', marginBottom: '0.2rem' }}>src/modules/{item.mod}</h4>
                            <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>{item.task}</p>
                        </div>
                    ))}
                </div>
            </div>

            <div className="card" style={{ background: 'var(--primary)08' }}>
                <h3 style={{ marginBottom: '1.2rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <Database size={18} color="var(--accent)" />
                    Technical Standards
                </h3>
                <ul style={{ paddingLeft: '1.5rem', color: 'var(--text-muted)', fontSize: '0.9rem', display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
                    <li><strong>State Persistence</strong>: Uses Zustand with selective local storage hydration.</li>
                    <li><strong>Data Fetching</strong>: Abstracted service layer within each module to handle API retries.</li>
                    <li><strong>Type Safety</strong>: Shared Zod schemas for all cross-border logistics calculations.</li>
                    <li><strong>Design Primitives</strong>: CSS variable-based theme for instant white-labeling capabilities.</li>
                </ul>
            </div>
        </div>
    );
};
