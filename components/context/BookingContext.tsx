'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';

export type IATAStatus = 'DRAFT' | 'NN' | 'FMA' | 'FNA' | 'FOH' | 'RCS' | 'KK' | 'XX' | 'UU' | 'PENDING_USER';

export interface TrackingEvent {
  id: string;
  timestamp: string;
  action: string;
  actor: 'System' | 'Forwarder' | 'Airline Agent';
  details: string;
}

export interface BookingData {
  origin: string;
  dest: string;
  date: string;
  flight: string;
  firstCarrier: string;
  shipperName: string;
  shipperAddress?: string;
  shipperAccount?: string;
  consigneeName: string;
  consigneeAddress?: string;
  consigneeAccount?: string;
  agentName: string;
  agentIataCode: string;
  accountingInfo: string;
  pieces: number;
  weight: number;
  volume?: number;
  natureOfGoods: string;
  currency: string;
  declaredValueCarriage: string;
  declaredValueCustoms: string;
  rateClass: string;
  rateCharge: number;
  cargoType: 'GENERAL' | 'DGR' | 'SPECIAL' | 'AVI';
  specialCargoCode?: string;
  isDGR: boolean;
  paperDocument: boolean;
  secureCargo: boolean;
  consolidation: boolean;
  specialCargo?: boolean;
  liveAnimals?: boolean;
  unNumber?: string;
  properShippingName?: string;
  dgrClass?: string;
  packingGroup?: string;
  packingInst?: string;
  handlingInfo?: string;
  shc?: string;
  commodityItemNo?: string;
  // Accounting & Tariffs
  chargeableWeight?: number;
  totalAmount?: number;
  accountingStatus?: 'Pending' | 'Invoiced' | 'Paid' | 'Overdue';
  eAwbType?: 'EAW' | 'EAP' | 'ECC' | 'ECP' | 'ECX' | 'NONE';
  fuelSurcharge?: number;
  securitySurcharge?: number;
  otherCharges?: string;
}

export interface HAWB {
  id: string;
  hawbNumber: string;
  shipperName: string;
  consigneeName: string;
  pieces: number;
  weight: number;
  natureOfGoods: string;
}

export interface Booking {
  id: string;
  awb: string;
  status: IATAStatus;
  data: BookingData;
  events: TrackingEvent[];
  originalData?: BookingData; // Used to store original data when agent proposes changes
  createdAt: string;
  hawbs?: HAWB[];
}

interface BookingContextType {
  role: 'Forwarder' | 'Airline Agent';
  setRole: (role: 'Forwarder' | 'Airline Agent') => void;
  bookings: Booking[];
  createBooking: (awb: string, data: BookingData, isDraft: boolean) => string;
  updateBooking: (id: string, data: BookingData) => void;
  agentProposeChanges: (id: string, newData: BookingData) => void;
  userAcceptChanges: (id: string) => void;
  agentConfirmBooking: (id: string) => void;
  cancelBooking: (id: string) => void;
  addTrackingEvent: (id: string, action: string, details: string) => void;
  getBookingByAwb: (awb: string) => Booking | undefined;
  updateStatus: (id: string, status: IATAStatus, action: string, details: string) => void;
  addHawb: (bookingId: string, hawb: Omit<HAWB, 'id'>) => void;
  removeHawb: (bookingId: string, hawbId: string) => void;
}

const BookingContext = createContext<BookingContextType | undefined>(undefined);

const MOCK_INITIAL_BOOKINGS: Booking[] = [
  {
    id: 'b1',
    awb: '125-10000001',
    status: 'DRAFT',
    data: {
      origin: 'LHR', dest: 'JFK', date: '2026-03-20', flight: 'AC-101', firstCarrier: 'AC',
      shipperName: 'Global Logistics Ltd', consigneeName: 'Tech Imports Inc', agentName: 'Fast Freight',
      agentIataCode: '98-7 6543 21', accountingInfo: 'FREIGHT PREPAID', pieces: 5, weight: 120, volume: 0.8,
      natureOfGoods: 'Electronics', currency: 'USD', declaredValueCarriage: 'NVD', declaredValueCustoms: 'NCV',
      rateClass: 'Q', rateCharge: 4.50, cargoType: 'GENERAL', isDGR: false,
      paperDocument: false, secureCargo: true, consolidation: false,
      chargeableWeight: 133.6, totalAmount: 601.20, accountingStatus: 'Pending'
    },
    events: [
      { id: 'e1', timestamp: new Date(Date.now() - 86400000).toISOString(), action: 'Draft Created', actor: 'Forwarder', details: 'Initial draft saved.' }
    ],
    createdAt: new Date(Date.now() - 86400000).toISOString()
  },
  {
    id: 'b2',
    awb: '125-33334444',
    status: 'NN',
    data: {
      origin: 'FRA', dest: 'DXB', date: '2026-03-21', flight: 'EK-046', firstCarrier: 'EK',
      shipperName: 'AutoParts GmbH', consigneeName: 'Desert Motors', agentName: 'Speedy Cargo',
      agentIataCode: '12-3 4567 89', accountingInfo: 'CASH', pieces: 10, weight: 500, volume: 2.5,
      natureOfGoods: 'Auto Parts', currency: 'EUR', declaredValueCarriage: 'NVD', declaredValueCustoms: 'NCV',
      rateClass: 'Q', rateCharge: 2.10, cargoType: 'GENERAL', isDGR: false,
      paperDocument: true, secureCargo: false, consolidation: true,
      chargeableWeight: 500, totalAmount: 1050.00, accountingStatus: 'Invoiced'
    },
    events: [
      { id: 'e2', timestamp: new Date(Date.now() - 3600000).toISOString(), action: 'Booking Requested (NN)', actor: 'Forwarder', details: 'Booking submitted to airline.' }
    ],
    createdAt: new Date(Date.now() - 3600000).toISOString()
  }
];

