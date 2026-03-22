import React, { useState, useEffect } from 'react';
import { FileText, Send, Clock, CheckCircle2, XCircle, AlertTriangle, RefreshCw } from 'lucide-react';

interface EDIMessage {
  messageId: string;
  bookingId: string;
  messageType: string;
  messageContent: any;
  sentAt: string;
  status: 'SENT' | 'RECEIVED' | 'PROCESSED' | 'ERROR';
  receivedAt?: string;
  processedAt?: string;
  errorDetails?: string;
}

interface TelexMessagesProps {
  bookingId: string;
  awb: string;
}

export default function TelexMessages({ bookingId, awb }: TelexMessagesProps) {
  const [messages, setMessages] = useState<EDIMessage[]>([]);

  useEffect(() => {
    /* eslint-disable react-hooks/set-state-in-effect */
    setMessages([
      {
        messageId: '1',
        bookingId: bookingId,
        messageType: 'FWB',
        messageContent: {
          awb: awb,
          origin: 'JFK',
          destination: 'LHR',
          pieces: 10,
          weight: 500,
          natureOfGoods: 'Electronics'
        },
        sentAt: new Date(Date.now() - 86400000).toISOString(),
        status: 'PROCESSED',
        processedAt: new Date(Date.now() - 86000000).toISOString(),
      },
      {
        messageId: '2',
        bookingId: bookingId,
        messageType: 'FHL',
        messageContent: {
          awb: awb,
          hawbs: [
            { hawb: 'H123', pieces: 5, weight: 250 },
            { hawb: 'H124', pieces: 5, weight: 250 }
          ]
        },
        sentAt: new Date(Date.now() - 80000000).toISOString(),
        status: 'PROCESSED',
        processedAt: new Date(Date.now() - 79000000).toISOString(),
      },
      {
        messageId: '3',
        bookingId: bookingId,
        messageType: 'FMA',
        messageContent: {
          ack: 'ACK FWB',
          reference: awb
        },
        sentAt: new Date(Date.now() - 78000000).toISOString(),
        status: 'RECEIVED',
        receivedAt: new Date(Date.now() - 78000000).toISOString(),
      }
    ]);
  }, [bookingId, awb]);

  const [newMessage, setNewMessage] = useState('');
  const [selectedType, setSelectedType] = useState('FWB');

  const handleSendMessage = () => {
    if (!newMessage) return;

    const newMsg: EDIMessage = {
      messageId: Math.random().toString(36).substr(2, 9),
      bookingId: bookingId,
      messageType: selectedType,
      messageContent: { raw: newMessage },
      sentAt: new Date().toISOString(),
      status: 'SENT',
    };

    setMessages([newMsg, ...messages]);
    setNewMessage('');
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'PROCESSED': return <CheckCircle2 className="w-5 h-5 text-emerald-500" />;
      case 'RECEIVED': return <CheckCircle2 className="w-5 h-5 text-blue-500" />;
      case 'SENT': return <Clock className="w-5 h-5 text-amber-500" />;
      case 'ERROR': return <XCircle className="w-5 h-5 text-rose-500" />;
      default: return <FileText className="w-5 h-5 text-slate-500" />;
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'PROCESSED': return <span className="px-2 py-1 bg-emerald-100 text-emerald-700 rounded text-xs font-medium">Processed</span>;
      case 'RECEIVED': return <span className="px-2 py-1 bg-blue-100 text-blue-700 rounded text-xs font-medium">Received</span>;
      case 'SENT': return <span className="px-2 py-1 bg-amber-100 text-amber-700 rounded text-xs font-medium">Sent</span>;
      case 'ERROR': return <span className="px-2 py-1 bg-rose-100 text-rose-700 rounded text-xs font-medium">Error</span>;
      default: return <span className="px-2 py-1 bg-slate-100 text-slate-700 rounded text-xs font-medium">{status}</span>;
    }
  };

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6">
        <h2 className="text-lg font-bold text-slate-900 mb-4 flex items-center">
          <Send className="w-5 h-5 mr-2 text-blue-600" />
          Send New EDI Message
        </h2>
        
        <div className="flex flex-col md:flex-row gap-4">
          <div className="w-full md:w-1/4">
            <label className="block text-sm font-medium text-slate-700 mb-1">Message Type</label>
            <select 
              value={selectedType}
              onChange={(e) => setSelectedType(e.target.value)}
              className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            >
              <option value="FWB">FWB (Waybill Data)</option>
              <option value="FHL">FHL (House Waybill Data)</option>
              <option value="FSU">FSU (Status Update)</option>
              <option value="FMA">FMA (Acknowledgment)</option>
              <option value="FNA">FNA (Error/Reject)</option>
            </select>
          </div>
          <div className="w-full md:w-3/4">
            <label className="block text-sm font-medium text-slate-700 mb-1">Raw Message Content (JSON or Text)</label>
            <div className="flex gap-2">
              <input 
                type="text"
                value={newMessage}
                onChange={(e) => setNewMessage(e.target.value)}
                placeholder="Enter message content..."
                className="flex-1 px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
              <button 
                onClick={handleSendMessage}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 flex items-center"
              >
                <Send className="w-4 h-4 mr-2" />
                Send
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-200 flex justify-between items-center bg-slate-50">
          <h2 className="text-lg font-bold text-slate-900 flex items-center">
            <FileText className="w-5 h-5 mr-2 text-slate-500" />
            Message History
          </h2>
          <button className="text-sm text-blue-600 hover:text-blue-700 font-medium flex items-center">
            <RefreshCw className="w-4 h-4 mr-1" />
            Refresh
          </button>
        </div>
        
        <div className="divide-y divide-slate-200">
          {messages.map((msg) => (
            <div key={msg.messageId} className="p-6 hover:bg-slate-50 transition-colors">
              <div className="flex justify-between items-start mb-4">
                <div className="flex items-center">
                  <div className="mr-3">
                    {getStatusIcon(msg.status)}
                  </div>
                  <div>
                    <div className="flex items-center space-x-2">
                      <span className="font-bold text-slate-900">{msg.messageType}</span>
                      {getStatusBadge(msg.status)}
                    </div>
                    <div className="text-sm text-slate-500 mt-1">
                      Sent: {new Date(msg.sentAt).toLocaleString()}
                    </div>
                  </div>
                </div>
                <div className="text-right text-sm text-slate-500">
                  ID: {msg.messageId}
                </div>
              </div>
              
              <div className="bg-slate-900 rounded-lg p-4 overflow-x-auto">
                <pre className="text-xs text-emerald-400 font-mono">
                  {JSON.stringify(msg.messageContent, null, 2)}
                </pre>
              </div>

              {msg.errorDetails && (
                <div className="mt-3 bg-rose-50 border border-rose-200 rounded-lg p-3 flex items-start">
                  <AlertTriangle className="w-5 h-5 text-rose-500 mr-2 flex-shrink-0" />
                  <p className="text-sm text-rose-700">{msg.errorDetails}</p>
                </div>
              )}
            </div>
          ))}
          
          {messages.length === 0 && (
            <div className="p-8 text-center text-slate-500">
              No EDI messages found for this booking.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
