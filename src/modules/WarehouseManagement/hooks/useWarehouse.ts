import { useState, useEffect } from 'react';
import type { Warehouse, Manifest } from '../types/warehouse.types';
import { WarehouseService } from '../services/warehouse.service';

export const useWarehouseManager = (initialWarehouseId: string) => {
    const [activeWarehouse, setActiveWarehouse] = useState(initialWarehouseId);
    const [warehouses, setWarehouses] = useState<Warehouse[]>([]);
    const [manifests, setManifests] = useState<Manifest[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const loadData = async () => {
            setLoading(true);
            const [whList, mfList] = await Promise.all([
                WarehouseService.fetchWarehouses(),
                WarehouseService.getRecentManifests()
            ]);
            setWarehouses(whList);
            setManifests(mfList);
            setLoading(false);
        };
        loadData();
    }, [activeWarehouse]);

    return {
        activeWarehouse,
        setActiveWarehouse,
        warehouses,
        manifests,
        loading
    };
};
