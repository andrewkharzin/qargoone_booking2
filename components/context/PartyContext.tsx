'use client';

import React, { createContext, useContext, useState } from 'react';

export type PartyType = 'SHIPPER' | 'CONSIGNEE' | 'AGENT';

export interface Party {
  id: string;
  type: PartyType;
  name: string;
  address: string;
  accountNumber?: string;
  iataCode?: string; // For agents
  contactEmail?: string;
  contactPhone?: string;
}

interface PartyContextType {
  parties: Party[];
  addParty: (party: Omit<Party, 'id'>) => void;
  updateParty: (id: string, party: Partial<Party>) => void;
  deleteParty: (id: string) => void;
}

const PartyContext = createContext<PartyContextType | undefined>(undefined);

export function PartyProvider({ children }: { children: React.ReactNode }) {
  const [parties, setParties] = useState<Party[]>([
    {
      id: 'p1',
      type: 'SHIPPER',
      name: 'Global Logistics Ltd',
      address: '123 Cargo Way\nLondon, UK',
      accountNumber: 'SHP-1001',
    },
    {
      id: 'p2',
      type: 'CONSIGNEE',
      name: 'Tech Imports Inc',
      address: '456 Receiver Blvd\nNew York, NY, USA',
      accountNumber: 'CON-2002',
    },
    {
      id: 'p3',
      type: 'AGENT',
      name: 'Fast Freight Forwarders',
      address: '789 Agent St\nLondon, UK',
      iataCode: '98-7 6543 21',
    },
    {
      id: 'p4',
      type: 'SHIPPER',
      name: 'AutoParts GmbH',
      address: 'Industriestrasse 1\nMunich, Germany',
      accountNumber: 'SHP-1002',
    },
    {
      id: 'p5',
      type: 'CONSIGNEE',
      name: 'Desert Motors',
      address: 'Sheikh Zayed Rd\nDubai, UAE',
      accountNumber: 'CON-2003',
    },
    {
      id: 'p6',
      type: 'AGENT',
      name: 'Speedy Cargo',
      address: 'Airport Rd\nFrankfurt, Germany',
      iataCode: '12-3 4567 89',
    }
  ]);

  const addParty = (party: Omit<Party, 'id'>) => {
    setParties(prev => [...prev, { ...party, id: Math.random().toString(36).substr(2, 9) }]);
  };

  const updateParty = (id: string, party: Partial<Party>) => {
    setParties(prev => prev.map(p => p.id === id ? { ...p, ...party } : p));
  };

  const deleteParty = (id: string) => {
    setParties(prev => prev.filter(p => p.id !== id));
  };

  return (
    <PartyContext.Provider value={{ parties, addParty, updateParty, deleteParty }}>
      {children}
    </PartyContext.Provider>
  );
}

export function useParties() {
  const context = useContext(PartyContext);
  if (context === undefined) {
    throw new Error('useParties must be used within a PartyProvider');
  }
  return context;
}
