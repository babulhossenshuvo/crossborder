export interface Warehouse {
    id: string;
    name: string;
    location: string;
    type: 'CHINA' | 'BD';
    status: 'ACTIVE' | 'INACTIVE';
    loadStatus: 'LOW' | 'MEDIUM' | 'HIGH' | 'HEAVY';
}

export interface InventoryItem {
    sku: string;
    name: string;
    quantity: number;
    warehouseId: string;
    shelfLocation: string;
    lastAuditDate: string;
}

export interface Manifest {
    id: string;
    warehouseId: string;
    itemCount: number;
    status: 'PREPARING' | 'CONSOLIDATED' | 'SHIPPED' | 'RECEIVED';
    timestamp: string;
}
