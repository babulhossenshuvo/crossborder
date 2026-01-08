import type { Warehouse, Manifest } from '../types/warehouse.types';

// Real-world scenario would have API calls here
export const WarehouseService = {
    fetchWarehouses: async (): Promise<Warehouse[]> => {
        return [
            { id: 'china-gz', name: 'Guangzhou Main', location: 'China', type: 'CHINA', status: 'ACTIVE', loadStatus: 'HEAVY' },
            { id: 'china-sz', name: 'Shenzhen Gateway', location: 'China', type: 'CHINA', status: 'ACTIVE', loadStatus: 'MEDIUM' },
            { id: 'bd-dhaka', name: 'Dhaka Fulfilment', location: 'Bangladesh', type: 'BD', status: 'ACTIVE', loadStatus: 'HIGH' },
        ];
    },

    getInventoryStats: async (_warehouseId: string) => {
        // Mocking stock count based on warehouse
        return {
            totalSkus: 1402,
            occupancy: 84,
            bins: '3,400 / 4,000'
        };
    },

    getRecentManifests: async (): Promise<Manifest[]> => {
        return [
            { id: 'CB-901', warehouseId: 'china-gz', itemCount: 42, status: 'CONSOLIDATED', timestamp: '3:45 PM Today' },
            { id: 'CB-902', warehouseId: 'china-gz', itemCount: 12, status: 'PREPARING', timestamp: '5:12 PM Today' },
        ];
    }
};
