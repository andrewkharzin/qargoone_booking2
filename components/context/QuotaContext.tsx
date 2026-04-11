'use client';

import React, { createContext, useContext, useState, ReactNode } from 'react';

export type AgreementType = 'BLOCK_SPACE' | 'PIVOT_WEIGHT' | 'EQUALIZATION' | 'CHARTER' | 'SPOT';
export type PeriodType = 'DAY' | 'WEEK' | 'MONTH' | 'FORTNIGHT' | 'FLIGHT';
export type AgreementStatus = 'DRAFT' | 'ACTIVE' | 'SUSPENDED' | 'TERMINATED' | 'EXPIRED';

export interface Agreement {
  id: string;
  agreementNumber: string;
  agreementType: AgreementType;
  carrierId: string;
  agentId: string;
  originStation: string;
  destinationStation: string;
  flightNumber?: string;
  effectiveDate: string;
  terminationDate: string;
  periodType: PeriodType;
  allocatedWeightKg: number;
  allocatedVolumeM3?: number;
  pivotWeightPerUldKg?: number;
  ratePerKg?: number;
  ratePerUld?: number;
  currency: string;
  minWeightCommitment?: number;
  noShowPenaltyRate?: number;
  softBlockAllowed: boolean;
  status: AgreementStatus;
  createdAt: string;
}

export interface QuotaUtilization {
  id: string;
  agreementId: string;
  periodStart: string;
  periodEnd: string;
  periodType: PeriodType;
  totalPivotWeightKg: number;
  totalGrossWeightKg: number;
  totalVolumetricWeightKg: number;
  chargeableWeightKg: number;
  sellWeightKg: number;
  deadfreightWeightKg: number;
  deadfreightAmount: number;
  awbCount: number;
  uldCount: number;
  isInvoiced: boolean;
  calculatedAt: string;
}

interface QuotaContextType {
  agreements: Agreement[];
  utilizations: QuotaUtilization[];
  addAgreement: (agreement: Omit<Agreement, 'id' | 'createdAt' | 'status'>) => void;
  updateAgreementStatus: (id: string, status: AgreementStatus) => void;
  getAgreementById: (id: string) => Agreement | undefined;
  getUtilizationsByAgreement: (agreementId: string) => QuotaUtilization[];
}

const mockAgreements: Agreement[] = [
  {
    id: '1',
    agreementNumber: 'BSA-2024-001',
    agreementType: 'BLOCK_SPACE',
    carrierId: 'QR',
    agentId: 'KUEHNE',
    originStation: 'SVO',
    destinationStation: 'FRA',
    flightNumber: 'QR1234',
    effectiveDate: '2024-01-01',
    terminationDate: '2024-12-31',
    periodType: 'WEEK',
    allocatedWeightKg: 50000,
    pivotWeightPerUldKg: 700,
    ratePerKg: 2.50,
    currency: 'USD',
    minWeightCommitment: 45000,
    softBlockAllowed: true,
    status: 'ACTIVE',
    createdAt: '2024-01-01T00:00:00Z',
  },
  {
    id: '2',
    agreementNumber: 'PIVOT-2024-002',
    agreementType: 'PIVOT_WEIGHT',
    carrierId: 'EK',
    agentId: 'DHL',
    originStation: 'DXB',
    destinationStation: 'LHR',
    effectiveDate: '2024-02-01',
    terminationDate: '2024-08-31',
    periodType: 'MONTH',
    allocatedWeightKg: 120000,
    pivotWeightPerUldKg: 1500,
    ratePerKg: 1.80,
    currency: 'USD',
    softBlockAllowed: false,
    status: 'ACTIVE',
    createdAt: '2024-01-15T00:00:00Z',
  },
  {
    id: '3',
    agreementNumber: 'SPOT-2024-003',
    agreementType: 'SPOT',
    carrierId: 'LH',
    agentId: 'DSV',
    originStation: 'FRA',
    destinationStation: 'JFK',
    effectiveDate: '2024-03-01',
    terminationDate: '2024-03-31',
    periodType: 'FLIGHT',
    allocatedWeightKg: 5000,
    ratePerKg: 4.50,
    currency: 'EUR',
    softBlockAllowed: true,
    status: 'DRAFT',
    createdAt: '2024-02-20T00:00:00Z',
  }
];

const mockUtilizations: QuotaUtilization[] = [
  {
    id: 'u1',
    agreementId: '1',
    periodStart: '2024-03-11',
    periodEnd: '2024-03-17',
    periodType: 'WEEK',
    totalPivotWeightKg: 14000,
    totalGrossWeightKg: 12500,
    totalVolumetricWeightKg: 13000,
    chargeableWeightKg: 13000,
    sellWeightKg: 14000,
    deadfreightWeightKg: 1000,
    deadfreightAmount: 2500,
    awbCount: 15,
    uldCount: 20,
    isInvoiced: true,
    calculatedAt: '2024-03-18T02:00:00Z',
  },
  {
    id: 'u2',
    agreementId: '1',
    periodStart: '2024-03-18',
    periodEnd: '2024-03-24',
    periodType: 'WEEK',
    totalPivotWeightKg: 14000,
    totalGrossWeightKg: 15500,
    totalVolumetricWeightKg: 16000,
    chargeableWeightKg: 16000,
    sellWeightKg: 16000,
    deadfreightWeightKg: 0,
    deadfreightAmount: 0,
    awbCount: 18,
    uldCount: 20,
    isInvoiced: false,
    calculatedAt: '2024-03-25T02:00:00Z',
  }
];

const QuotaContext = createContext<QuotaContextType | undefined>(undefined);

export function QuotaProvider({ children }: { children: ReactNode }) {
  const [agreements, setAgreements] = useState<Agreement[]>(mockAgreements);
  const [utilizations, setUtilizations] = useState<QuotaUtilization[]>(mockUtilizations);

  const addAgreement = (agreementData: Omit<Agreement, 'id' | 'createdAt' | 'status'>) => {
    const newAgreement: Agreement = {
      ...agreementData,
      id: Math.random().toString(36).substr(2, 9),
      status: 'DRAFT',
      createdAt: new Date().toISOString(),
    };
    setAgreements(prev => [...prev, newAgreement]);
  };

  const updateAgreementStatus = (id: string, status: AgreementStatus) => {
    setAgreements(prev => prev.map(a => a.id === id ? { ...a, status } : a));
  };

  const getAgreementById = (id: string) => {
    return agreements.find(a => a.id === id);
  };

  const getUtilizationsByAgreement = (agreementId: string) => {
    return utilizations.filter(u => u.agreementId === agreementId);
  };

  return (
    <QuotaContext.Provider value={{
      agreements,
      utilizations,
      addAgreement,
      updateAgreementStatus,
      getAgreementById,
      getUtilizationsByAgreement
    }}>
      {children}
    </QuotaContext.Provider>
  );
}

export function useQuota() {
  const context = useContext(QuotaContext);
  if (context === undefined) {
    throw new Error('useQuota must be used within a QuotaProvider');
  }
  return context;
}