export function BookingProvider({ children }: { children: React.ReactNode }) {
  const [role, setRole] = useState<'Forwarder' | 'Airline Agent'>('Forwarder');
  const [bookings, setBookings] = useState<Booking[]>(MOCK_INITIAL_BOOKINGS);

  const addTrackingEvent = (id: string, action: string, details: string) => {
    setBookings(prev => prev.map(b => {
      if (b.id === id) {
        return {
          ...b,
          events: [...b.events, {
            id: Math.random().toString(36).substr(2, 9),
            timestamp: new Date().toISOString(),
            action,
            actor: role,
            details
          }]
        };
      }
      return b;
    }));
  };

  const createBooking = (awb: string, data: BookingData, isDraft: boolean) => {
    const newId = Math.random().toString(36).substr(2, 9);
    const status = isDraft ? 'DRAFT' : 'NN';
    const newBooking: Booking = {
      id: newId,
      awb,
      status,
      data,
      events: [{
        id: Math.random().toString(36).substr(2, 9),
        timestamp: new Date().toISOString(),
        action: isDraft ? 'Draft Created' : 'Booking Requested (NN)',
        actor: role,
        details: isDraft ? 'Draft saved locally.' : 'Booking request submitted to airline.'
      }],
      createdAt: new Date().toISOString()
    };
    setBookings(prev => [newBooking, ...prev]);
    return newId;
  };

  const updateBooking = (id: string, data: BookingData) => {
    setBookings(prev => prev.map(b => b.id === id ? { ...b, data } : b));
    addTrackingEvent(id, 'Booking Updated', 'Forwarder updated booking details.');
  };

  const agentProposeChanges = (id: string, newData: BookingData) => {
    setBookings(prev => prev.map(b => {
      if (b.id === id) {
        return { ...b, status: 'PENDING_USER', originalData: b.data, data: newData };
      }
      return b;
    }));
    addTrackingEvent(id, 'Agent Proposed Changes', 'Airline Agent modified booking data. Awaiting Forwarder confirmation.');
  };

  const userAcceptChanges = (id: string) => {
    setBookings(prev => prev.map(b => {
      if (b.id === id) {
        return { ...b, status: 'KK', originalData: undefined }; // Automatically confirm if user accepts agent's terms
      }
      return b;
    }));
    addTrackingEvent(id, 'Changes Accepted', 'Forwarder accepted agent modifications.');
    addTrackingEvent(id, 'Booking Confirmed (KK)', 'System automatically confirmed booking after user acceptance.');
  };

  const agentConfirmBooking = (id: string) => {
    setBookings(prev => prev.map(b => b.id === id ? { ...b, status: 'KK' } : b));
    addTrackingEvent(id, 'Booking Confirmed (KK)', 'Airline Agent confirmed the booking.');
  };

  const cancelBooking = (id: string) => {
    setBookings(prev => prev.map(b => b.id === id ? { ...b, status: 'XX' } : b));
    addTrackingEvent(id, 'Booking Cancelled (XX)', `${role} cancelled the booking.`);
  };

  const updateStatus = (id: string, status: IATAStatus, action: string, details: string) => {
    setBookings(prev => prev.map(b => b.id === id ? { ...b, status } : b));
    addTrackingEvent(id, action, details);
  };

  const addHawb = (bookingId: string, hawb: Omit<HAWB, 'id'>) => {
    const newHawb = { ...hawb, id: Math.random().toString(36).substr(2, 9) };
    setBookings(prev => prev.map(b => {
      if (b.id === bookingId) {
        return { ...b, hawbs: [...(b.hawbs || []), newHawb] };
      }
      return b;
    }));
    addTrackingEvent(bookingId, 'HAWB Added', `House Waybill ${hawb.hawbNumber} added to consolidation.`);
  };

  const removeHawb = (bookingId: string, hawbId: string) => {
    setBookings(prev => prev.map(b => {
      if (b.id === bookingId) {
        return { ...b, hawbs: (b.hawbs || []).filter(h => h.id !== hawbId) };
      }
      return b;
    }));
    addTrackingEvent(bookingId, 'HAWB Removed', `House Waybill removed from consolidation.`);
  };

  const getBookingByAwb = (awb: string) => bookings.find(b => b.awb === awb);

  return (
    <BookingContext.Provider value={{
      role, setRole, bookings, createBooking, updateBooking, agentProposeChanges,
      userAcceptChanges, agentConfirmBooking, cancelBooking, addTrackingEvent, getBookingByAwb, updateStatus,
      addHawb, removeHawb
    }}>
      {children}
    </BookingContext.Provider>
  );
}

export const useBooking = () => {
  const context = useContext(BookingContext);
  if (!context) throw new Error('useBooking must be used within a BookingProvider');
  return context;
};
