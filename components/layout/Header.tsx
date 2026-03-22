import React, { useState } from 'react';
import Link from 'next/link';
import { Bell, Search, User, Menu, LayoutPanelLeft, LayoutPanelTop, Plane, AlertCircle, LogOut } from 'lucide-react';
import { useBooking } from '@/components/context/BookingContext';
import { useAuth } from '@/components/context/AuthContext';

export function Header({ toggleLayout, layoutMode }: { toggleLayout?: () => void, layoutMode?: 'sidebar' | 'header' }) {
  const { role, setRole, bookings, userAcceptChanges } = useBooking();
  const { logout } = useAuth();
  const [showNotifications, setShowNotifications] = useState(false);

  const pendingNotifications = bookings.filter(b => b.status === 'PENDING_USER' && role === 'Forwarder');

  return (
    <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-6 sticky top-0 z-10 w-full">
      <div className="flex items-center flex-1">
        <button className="lg:hidden p-2 mr-4 text-slate-500 hover:bg-slate-100 rounded-md">
          <Menu size={20} />
        </button>
        
        {layoutMode === 'header' && (
          <div className="flex items-center mr-8">
            <Plane className="w-6 h-6 text-blue-600 mr-3" />
            <span className="text-slate-900 font-bold text-lg tracking-tight">AeroCargo</span>
          </div>
        )}

        <div className="relative w-full max-w-md hidden md:block">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <Search size={16} className="text-slate-400" />
          </div>
          <input
            type="text"
            className="block w-full pl-10 pr-3 py-2 border border-slate-300 rounded-md leading-5 bg-slate-50 placeholder-slate-500 focus:outline-none focus:bg-white focus:ring-1 focus:ring-blue-500 focus:border-blue-500 sm:text-sm transition duration-150 ease-in-out"
            placeholder="Search AWB, Flight, or Shipper..."
          />
        </div>
      </div>
      
      <div className="flex items-center space-x-4">
        {/* Role Switcher for Demo */}
        <div className="flex items-center bg-slate-100 p-1 rounded-lg border border-slate-200 hidden sm:flex">
          <button 
            onClick={() => setRole('Forwarder')}
            className={`px-3 py-1 text-xs font-medium rounded-md transition-colors ${role === 'Forwarder' ? 'bg-white shadow-sm text-indigo-700' : 'text-slate-500 hover:text-slate-700'}`}
          >
            Forwarder
          </button>
          <button 
            onClick={() => setRole('Airline Agent')}
            className={`px-3 py-1 text-xs font-medium rounded-md transition-colors ${role === 'Airline Agent' ? 'bg-white shadow-sm text-emerald-700' : 'text-slate-500 hover:text-slate-700'}`}
          >
            Airline Agent
          </button>
        </div>

        {toggleLayout && (
          <button 
            onClick={toggleLayout}
            className="p-2 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-md transition-colors flex items-center"
            title={layoutMode === 'sidebar' ? "Switch to Header Menu" : "Switch to Sidebar"}
          >
            {layoutMode === 'sidebar' ? <LayoutPanelTop size={20} /> : <LayoutPanelLeft size={20} />}
          </button>
        )}
        <div className="h-6 w-px bg-slate-200 mx-1"></div>
        
        <div className="relative">
          <button 
            onClick={() => setShowNotifications(!showNotifications)}
            className="p-2 text-slate-400 hover:text-slate-500 relative"
          >
            {pendingNotifications.length > 0 && (
              <span className="absolute top-1.5 right-1.5 block h-2 w-2 rounded-full bg-red-500 ring-2 ring-white"></span>
            )}
            <Bell size={20} />
          </button>

          {showNotifications && (
            <div className="absolute right-0 mt-2 w-80 bg-white rounded-xl shadow-lg border border-slate-200 overflow-hidden z-50">
              <div className="p-4 border-b border-slate-100 bg-slate-50">
                <h3 className="font-bold text-slate-800">Notifications</h3>
              </div>
              <div className="max-h-96 overflow-y-auto">
                {pendingNotifications.length === 0 ? (
                  <div className="p-4 text-sm text-slate-500 text-center">No new notifications</div>
                ) : (
                  pendingNotifications.map(booking => (
                    <div key={booking.id} className="p-4 border-b border-slate-100 hover:bg-slate-50">
                      <div className="flex items-start">
                        <AlertCircle className="w-5 h-5 text-amber-500 mr-3 mt-0.5 flex-shrink-0" />
                        <div>
                          <p className="text-sm font-medium text-slate-800">Agent modified AWB {booking.awb}</p>
                          <p className="text-xs text-slate-500 mt-1">Please review and confirm the changes to proceed.</p>
                          <div className="mt-3 flex space-x-2">
                            <button 
                              onClick={() => {
                                userAcceptChanges(booking.id);
                                setShowNotifications(false);
                              }}
                              className="px-3 py-1.5 bg-indigo-600 text-white text-xs font-medium rounded hover:bg-indigo-700"
                            >
                              Accept Changes
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}
        </div>

        <Link href="/profile" className="h-8 w-8 rounded-full bg-slate-200 flex items-center justify-center text-slate-600 font-medium hover:bg-slate-300 transition-colors cursor-pointer" title="User Profile">
          {role === 'Forwarder' ? 'FW' : 'AA'}
        </Link>

        <button 
          onClick={logout}
          className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-md transition-colors flex items-center"
          title="Sign Out"
        >
          <LogOut size={20} />
        </button>
      </div>
    </header>
  );
}
