'use client';

import React, { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { 
  ArrowLeft, Printer, Download, FileText, MapPin, Plane, Package, 
  ShieldCheck, Clock, CheckCircle2, XCircle, AlertTriangle, User, 
  Box, PlaneTakeoff, Link as LinkIcon, Edit, Eye, Calculator, Scale, DollarSign,
  Network, ChevronDown, ChevronUp
} from 'lucide-react';
import { useBooking, Booking } from '@/components/context/BookingContext';
import { AWBForm } from '@/components/awb/AWBForm';
import { DGDForm } from '@/components/documents/DGDForm';
import { CSDForm } from '@/components/documents/CSDForm';
import { TelexGenerator } from '@/components/documents/TelexGenerator';
import TelexMessages from '@/components/awb/TelexMessages';
import { FullAWBEditor } from '@/components/bookings/FullAWBEditor';
import { EAWBFlowchart } from '@/components/cargo/EAWBFlowchart';

export default function BookingDetailsPage() {
  const params = useParams();
  const router = useRouter();
  const { getBookingByAwb, userAcceptChanges, cancelBooking, role } = useBooking();
  
  const [booking, setBooking] = useState<Booking | null>(null);
  const [activeTab, setActiveTab] = useState('details');
  const [activeDoc, setActiveDoc] = useState('awb');
  const [isEditing, setIsEditing] = useState(false);
  const [editData, setEditData] = useState<Booking['data'] | null>(null);
  const [isAddingHawb, setIsAddingHawb] = useState(false);
  const [newHawb, setNewHawb] = useState({ hawbNumber: '', shipperName: '', consigneeName: '', pieces: 0, weight: 0, natureOfGoods: '' });
  const [showDiagram, setShowDiagram] = useState(false);
  const [showPrintModal, setShowPrintModal] = useState(false);
  const [printDocumentType, setPrintDocumentType] = useState<'AWB' | 'CSD' | 'DGD' | null>(null);
  const { addHawb, removeHawb, updateBooking } = useBooking();

  useEffect(() => {
    if (params.awb) {
      const found = getBookingByAwb(params.awb as string);
      if (found) {
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setBooking(found);
        setEditData(found.data);
      }
    }
  }, [params.awb, getBookingByAwb]);

  // Handle native printing
  useEffect(() => {
    if (printDocumentType) {
      // Give React a moment to render the print-specific DOM changes
      const timer = setTimeout(() => {
        window.print();
        // Reset after print dialog closes
        setPrintDocumentType(null);
      }, 150);
      return () => clearTimeout(timer);
    }
  }, [printDocumentType]);

  const handleExportData = () => {
    if (!booking) return;
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(booking, null, 2));
    const downloadAnchorNode = document.createElement('a');
    downloadAnchorNode.setAttribute("href",     dataStr);
    downloadAnchorNode.setAttribute("download", `booking_${booking.awb}.json`);
    document.body.appendChild(downloadAnchorNode); // required for firefox
    downloadAnchorNode.click();
    downloadAnchorNode.remove();
  };

  if (!booking || !editData) {
    return (
      <div className="flex flex-col items-center justify-center h-[60vh]">
        <AlertTriangle className="w-16 h-16 text-amber-500 mb-4" />
        <h1 className="text-2xl font-bold text-slate-900">Booking Not Found</h1>
        <p className="text-slate-500 mt-2">The AWB number {params.awb} could not be found.</p>
        <button 
          onClick={() => router.push('/bookings')}
          className="mt-6 px-4 py-2 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700"
        >
          Return to Bookings
        </button>
      </div>
    );
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setEditData(prev => prev ? { ...prev, [name]: value } : null);
  };

  const handleSave = () => {
    if (editData) {
      updateBooking(booking.id, editData);
      setIsEditing(false);
    }
  };

  const isActionRequired = role === 'Forwarder' && booking.status === 'PENDING_USER';

  if (isEditing) {
    return (
      <div className="pb-12 w-full">
        <FullAWBEditor 
          editData={editData}
          handleChange={handleChange}
          handleSave={handleSave}
          handleCancel={() => {
            setIsEditing(false);
            setEditData(booking.data);
          }}
        />
      </div>
    );
  }

  return (
    <div className={`pb-12 ${printDocumentType ? 'print:bg-white' : ''}`}>
      {/* Header */}
      <div className={`flex flex-col md:flex-row justify-between items-start md:items-center mb-6 gap-4 ${printDocumentType ? 'hidden print:hidden' : 'print:hidden'}`}>
        <div className="flex items-center">
          <button 
            onClick={() => router.push('/bookings')}
            className="mr-4 p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-full transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div>
            <div className="flex items-center space-x-3">
              <h1 className="text-2xl font-bold text-slate-900 tracking-tight font-mono">
                {booking.awb}
              </h1>
              <StatusBadge status={booking.status} />
            </div>
            <p className="text-slate-500 text-sm mt-1">
              Created on {new Date(booking.createdAt).toLocaleDateString()} at {new Date(booking.createdAt).toLocaleTimeString()}
            </p>
          </div>
        </div>
        
        <div className="flex space-x-3">
          {booking.status === 'DRAFT' && !isEditing && (
            <button 
              onClick={() => setIsEditing(true)}
              className="flex items-center px-4 py-2 bg-white border border-slate-300 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-50 shadow-sm"
            >
              <Edit className="w-4 h-4 mr-2" />
              Edit Draft
            </button>
          )}
          {booking.status !== 'DRAFT' && !isEditing && (
            <button 
              onClick={() => setIsEditing(true)}
              className="flex items-center px-4 py-2 bg-white border border-slate-300 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-50 shadow-sm"
            >
              <Edit className="w-4 h-4 mr-2" />
              Edit Booking
            </button>
          )}
          {isEditing && (
            <>
              <button 
                onClick={() => {
                  setIsEditing(false);
                  setEditData(booking.data);
                }}
                className="flex items-center px-4 py-2 bg-white border border-slate-300 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-50 shadow-sm"
              >
                Cancel
              </button>
              <button 
                onClick={handleSave}
                className="flex items-center px-4 py-2 bg-blue-600 border border-transparent rounded-lg text-sm font-medium text-white hover:bg-blue-700 shadow-sm"
              >
                Save Changes
              </button>
            </>
          )}
          {!isEditing && (
            <>
              <button 
                onClick={() => setShowPrintModal(true)}
                className="flex items-center px-4 py-2 bg-white border border-slate-300 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-50 shadow-sm"
              >
                <Printer className="w-4 h-4 mr-2 text-slate-500" />
                Print
              </button>
              <button 
                onClick={handleExportData}
                className="flex items-center px-4 py-2 bg-blue-600 border border-transparent rounded-lg text-sm font-medium text-white hover:bg-blue-700 shadow-sm"
              >
                <Download className="w-4 h-4 mr-2" />
                Export Data
              </button>
            </>
          )}
        </div>
      </div>

      {/* Action Required Banner */}
      {isActionRequired && (
        <div className={`mb-6 bg-amber-50 border border-amber-200 rounded-xl p-4 flex items-start justify-between ${printDocumentType ? 'hidden print:hidden' : 'print:hidden'}`}>
          <div className="flex items-start">
            <div className="bg-amber-100 p-2 rounded-lg mr-4">
              <AlertTriangle className="w-6 h-6 text-amber-600" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-amber-900">Action Required: Agent Modifications</h3>
              <p className="text-amber-700 mt-1">
                The airline agent has proposed changes to this booking. Please review them in the Audit Trail or Bookings list to confirm.
              </p>
            </div>
          </div>
          <div className="flex space-x-2">
            <button 
              onClick={() => cancelBooking(booking.id)}
              className="px-4 py-2 bg-white border border-rose-200 text-rose-700 rounded-lg text-sm font-medium hover:bg-rose-50"
            >
              Reject
            </button>
            <button 
              onClick={() => userAcceptChanges(booking.id)}
              className="px-4 py-2 bg-amber-600 text-white rounded-lg text-sm font-medium hover:bg-amber-700"
            >
              Accept Changes
            </button>
          </div>
        </div>
      )}

      {/* Quick Stats Cards */}
      <div className={`grid grid-cols-2 md:grid-cols-5 gap-4 mb-6 ${printDocumentType ? 'hidden print:hidden' : 'print:hidden'}`}>
        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
          <div className="text-xs font-medium text-slate-500 uppercase mb-1 flex items-center">
            <MapPin className="w-3.5 h-3.5 mr-1" /> Routing
          </div>
          <div className="text-lg font-bold text-slate-900 flex items-center">
            {booking.data.origin} <ArrowLeft className="w-4 h-4 mx-2 text-slate-400 rotate-180" /> {booking.data.dest}
          </div>
        </div>
        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
          <div className="text-xs font-medium text-slate-500 uppercase mb-1 flex items-center">
            <Plane className="w-3.5 h-3.5 mr-1" /> Flight
          </div>
          <div className="text-lg font-bold text-slate-900 font-mono">{booking.data.flight}</div>
          <div className="text-xs text-slate-500">{booking.data.date}</div>
        </div>
        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
          <div className="text-xs font-medium text-slate-500 uppercase mb-1 flex items-center">
            <Package className="w-3.5 h-3.5 mr-1" /> Pieces
          </div>
          <div className="text-lg font-bold text-slate-900 font-mono">{booking.data.pieces}</div>
        </div>
        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
          <div className="text-xs font-medium text-slate-500 uppercase mb-1 flex items-center">
            <Box className="w-3.5 h-3.5 mr-1" /> Weight
          </div>
          <div className="text-lg font-bold text-slate-900 font-mono">{booking.data.weight} <span className="text-sm font-normal text-slate-500">kg</span></div>
        </div>
        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
          <div className="text-xs font-medium text-slate-500 uppercase mb-1 flex items-center">
            <Box className="w-3.5 h-3.5 mr-1" /> Volume
          </div>
          <div className="text-lg font-bold text-slate-900 font-mono">{booking.data.volume} <span className="text-sm font-normal text-slate-500">m³</span></div>
        </div>
      </div>

      {/* Booking Stages Diagram (Collapsible) */}
      <div className={`mb-6 bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden ${printDocumentType ? 'hidden print:hidden' : 'print:hidden'}`}>
        <button 
          onClick={() => setShowDiagram(!showDiagram)}
          className="w-full px-6 py-4 flex items-center justify-between bg-slate-50 hover:bg-slate-100 transition-colors"
        >
          <div className="flex items-center font-bold text-slate-800">
            <Network className="w-5 h-5 mr-3 text-blue-600" />
            Booking Stages Diagram
          </div>
          <div className="flex items-center text-sm text-slate-500 font-medium">
            {showDiagram ? 'Hide Diagram' : 'Show Diagram'}
            {showDiagram ? <ChevronUp className="w-5 h-5 ml-2" /> : <ChevronDown className="w-5 h-5 ml-2" />}
          </div>
        </button>
        {showDiagram && (
          <div className="p-6 border-t border-slate-200 bg-slate-50/50">
            <EAWBFlowchart currentStatus={booking.status} booking={booking} />
          </div>
        )}
      </div>

      {/* Tabs */}
      <div className={`border-b border-slate-200 mb-6 ${printDocumentType ? 'hidden print:hidden' : 'print:hidden'}`}>
        <nav className="-mb-px flex space-x-8">
          <button
            onClick={() => setActiveTab('details')}
            className={`whitespace-nowrap pb-4 px-1 border-b-2 font-medium text-sm flex items-center ${
              activeTab === 'details'
                ? 'border-blue-500 text-blue-600'
                : 'border-transparent text-slate-500 hover:text-slate-700 hover:border-slate-300'
            }`}
          >
            <FileText className="w-4 h-4 mr-2" />
            Booking Details
          </button>
          <button
            onClick={() => setActiveTab('documents')}
            className={`whitespace-nowrap pb-4 px-1 border-b-2 font-medium text-sm flex items-center ${
              activeTab === 'documents'
                ? 'border-blue-500 text-blue-600'
                : 'border-transparent text-slate-500 hover:text-slate-700 hover:border-slate-300'
            }`}
          >
            <Printer className="w-4 h-4 mr-2" />
            Documents
          </button>
          <button
            onClick={() => setActiveTab('audit')}
            className={`whitespace-nowrap pb-4 px-1 border-b-2 font-medium text-sm flex items-center ${
              activeTab === 'audit'
                ? 'border-blue-500 text-blue-600'
                : 'border-transparent text-slate-500 hover:text-slate-700 hover:border-slate-300'
            }`}
          >
            <ShieldCheck className="w-4 h-4 mr-2" />
            Audit Trail
          </button>
          {booking.data.consolidation && (
            <button
              onClick={() => setActiveTab('hawbs')}
              className={`whitespace-nowrap pb-4 px-1 border-b-2 font-medium text-sm flex items-center ${
                activeTab === 'hawbs'
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-slate-500 hover:text-slate-700 hover:border-slate-300'
              }`}
            >
              <Package className="w-4 h-4 mr-2" />
              House Waybills
            </button>
          )}
          <button
            onClick={() => setActiveTab('telex')}
            className={`whitespace-nowrap pb-4 px-1 border-b-2 font-medium text-sm flex items-center ${
              activeTab === 'telex'
                ? 'border-blue-500 text-blue-600'
                : 'border-transparent text-slate-500 hover:text-slate-700 hover:border-slate-300'
            }`}
          >
            <FileText className="w-4 h-4 mr-2" />
            Telex Messages
          </button>
          <button
            onClick={() => setActiveTab('accounting')}
            className={`whitespace-nowrap pb-4 px-1 border-b-2 font-medium text-sm flex items-center ${
              activeTab === 'accounting'
                ? 'border-blue-500 text-blue-600'
                : 'border-transparent text-slate-500 hover:text-slate-700 hover:border-slate-300'
            }`}
          >
            <FileText className="w-4 h-4 mr-2" />
            Tariffs & Accounting
          </button>
        </nav>
      </div>

      {/* Tab Content */}
      <div className={printDocumentType ? 'hidden print:hidden' : 'print:block'}>
        
        {/* DETAILS TAB */}
        {(activeTab === 'details' || typeof window === 'undefined') && (
          <div className="space-y-6 print:block">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              
              {/* Shipper & Consignee */}
              <div className="space-y-6">
                <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
                  <div className="bg-slate-50 px-4 py-3 border-b border-slate-200 font-bold text-slate-800 flex items-center">
                    <User className="w-4 h-4 mr-2 text-slate-500" /> Shipper Information
                  </div>
                  <div className="p-4 space-y-3">
                    <div>
                      <div className="text-xs font-medium text-slate-500 uppercase">Name</div>
                      {isEditing ? (
                        <input type="text" name="shipperName" value={editData.shipperName} onChange={handleChange} className="mt-1 block w-full rounded-md border-slate-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm" />
                      ) : (
                        <div className="text-sm font-medium text-slate-900">{booking.data.shipperName || '—'}</div>
                      )}
                    </div>
                    <div>
                      <div className="text-xs font-medium text-slate-500 uppercase">Address</div>
                      {isEditing ? (
                        <textarea name="shipperAddress" value={editData.shipperAddress || ''} onChange={handleChange} rows={3} className="mt-1 block w-full rounded-md border-slate-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm" />
                      ) : (
                        <div className="text-sm text-slate-700 whitespace-pre-line">{booking.data.shipperAddress || '—'}</div>
                      )}
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <div className="text-xs font-medium text-slate-500 uppercase">Account No.</div>
                        {isEditing ? (
                          <input type="text" name="shipperAccount" value={editData.shipperAccount || ''} onChange={handleChange} className="mt-1 block w-full rounded-md border-slate-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm" />
                        ) : (
                          <div className="text-sm font-mono text-slate-900">{booking.data.shipperAccount || '—'}</div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
                  <div className="bg-slate-50 px-4 py-3 border-b border-slate-200 font-bold text-slate-800 flex items-center">
                    <User className="w-4 h-4 mr-2 text-slate-500" /> Consignee Information
                  </div>
                  <div className="p-4 space-y-3">
                    <div>
                      <div className="text-xs font-medium text-slate-500 uppercase">Name</div>
                      {isEditing ? (
                        <input type="text" name="consigneeName" value={editData.consigneeName} onChange={handleChange} className="mt-1 block w-full rounded-md border-slate-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm" />
                      ) : (
                        <div className="text-sm font-medium text-slate-900">{booking.data.consigneeName || '—'}</div>
                      )}
                    </div>
                    <div>
                      <div className="text-xs font-medium text-slate-500 uppercase">Address</div>
                      {isEditing ? (
                        <textarea name="consigneeAddress" value={editData.consigneeAddress || ''} onChange={handleChange} rows={3} className="mt-1 block w-full rounded-md border-slate-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm" />
                      ) : (
                        <div className="text-sm text-slate-700 whitespace-pre-line">{booking.data.consigneeAddress || '—'}</div>
                      )}
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <div className="text-xs font-medium text-slate-500 uppercase">Account No.</div>
                        {isEditing ? (
                          <input type="text" name="consigneeAccount" value={editData.consigneeAccount || ''} onChange={handleChange} className="mt-1 block w-full rounded-md border-slate-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm" />
                        ) : (
                          <div className="text-sm font-mono text-slate-900">{booking.data.consigneeAccount || '—'}</div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Routing & Cargo Details */}
              <div className="space-y-6">
                <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
                  <div className="bg-slate-50 px-4 py-3 border-b border-slate-200 font-bold text-slate-800 flex items-center">
                    <Plane className="w-4 h-4 mr-2 text-slate-500" /> Flight & Routing
                  </div>
                  <div className="p-4">
                    <div className="grid grid-cols-2 gap-4 mb-4">
                      <div>
                        <div className="text-xs font-medium text-slate-500 uppercase">Origin</div>
                        {isEditing ? (
                          <input type="text" name="origin" value={editData.origin} onChange={handleChange} className="mt-1 block w-full rounded-md border-slate-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm" />
                        ) : (
                          <div className="text-lg font-bold text-slate-900">{booking.data.origin || '—'}</div>
                        )}
                      </div>
                      <div>
                        <div className="text-xs font-medium text-slate-500 uppercase">Destination</div>
                        {isEditing ? (
                          <input type="text" name="dest" value={editData.dest} onChange={handleChange} className="mt-1 block w-full rounded-md border-slate-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm" />
                        ) : (
                          <div className="text-lg font-bold text-slate-900">{booking.data.dest || '—'}</div>
                        )}
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4 mb-4">
                      <div>
                        <div className="text-xs font-medium text-slate-500 uppercase">Flight Number</div>
                        {isEditing ? (
                          <input type="text" name="flight" value={editData.flight} onChange={handleChange} className="mt-1 block w-full rounded-md border-slate-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm" />
                        ) : (
                          <div className="text-sm font-mono font-medium text-slate-900">{booking.data.flight || '—'}</div>
                        )}
                      </div>
                      <div>
                        <div className="text-xs font-medium text-slate-500 uppercase">Flight Date</div>
                        {isEditing ? (
                          <input type="date" name="date" value={editData.date} onChange={handleChange} className="mt-1 block w-full rounded-md border-slate-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm" />
                        ) : (
                          <div className="text-sm font-medium text-slate-900">{booking.data.date || '—'}</div>
                        )}
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <div className="text-xs font-medium text-slate-500 uppercase">e-AWB Type</div>
                        {isEditing ? (
                          <select name="eAwbType" value={editData.eAwbType || 'NONE'} onChange={handleChange} className="mt-1 block w-full rounded-md border-slate-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm">
                            <option value="NONE">None (Paper AWB)</option>
                            <option value="EAW">EAW (e-AWB without Pouch)</option>
                            <option value="EAP">EAP (e-AWB with Pouch)</option>
                            <option value="ECC">ECC (e-AWB entered by Airline)</option>
                            <option value="ECP">ECP (Paper AWB entered by Airline)</option>
                            <option value="ECX">ECX (Paper AWB entered by Airline)</option>
                          </select>
                        ) : (
                          <div className="text-sm font-medium text-slate-900">
                            {booking.data.eAwbType === 'NONE' || !booking.data.eAwbType ? 'None (Paper AWB)' : booking.data.eAwbType}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
                  <div className="bg-slate-50 px-4 py-3 border-b border-slate-200 font-bold text-slate-800 flex items-center">
                    <Package className="w-4 h-4 mr-2 text-slate-500" /> Cargo Details
                  </div>
                  <div className="p-4 space-y-4">
                    <div className="grid grid-cols-3 gap-4">
                      <div>
                        <div className="text-xs font-medium text-slate-500 uppercase">Pieces</div>
                        {isEditing ? (
                          <input type="number" name="pieces" value={editData.pieces} onChange={handleChange} className="mt-1 block w-full rounded-md border-slate-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm" />
                        ) : (
                          <div className="text-sm font-mono font-medium text-slate-900">{booking.data.pieces || '0'}</div>
                        )}
                      </div>
                      <div>
                        <div className="text-xs font-medium text-slate-500 uppercase">Gross Weight</div>
                        {isEditing ? (
                          <input type="number" name="weight" value={editData.weight} onChange={handleChange} className="mt-1 block w-full rounded-md border-slate-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm" />
                        ) : (
                          <div className="text-sm font-mono font-medium text-slate-900">{booking.data.weight || '0.0'} kg</div>
                        )}
                      </div>
                      <div>
                        <div className="text-xs font-medium text-slate-500 uppercase">Volume</div>
                        {isEditing ? (
                          <input type="number" name="volume" value={editData.volume} onChange={handleChange} className="mt-1 block w-full rounded-md border-slate-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm" />
                        ) : (
                          <div className="text-sm font-mono font-medium text-slate-900">{booking.data.volume || '0.0'} m³</div>
                        )}
                      </div>
                    </div>
                    
                    <div>
                      <div className="text-xs font-medium text-slate-500 uppercase">Nature and Quantity of Goods</div>
                      {isEditing ? (
                        <textarea name="natureOfGoods" value={editData.natureOfGoods} onChange={handleChange} rows={3} className="mt-1 block w-full rounded-md border-slate-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm" />
                      ) : (
                        <div className="text-sm text-slate-900 mt-1 p-3 bg-slate-50 rounded-lg border border-slate-100 whitespace-pre-line">
                          {booking.data.natureOfGoods || '—'}
                        </div>
                      )}
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <div className="text-xs font-medium text-slate-500 uppercase">Special Handling Codes (SHC)</div>
                        {isEditing ? (
                          <input type="text" name="shc" value={editData.shc} onChange={handleChange} className="mt-1 block w-full rounded-md border-slate-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm" />
                        ) : (
                          <div className="flex flex-wrap gap-1 mt-1">
                            {booking.data.shc ? booking.data.shc.split(',').map((code, i) => (
                              <span key={i} className="px-2 py-0.5 bg-slate-100 text-slate-700 text-xs font-bold rounded border border-slate-200">
                                {code.trim()}
                              </span>
                            )) : <span className="text-sm text-slate-500">—</span>}
                          </div>
                        )}
                      </div>
                      <div>
                        <div className="text-xs font-medium text-slate-500 uppercase">Commodity Item No.</div>
                        {isEditing ? (
                          <input type="text" name="commodityItemNo" value={editData.commodityItemNo || ''} onChange={handleChange} className="mt-1 block w-full rounded-md border-slate-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm" />
                        ) : (
                          <div className="text-sm font-mono text-slate-900 mt-1">{booking.data.commodityItemNo || '—'}</div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* DOCUMENTS TAB */}
        {activeTab === 'documents' && (
          <div className="space-y-6 print:block">
            <div className="flex space-x-2 border-b border-slate-200 pb-4 print:hidden">
              <button
                onClick={() => setActiveDoc('awb')}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  activeDoc === 'awb' ? 'bg-blue-100 text-blue-700' : 'bg-white text-slate-600 hover:bg-slate-50 border border-slate-200'
                }`}
              >
                Air Waybill (e-AWB)
              </button>
              {booking.data.cargoType === 'DGR' && (
                <button
                  onClick={() => setActiveDoc('dgd')}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                    activeDoc === 'dgd' ? 'bg-blue-100 text-blue-700' : 'bg-white text-slate-600 hover:bg-slate-50 border border-slate-200'
                  }`}
                >
                  Dangerous Goods (DGD)
                </button>
              )}
              {booking.data.secureCargo && (
                <button
                  onClick={() => setActiveDoc('csd')}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                    activeDoc === 'csd' ? 'bg-blue-100 text-blue-700' : 'bg-white text-slate-600 hover:bg-slate-50 border border-slate-200'
                  }`}
                >
                  e-CSD
                </button>
              )}
            </div>

            <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6 overflow-x-auto print:p-0 print:border-none print:shadow-none">
              {activeDoc === 'awb' && (
                <div className="min-w-[800px] pointer-events-none">
                  {/* We render the AWBForm but make it read-only via pointer-events-none */}
                  <AWBForm awbNumber={booking.awb} isNew={false} txHash={booking.id} data={booking.data} />
                </div>
              )}
              {activeDoc === 'dgd' && booking.data.cargoType === 'DGR' && (
                <div className="min-w-[800px] pointer-events-none">
                  <DGDForm data={booking.data} />
                </div>
              )}
              {activeDoc === 'csd' && booking.data.secureCargo && (
                <div className="min-w-[800px] pointer-events-none">
                  <CSDForm awbNumber={booking.awb} data={booking.data} />
                </div>
              )}
            </div>
          </div>
        )}

        {/* AUDIT TRAIL TAB */}
        {activeTab === 'audit' && (
          <div className="bg-[#0a0f1a] rounded-2xl border border-slate-800 shadow-2xl overflow-hidden relative print:hidden">
            {/* Decorative background elements */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
              <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] bg-blue-900/20 blur-[100px] rounded-full"></div>
              <div className="absolute bottom-[-20%] right-[-10%] w-[50%] h-[50%] bg-emerald-900/20 blur-[100px] rounded-full"></div>
            </div>

            <div className="p-6 md:p-8 relative z-10">
              <div className="flex items-center justify-between mb-8">
                <div>
                  <h2 className="text-xl font-bold text-white flex items-center">
                    <ShieldCheck className="w-6 h-6 text-blue-400 mr-2" />
                    Immutable Audit Ledger
                  </h2>
                  <p className="text-slate-400 text-sm mt-1 font-mono">Network: IATA ONE Record (Simulated)</p>
                </div>
                <div className="text-right">
                  <div className="text-xs text-slate-500 uppercase tracking-wider font-bold mb-1">Smart Contract</div>
                  <div className="font-mono text-sm text-blue-400 bg-blue-900/30 px-3 py-1 rounded border border-blue-800/50">
                    {booking.id.substring(0, 16)}...
                  </div>
                </div>
              </div>

              <div className="space-y-6">
                {booking.events.map((event, index) => {
                  const isLatest = index === booking.events.length - 1;
                  
                  // Determine icon and colors based on action
                  let Icon = FileText;
                  let colorClass = "text-blue-400";
                  let bgClass = "bg-blue-900/30 border-blue-800/50";
                  let glowClass = "shadow-[0_0_15px_rgba(96,165,250,0.3)]";
                  
                  if (event.action.includes('Confirmed')) {
                    Icon = CheckCircle2;
                    colorClass = "text-emerald-400";
                    bgClass = "bg-emerald-900/30 border-emerald-800/50";
                    glowClass = "shadow-[0_0_15px_rgba(52,211,153,0.3)]";
                  } else if (event.action.includes('Cancelled') || event.action.includes('Rejected')) {
                    Icon = XCircle;
                    colorClass = "text-rose-400";
                    bgClass = "bg-rose-900/30 border-rose-800/50";
                    glowClass = "shadow-[0_0_15px_rgba(251,113,133,0.3)]";
                  } else if (event.action.includes('Proposed') || event.action.includes('Modified')) {
                    Icon = Edit;
                    colorClass = "text-amber-400";
                    bgClass = "bg-amber-900/30 border-amber-800/50";
                    glowClass = "shadow-[0_0_15px_rgba(251,191,36,0.3)]";
                  } else if (event.action.includes('Requested')) {
                    Icon = PlaneTakeoff;
                    colorClass = "text-indigo-400";
                    bgClass = "bg-indigo-900/30 border-indigo-800/50";
                    glowClass = "shadow-[0_0_15px_rgba(129,140,248,0.3)]";
                  }

                  return (
                    <div key={index} className="relative pl-8 md:pl-0">
                      {/* Timeline line */}
                      {!isLatest && (
                        <div className="absolute left-[15px] md:left-[23px] top-10 bottom-[-24px] w-0.5 bg-slate-800 z-0"></div>
                      )}
                      
                      <div className={`relative z-10 flex flex-col md:flex-row gap-4 md:gap-6 items-start md:items-center p-4 rounded-xl border ${bgClass} backdrop-blur-sm ${isLatest ? glowClass : ''}`}>
                        
                        {/* Icon */}
                        <div className={`hidden md:flex w-12 h-12 rounded-full items-center justify-center border ${bgClass} ${colorClass} shrink-0 bg-[#0a0f1a]`}>
                          <Icon className="w-5 h-5" />
                        </div>

                        {/* Mobile Icon (absolute) */}
                        <div className={`md:hidden absolute left-0 top-6 w-8 h-8 rounded-full flex items-center justify-center border ${bgClass} ${colorClass} bg-[#0a0f1a] -translate-x-1/2`}>
                          <Icon className="w-4 h-4" />
                        </div>

                        {/* Content */}
                        <div className="flex-1 w-full">
                          <div className="flex flex-col md:flex-row md:items-center justify-between mb-2 gap-2">
                            <div className="flex items-center gap-2">
                              <span className={`font-bold text-lg ${colorClass}`}>{event.action}</span>
                              <span className={`text-xs px-2 py-0.5 rounded border ${
                                event.actor === 'Forwarder' 
                                  ? 'bg-indigo-900/40 border-indigo-700/50 text-indigo-300' 
                                  : 'bg-fuchsia-900/40 border-fuchsia-700/50 text-fuchsia-300'
                              }`}>
                                {event.actor}
                              </span>
                            </div>
                            <div className="text-slate-400 text-sm font-mono flex items-center">
                              <Clock className="w-3.5 h-3.5 mr-1" />
                              {new Date(event.timestamp).toLocaleString()}
                            </div>
                          </div>
                          
                          <p className="text-slate-300 text-sm mb-3">{event.details}</p>
                          
                          {/* Blockchain Metadata Footer */}
                          <div className="flex flex-wrap items-center gap-4 pt-3 border-t border-slate-800/50 text-xs font-mono text-slate-500">
                            <div className="flex items-center">
                              <LinkIcon className="w-3 h-3 mr-1" />
                              Tx: 0x{booking.awb.replace(/\D/g, '').padEnd(8, '0').substring(0, 8)}...{booking.awb.replace(/\D/g, '').padEnd(4, '0').substring(0, 4)}
                            </div>
                            <div>
                              Block: #{8000000 + parseInt(booking.awb.replace(/\D/g, '').substring(0, 6) || '0')}
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* HAWBS TAB */}
        {activeTab === 'hawbs' && booking.data.consolidation && (
          <div className="space-y-6 print:block">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-lg font-bold text-slate-900">House Waybills (HAWB)</h2>
              <button
                onClick={() => setIsAddingHawb(true)}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors"
              >
                + Add HAWB
              </button>
            </div>

            {isAddingHawb && (
              <div className="bg-white p-6 rounded-xl border border-blue-200 shadow-sm mb-6">
                <h3 className="text-md font-bold text-slate-800 mb-4">New House Waybill</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1">HAWB Number</label>
                    <input
                      type="text"
                      value={newHawb.hawbNumber}
                      onChange={e => setNewHawb({ ...newHawb, hawbNumber: e.target.value })}
                      className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      placeholder="e.g. HAWB12345"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1">Shipper Name</label>
                    <input
                      type="text"
                      value={newHawb.shipperName}
                      onChange={e => setNewHawb({ ...newHawb, shipperName: e.target.value })}
                      className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1">Consignee Name</label>
                    <input
                      type="text"
                      value={newHawb.consigneeName}
                      onChange={e => setNewHawb({ ...newHawb, consigneeName: e.target.value })}
                      className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1">Pieces</label>
                    <input
                      type="number"
                      value={newHawb.pieces}
                      onChange={e => setNewHawb({ ...newHawb, pieces: parseInt(e.target.value) || 0 })}
                      className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1">Weight (kg)</label>
                    <input
                      type="number"
                      value={newHawb.weight}
                      onChange={e => setNewHawb({ ...newHawb, weight: parseFloat(e.target.value) || 0 })}
                      className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1">Nature of Goods</label>
                    <input
                      type="text"
                      value={newHawb.natureOfGoods}
                      onChange={e => setNewHawb({ ...newHawb, natureOfGoods: e.target.value })}
                      className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    />
                  </div>
                </div>
                <div className="mt-4 flex justify-end space-x-2">
                  <button
                    onClick={() => setIsAddingHawb(false)}
                    className="px-4 py-2 text-slate-600 hover:bg-slate-100 rounded-lg text-sm font-medium transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={() => {
                      addHawb(booking.id, newHawb);
                      setIsAddingHawb(false);
                      setNewHawb({ hawbNumber: '', shipperName: '', consigneeName: '', pieces: 0, weight: 0, natureOfGoods: '' });
                    }}
                    disabled={!newHawb.hawbNumber || !newHawb.shipperName || !newHawb.consigneeName || newHawb.pieces <= 0 || newHawb.weight <= 0}
                    className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    Save HAWB
                  </button>
                </div>
              </div>
            )}

            {(!booking.hawbs || booking.hawbs.length === 0) && !isAddingHawb ? (
              <div className="bg-white rounded-xl border border-slate-200 p-8 text-center">
                <Package className="w-12 h-12 text-slate-300 mx-auto mb-3" />
                <h3 className="text-lg font-medium text-slate-900 mb-1">No House Waybills</h3>
                <p className="text-slate-500 text-sm">This is a consolidated shipment but no HAWBs have been added yet.</p>
              </div>
            ) : (
              <div className="space-y-4">
                {booking.hawbs?.map((hawb) => (
                  <div key={hawb.id} className="bg-white rounded-xl border border-slate-200 shadow-sm p-4 flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div className="grid grid-cols-2 md:grid-cols-5 gap-4 flex-1">
                      <div>
                        <div className="text-xs font-medium text-slate-500 uppercase">HAWB Number</div>
                        <div className="text-sm font-bold text-slate-900">{hawb.hawbNumber}</div>
                      </div>
                      <div>
                        <div className="text-xs font-medium text-slate-500 uppercase">Shipper</div>
                        <div className="text-sm text-slate-700 truncate">{hawb.shipperName}</div>
                      </div>
                      <div>
                        <div className="text-xs font-medium text-slate-500 uppercase">Consignee</div>
                        <div className="text-sm text-slate-700 truncate">{hawb.consigneeName}</div>
                      </div>
                      <div>
                        <div className="text-xs font-medium text-slate-500 uppercase">Pieces / Weight</div>
                        <div className="text-sm text-slate-900">{hawb.pieces} / {hawb.weight} kg</div>
                      </div>
                      <div>
                        <div className="text-xs font-medium text-slate-500 uppercase">Goods</div>
                        <div className="text-sm text-slate-700 truncate">{hawb.natureOfGoods}</div>
                      </div>
                    </div>
                    <div className="flex justify-end">
                      <button
                        onClick={() => removeHawb(booking.id, hawb.id)}
                        className="p-2 text-rose-500 hover:bg-rose-50 rounded-lg transition-colors"
                        title="Remove HAWB"
                      >
                        <XCircle className="w-5 h-5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* TELEX TAB */}
        {activeTab === 'telex' && (
          <div className="space-y-6 print:block">
            <div className="mb-4">
              <h2 className="text-lg font-bold text-slate-900">Telex Messages</h2>
              <p className="text-sm text-slate-500">Generate standard IATA messages for this booking.</p>
            </div>
            <TelexGenerator booking={booking} />
            
            <div className="mt-8">
              <h2 className="text-lg font-bold text-slate-900 mb-4">EDI Message Center</h2>
              <TelexMessages bookingId={booking.id} awb={booking.awb} />
            </div>
          </div>
        )}

        {/* ACCOUNTING TAB */}
        {activeTab === 'accounting' && (
          <div className="space-y-6 print:block">
            <div className="mb-4 flex justify-between items-center">
              <div>
                <h2 className="text-lg font-bold text-slate-900">Tariffs & Accounting</h2>
                <p className="text-sm text-slate-500">Manage rates, paid weight, and accounting status.</p>
              </div>
              {isEditing && (
                <button
                  onClick={() => {
                    // Auto-calculate logic here
                    const grossWeight = parseFloat(editData.weight?.toString() || '0');
                    const volume = parseFloat(editData.volume?.toString() || '0');
                    // Standard IATA volume to weight ratio: 1 cbm = 167 kg
                    const volumeWeight = volume * 167;
                    const chargeableWeight = Math.max(grossWeight, volumeWeight);
                    
                    // Mock rate calculation
                    const ratePerKg = parseFloat(editData.rateCharge?.toString() || '0');
                    const fuel = parseFloat(editData.fuelSurcharge?.toString() || '0');
                    const security = parseFloat(editData.securitySurcharge?.toString() || '0');
                    const totalAmount = (chargeableWeight * ratePerKg) + fuel + security;

                    handleChange({ target: { name: 'chargeableWeight', value: chargeableWeight.toFixed(2) } } as any);
                    handleChange({ target: { name: 'totalAmount', value: totalAmount.toFixed(2) } } as any);
                  }}
                  className="px-4 py-2 bg-indigo-600 text-white rounded-lg text-sm font-medium hover:bg-indigo-700 transition-colors flex items-center"
                >
                  <Calculator className="w-4 h-4 mr-2" />
                  Auto-Calculate
                </button>
              )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
                <div className="bg-slate-50 px-4 py-3 border-b border-slate-200 font-bold text-slate-800 flex items-center">
                  <Scale className="w-4 h-4 mr-2 text-slate-500" /> Weight & Rates
                </div>
                <div className="p-4 space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <div className="text-xs font-medium text-slate-500 uppercase">Gross Weight</div>
                      <div className="text-sm font-mono text-slate-900">{booking.data.weight || '0.0'} kg</div>
                    </div>
                    <div>
                      <div className="text-xs font-medium text-slate-500 uppercase">Volume Weight</div>
                      <div className="text-sm font-mono text-slate-900">
                        {((Number(booking.data.volume) || 0) * 167).toFixed(2)} kg
                      </div>
                    </div>
                  </div>
                  
                  <div className="pt-4 border-t border-slate-100">
                    <div className="text-xs font-medium text-slate-500 uppercase mb-1">Chargeable (Paid) Weight</div>
                    {isEditing ? (
                      <div className="flex items-center">
                        <input 
                          type="number" 
                          name="chargeableWeight" 
                          value={editData.chargeableWeight || ''} 
                          onChange={handleChange} 
                          className="block w-full rounded-md border-slate-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm" 
                        />
                        <span className="ml-2 text-sm text-slate-500">kg</span>
                      </div>
                    ) : (
                      <div className="text-lg font-bold text-slate-900">{booking.data.chargeableWeight || '—'} kg</div>
                    )}
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
                <div className="bg-slate-50 px-4 py-3 border-b border-slate-200 font-bold text-slate-800 flex items-center">
                  <DollarSign className="w-4 h-4 mr-2 text-slate-500" /> Financials
                </div>
                <div className="p-4 space-y-4">
                  <div>
                    <div className="text-xs font-medium text-slate-500 uppercase mb-1">Total Amount</div>
                    {isEditing ? (
                      <div className="relative rounded-md shadow-sm">
                        <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
                          <span className="text-slate-500 sm:text-sm">$</span>
                        </div>
                        <input
                          type="number"
                          name="totalAmount"
                          value={editData.totalAmount || ''}
                          onChange={handleChange}
                          className="block w-full rounded-md border-slate-300 pl-7 focus:border-blue-500 focus:ring-blue-500 sm:text-sm"
                          placeholder="0.00"
                        />
                      </div>
                    ) : (
                      <div className="text-2xl font-bold text-emerald-600">
                        ${booking.data.totalAmount ? parseFloat(booking.data.totalAmount.toString()).toFixed(2) : '0.00'}
                      </div>
                    )}
                  </div>

                  <div className="grid grid-cols-2 gap-4 pt-4 border-t border-slate-100">
                    <div>
                      <div className="text-xs font-medium text-slate-500 uppercase mb-1">Fuel Surcharge (MY)</div>
                      {isEditing ? (
                        <input type="number" step="0.01" name="fuelSurcharge" value={editData.fuelSurcharge || ''} onChange={handleChange} className="block w-full rounded-md border-slate-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm" />
                      ) : (
                        <div className="text-sm font-medium text-slate-900">${booking.data.fuelSurcharge || '0.00'}</div>
                      )}
                    </div>
                    <div>
                      <div className="text-xs font-medium text-slate-500 uppercase mb-1">Security Surcharge (XB)</div>
                      {isEditing ? (
                        <input type="number" step="0.01" name="securitySurcharge" value={editData.securitySurcharge || ''} onChange={handleChange} className="block w-full rounded-md border-slate-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm" />
                      ) : (
                        <div className="text-sm font-medium text-slate-900">${booking.data.securitySurcharge || '0.00'}</div>
                      )}
                    </div>
                  </div>

                  <div className="pt-4 border-t border-slate-100">
                    <div className="text-xs font-medium text-slate-500 uppercase mb-1">Other Charges (e.g. CG, CC, RA)</div>
                    {isEditing ? (
                      <input type="text" name="otherCharges" value={editData.otherCharges || ''} onChange={handleChange} className="block w-full rounded-md border-slate-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm" placeholder="e.g. CG10.00" />
                    ) : (
                      <div className="text-sm font-medium text-slate-900">{booking.data.otherCharges || '—'}</div>
                    )}
                  </div>

                  <div className="pt-4 border-t border-slate-100">
                    <div className="text-xs font-medium text-slate-500 uppercase mb-1">Accounting Status</div>
                    {isEditing ? (
                      <select
                        name="accountingStatus"
                        value={editData.accountingStatus || 'Pending'}
                        onChange={handleChange}
                        className="mt-1 block w-full rounded-md border-slate-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm"
                      >
                        <option value="Pending">Pending</option>
                        <option value="Invoiced">Invoiced</option>
                        <option value="Paid">Paid</option>
                        <option value="Overdue">Overdue</option>
                      </select>
                    ) : (
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                        booking.data.accountingStatus === 'Paid' ? 'bg-emerald-100 text-emerald-800' :
                        booking.data.accountingStatus === 'Invoiced' ? 'bg-blue-100 text-blue-800' :
                        booking.data.accountingStatus === 'Overdue' ? 'bg-rose-100 text-rose-800' :
                        'bg-amber-100 text-amber-800'
                      }`}>
                        {booking.data.accountingStatus || 'Pending'}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

      </div>

      {/* Print Modal */}
      {showPrintModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="bg-white rounded-xl shadow-xl max-w-md w-full overflow-hidden">
            <div className="px-6 py-4 border-b border-slate-100 flex justify-between items-center">
              <h3 className="text-lg font-semibold text-slate-900">Print Documents</h3>
              <button 
                onClick={() => setShowPrintModal(false)}
                className="text-slate-400 hover:text-slate-600"
              >
                <XCircle className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6 space-y-3">
              <p className="text-sm text-slate-500 mb-4">Select the document you want to print for this booking.</p>
              
              <button 
                onClick={() => {
                  setPrintDocumentType('AWB');
                  setShowPrintModal(false);
                }}
                className="w-full flex items-center justify-between p-4 border border-slate-200 rounded-lg hover:border-blue-500 hover:bg-blue-50 transition-colors text-left"
              >
                <div className="flex items-center">
                  <FileText className="w-5 h-5 text-blue-600 mr-3" />
                  <div>
                    <div className="font-medium text-slate-900">Airway Bill (AWB)</div>
                    <div className="text-xs text-slate-500">Standard IATA format</div>
                  </div>
                </div>
                <Printer className="w-4 h-4 text-slate-400" />
              </button>

              {booking.data.secureCargo && (
                <button 
                  onClick={() => {
                    setPrintDocumentType('CSD');
                    setShowPrintModal(false);
                  }}
                  className="w-full flex items-center justify-between p-4 border border-slate-200 rounded-lg hover:border-emerald-500 hover:bg-emerald-50 transition-colors text-left"
                >
                  <div className="flex items-center">
                    <ShieldCheck className="w-5 h-5 text-emerald-600 mr-3" />
                    <div>
                      <div className="font-medium text-slate-900">e-CSD</div>
                      <div className="text-xs text-slate-500">Consignment Security Declaration</div>
                    </div>
                  </div>
                  <Printer className="w-4 h-4 text-slate-400" />
                </button>
              )}

              {booking.data.isDGR && (
                <button 
                  onClick={() => {
                    setPrintDocumentType('DGD');
                    setShowPrintModal(false);
                  }}
                  className="w-full flex items-center justify-between p-4 border border-slate-200 rounded-lg hover:border-rose-500 hover:bg-rose-50 transition-colors text-left"
                >
                  <div className="flex items-center">
                    <AlertTriangle className="w-5 h-5 text-rose-600 mr-3" />
                    <div>
                      <div className="font-medium text-slate-900">DGD</div>
                      <div className="text-xs text-slate-500">Dangerous Goods Declaration</div>
                    </div>
                  </div>
                  <Printer className="w-4 h-4 text-slate-400" />
                </button>
              )}
            </div>
            <div className="px-6 py-4 bg-slate-50 border-t border-slate-100 flex justify-end">
              <button 
                onClick={() => setShowPrintModal(false)}
                className="px-4 py-2 text-sm font-medium text-slate-600 hover:text-slate-800"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Hidden AWB for printing */}
      <div className={`bg-white ${printDocumentType === 'AWB' ? 'fixed inset-0 z-[100] overflow-y-auto print:static print:z-auto print:overflow-visible block print:block' : 'hidden print:hidden'}`}>
        <AWBForm awbNumber={booking.awb} isNew={false} txHash={booking.id} data={booking.data} />
      </div>

      {/* Hidden CSD for printing */}
      {booking.data.secureCargo && (
        <div className={`bg-white ${printDocumentType === 'CSD' ? 'fixed inset-0 z-[100] overflow-y-auto print:static print:z-auto print:overflow-visible block print:block' : 'hidden print:hidden'}`}>
          <CSDForm awbNumber={booking.awb} data={booking.data} />
        </div>
      )}

      {/* Hidden DGD for printing */}
      {booking.data.isDGR && (
        <div className={`bg-white ${printDocumentType === 'DGD' ? 'fixed inset-0 z-[100] overflow-y-auto print:static print:z-auto print:overflow-visible block print:block' : 'hidden print:hidden'}`}>
          <DGDForm data={booking.data} />
        </div>
      )}
    </div>
  );
}

function StatusBadge({ status }: { status: string }) {
  let color = 'bg-slate-100 text-slate-800';
  let icon = null;

  switch (status) {
    case 'KK':
      color = 'bg-emerald-50 text-emerald-700 ring-1 ring-emerald-600/20';
      icon = <CheckCircle2 className="w-3.5 h-3.5 mr-1" />;
      break;
    case 'RCS':
      color = 'bg-emerald-100 text-emerald-800 ring-1 ring-emerald-600/30';
      icon = <CheckCircle2 className="w-3.5 h-3.5 mr-1" />;
      break;
    case 'FMA':
      color = 'bg-teal-50 text-teal-700 ring-1 ring-teal-600/20';
      icon = <CheckCircle2 className="w-3.5 h-3.5 mr-1" />;
      break;
    case 'FOH':
      color = 'bg-indigo-50 text-indigo-700 ring-1 ring-indigo-600/20';
      icon = <Package className="w-3.5 h-3.5 mr-1" />;
      break;
    case 'DRAFT':
      color = 'bg-slate-100 text-slate-700 ring-1 ring-slate-500/20';
      icon = <Clock className="w-3.5 h-3.5 mr-1" />;
      break;
    case 'NN':
      color = 'bg-blue-50 text-blue-700 ring-1 ring-blue-600/20';
      icon = <FileText className="w-3.5 h-3.5 mr-1" />;
      break;
    case 'PENDING_USER':
      color = 'bg-amber-50 text-amber-700 ring-1 ring-amber-600/20';
      icon = <AlertTriangle className="w-3.5 h-3.5 mr-1" />;
      break;
    case 'FNA':
      color = 'bg-rose-100 text-rose-800 ring-1 ring-rose-600/30';
      icon = <AlertTriangle className="w-3.5 h-3.5 mr-1" />;
      break;
    case 'XX':
      color = 'bg-rose-50 text-rose-700 ring-1 ring-rose-600/20';
      icon = <AlertTriangle className="w-3.5 h-3.5 mr-1" />;
      break;
  }

  return (
    <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${color}`}>
      {icon}
      {status.replace('_', ' ')}
    </span>
  );
}
