import { create } from 'zustand';

interface PlatformState {
    exchangeRate: number;
    setExchangeRate: (rate: number) => void;
    isOverrideActive: boolean;
    toggleOverride: () => void;
    activeWarehouse: string;
    setActiveWarehouse: (id: string) => void;
}

export const useStore = create<PlatformState>((set) => ({
    exchangeRate: 121.50,
    isOverrideActive: false,
    activeWarehouse: 'china-gz',
    setExchangeRate: (rate) => set({ exchangeRate: rate }),
    toggleOverride: () => set((state) => ({ isOverrideActive: !state.isOverrideActive })),
    setActiveWarehouse: (id) => set({ activeWarehouse: id }),
}));
