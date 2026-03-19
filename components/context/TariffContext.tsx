'use client';

import React, { createContext, useContext, useState } from 'react';

export interface ProductType {
  id: number;
  airlineId: number;
  cargoTypeCode: string;
  code: string;
  name: string;
  description: string;
  isDangerousGoods: boolean;
  isSpecialCargo: boolean;
  requiresRampAttention: boolean;
  productAttributes: {
    defaultStorageDays: number | null;
    handlingRequirements: string[];
    overrideCargoTypeSettings: boolean;
  };
}

export interface Tariff {
  id: number;
  productCode: string;
  origin: string;
  destination: string;
  tariffType: 'WEIGHT_BASED' | 'FLAT_RATE';
  minRate: number;
  weightRates: Record<string, number> | null;
  validFrom: string;
  validTo: string;
  currency: string;
  includesVat: boolean;
  airlineId: number;
}

interface TariffContextType {
  products: ProductType[];
  tariffs: Tariff[];
  addProduct: (product: Omit<ProductType, 'id'>) => void;
  updateProduct: (id: number, product: Partial<ProductType>) => void;
  deleteProduct: (id: number) => void;
  addTariff: (tariff: Omit<Tariff, 'id'>) => void;
  updateTariff: (id: number, tariff: Partial<Tariff>) => void;
  deleteTariff: (id: number) => void;
}

const TariffContext = createContext<TariffContextType | undefined>(undefined);

const INITIAL_PRODUCTS: ProductType[] = [
  {
    id: 1,
    airlineId: 1,
    cargoTypeCode: 'GEN',
    code: 'STD',
    name: 'Standard Cargo',
    description: 'General cargo with no special requirements',
    isDangerousGoods: false,
    isSpecialCargo: false,
    requiresRampAttention: false,
    productAttributes: {
      defaultStorageDays: 3,
      handlingRequirements: [],
      overrideCargoTypeSettings: false
    }
  },
  {
    id: 2,
    airlineId: 1,
    cargoTypeCode: 'DGR',
    code: 'DGR-1',
    name: 'Dangerous Goods Class 1',
    description: 'Explosives handling',
    isDangerousGoods: true,
    isSpecialCargo: true,
    requiresRampAttention: true,
    productAttributes: {
      defaultStorageDays: 1,
      handlingRequirements: ['Special Storage', 'Security Escort'],
      overrideCargoTypeSettings: true
    }
  }
];

const INITIAL_TARIFFS: Tariff[] = [
  {
    id: 1,
    productCode: 'STD',
    origin: 'LHR',
    destination: 'JFK',
    tariffType: 'WEIGHT_BASED',
    minRate: 50.00,
    weightRates: { '-45': 5.50, '+45': 4.20, '+100': 3.80, '+300': 3.50 },
    validFrom: '2026-01-01',
    validTo: '2026-12-31',
    currency: 'USD',
    includesVat: true,
    airlineId: 1
  },
  {
    id: 2,
    productCode: 'DGR-1',
    origin: 'LHR',
    destination: 'JFK',
    tariffType: 'WEIGHT_BASED',
    minRate: 150.00,
    weightRates: { '-45': 12.50, '+45': 10.20, '+100': 9.80 },
    validFrom: '2026-01-01',
    validTo: '2026-12-31',
    currency: 'USD',
    includesVat: true,
    airlineId: 1
  }
];

export function TariffProvider({ children }: { children: React.ReactNode }) {
  const [products, setProducts] = useState<ProductType[]>(INITIAL_PRODUCTS);
  const [tariffs, setTariffs] = useState<Tariff[]>(INITIAL_TARIFFS);

  const addProduct = (product: Omit<ProductType, 'id'>) => {
    setProducts(prev => [...prev, { ...product, id: Math.max(0, ...prev.map(p => p.id)) + 1 }]);
  };

  const updateProduct = (id: number, product: Partial<ProductType>) => {
    setProducts(prev => prev.map(p => p.id === id ? { ...p, ...product } : p));
  };

  const deleteProduct = (id: number) => {
    setProducts(prev => prev.filter(p => p.id !== id));
  };

  const addTariff = (tariff: Omit<Tariff, 'id'>) => {
    setTariffs(prev => [...prev, { ...tariff, id: Math.max(0, ...prev.map(t => t.id)) + 1 }]);
  };

  const updateTariff = (id: number, tariff: Partial<Tariff>) => {
    setTariffs(prev => prev.map(t => t.id === id ? { ...t, ...tariff } : t));
  };

  const deleteTariff = (id: number) => {
    setTariffs(prev => prev.filter(t => t.id !== id));
  };

  return (
    <TariffContext.Provider value={{
      products, tariffs, addProduct, updateProduct, deleteProduct, addTariff, updateTariff, deleteTariff
    }}>
      {children}
    </TariffContext.Provider>
  );
}

export const useTariffs = () => {
  const context = useContext(TariffContext);
  if (!context) throw new Error('useTariffs must be used within a TariffProvider');
  return context;
};
