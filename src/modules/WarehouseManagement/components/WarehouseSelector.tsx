import React from 'react';
import type { Warehouse } from '../types/warehouse.types';

interface WarehouseSelectorProps {
    selectedId: string;
    warehouses: Warehouse[];
    onSelect: (id: string) => void;
}

export const WarehouseSelector: React.FC<WarehouseSelectorProps> = ({ selectedId, warehouses, onSelect }) => {
    return (
        <div className="glass" style={{ padding: '0.4rem', borderRadius: '10px', display: 'flex', gap: '0.4rem' }}>
            {warehouses.map(wh => (
                <button
                    key={wh.id}
                    onClick={() => onSelect(wh.id)}
                    className={`btn ${selectedId === wh.id ? 'btn-primary' : 'btn-ghost'}`}
                    style={{ border: 'none', padding: '0.5rem 1rem' }}
                >
                    {wh.name}
                </button>
            ))}
        </div>
    );
};
