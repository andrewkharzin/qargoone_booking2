'use client';

import React, { useState, useEffect } from 'react';
import { useAuth } from '@/components/context/AuthContext';
import { Mail, Lock, Key, QrCode, ArrowRight, ShieldCheck, RefreshCw, Copy, CheckCircle2, Plane } from 'lucide-react';
import { QRCodeSVG } from 'qrcode.react';
import { motion, AnimatePresence } from 'motion/react';

export function LoginPage() {
  const { login } = useAuth();
  const [loginMethod, setLoginMethod] = useState<'email' | 'super_phrase'>('email');
  const [email, setEmail] = useState('admin@aerocargo.com');
  const [password, setPassword] = useState('cargo2026');
  const [superPhrase, setSuperPhrase] = useState('');
  const [generatedPhrase, setGeneratedPhrase] = useState('');
  const [phraseExpiry, setPhraseExpiry] = useState<Date | null>(null);
  const [copied, setCopied] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const generateNewPhrase = () => {
    const words = ['cargo', 'flight', 'secure', 'alpha', 'delta', 'echo', 'bravo', 'charlie', 'tango', 'zulu', 'sky', 'route', 'manifest', 'weight', 'balance'];
    const phrase = Array.from({ length: 4 }, () => words[Math.floor(Math.random() * words.length)]).join('-');
    setGeneratedPhrase(phrase);
    
    const expiry = new Date();
    expiry.setHours(expiry.getHours() + 24);
    setPhraseExpiry(expiry);
  };

  // Generate a new super phrase every 24 hours (simulated)
  useEffect(() => {
    /* eslint-disable react-hooks/set-state-in-effect */
    generateNewPhrase();
    // In a real app, this would be synced with a backend
    const interval = setInterval(generateNewPhrase, 24 * 60 * 60 * 1000);
    return () => clearInterval(interval);
    /* eslint-enable react-hooks/set-state-in-effect */
  }, []);

  const handleCopyPhrase = () => {
    navigator.clipboard.writeText(generatedPhrase);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    
    // Simulate API call
    setTimeout(() => {
      setIsLoading(false);
      // In a real app, validate credentials here
      if (loginMethod === 'email' && email && password) {
        login();
      } else if (loginMethod === 'super_phrase' && superPhrase === generatedPhrase) {
        login();
      } else if (loginMethod === 'super_phrase') {
        alert('Invalid Super Phrase');
      }
    }, 1000);
  };

  // Format time remaining for the phrase
  const getTimeRemaining = () => {
    if (!phraseExpiry) return '';
    const now = new Date();
    const diff = phraseExpiry.getTime() - now.getTime();
    if (diff <= 0) return 'Expired';
    
    const hours = Math.floor(diff / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    return `${hours}h ${minutes}m`;
  };

  return (
    <div className="min-h-screen bg-slate-900 flex flex-col justify-center py-12 sm:px-6 lg:px-8 font-sans relative overflow-hidden">
      {/* Aviation Vector Background */}
      <div className="absolute inset-0 w-full h-full overflow-hidden z-0 pointer-events-none">
        <svg className="absolute inset-0 w-full h-full opacity-20" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="flightPath" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#3b82f6" stopOpacity="0" />
              <stop offset="50%" stopColor="#3b82f6" stopOpacity="1" />
              <stop offset="100%" stopColor="#3b82f6" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="flightPath2" x1="0%" y1="100%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#6366f1" stopOpacity="0" />
              <stop offset="50%" stopColor="#6366f1" stopOpacity="1" />
              <stop offset="100%" stopColor="#6366f1" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="flightPath3" x1="100%" y1="100%" x2="0%" y2="0%">
              <stop offset="0%" stopColor="#0ea5e9" stopOpacity="0" />
              <stop offset="50%" stopColor="#0ea5e9" stopOpacity="1" />
              <stop offset="100%" stopColor="#0ea5e9" stopOpacity="0" />
            </linearGradient>
          </defs>
          
          {/* Grid lines */}
          <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
            <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#1e293b" strokeWidth="1" />
          </pattern>
          <rect width="100%" height="100%" fill="url(#grid)" />

          {/* Curved Flight Paths */}
          <path d="M-100,300 Q400,100 900,400 T2000,200" fill="none" stroke="url(#flightPath)" strokeWidth="2" strokeDasharray="8 8" />
          <path d="M-100,800 Q500,900 1000,600 T2000,400" fill="none" stroke="url(#flightPath2)" strokeWidth="3" strokeDasharray="12 12" />
          <path d="M2000,800 Q1500,900 1000,500 T-100,200" fill="none" stroke="url(#flightPath3)" strokeWidth="1.5" strokeDasharray="6 6" />
          
          {/* Nodes/Waypoints */}
          <circle cx="20%" cy="30%" r="4" fill="#3b82f6" className="animate-pulse" />
          <circle cx="50%" cy="60%" r="6" fill="#6366f1" className="animate-pulse" style={{ animationDelay: '1s' }} />
          <circle cx="80%" cy="40%" r="5" fill="#0ea5e9" className="animate-pulse" style={{ animationDelay: '2s' }} />
          <circle cx="30%" cy="70%" r="3" fill="#8b5cf6" className="animate-pulse" style={{ animationDelay: '0.5s' }} />
        </svg>

        {/* Floating Planes */}
        <motion.div 
          animate={{ x: ['-10vw', '110vw'], y: ['20vh', '10vh'] }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="absolute top-1/4 left-0 text-blue-500/30"
        >
          <Plane className="w-12 h-12 transform rotate-45" />
        </motion.div>
        <motion.div 
          animate={{ x: ['110vw', '-10vw'], y: ['60vh', '80vh'] }}
          transition={{ duration: 25, repeat: Infinity, ease: "linear", delay: 5 }}
          className="absolute top-2/3 right-0 text-indigo-500/30"
        >
          <Plane className="w-16 h-16 transform -rotate-[135deg]" />
        </motion.div>
        
        {/* Glow effects */}
        <div className="absolute -top-24 -left-24 w-96 h-96 rounded-full bg-blue-900/40 blur-[100px]"></div>
        <div className="absolute top-1/2 -right-24 w-96 h-96 rounded-full bg-indigo-900/40 blur-[100px]"></div>
      </div>

      <div className="sm:mx-auto sm:w-full sm:max-w-md relative z-10">
        <div className="flex justify-center">
          <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-2xl flex items-center justify-center shadow-lg shadow-blue-900/50 border border-blue-400/30">
            <Plane className="w-8 h-8 text-white transform rotate-45" />
          </div>
        </div>
        <h2 className="mt-6 text-center text-3xl font-extrabold text-white tracking-tight">
          AeroCargo
        </h2>
        <p className="mt-2 text-center text-sm text-blue-200">
          Next-generation cargo aviation platform
        </p>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md relative z-10">
        <div className="bg-white/10 backdrop-blur-xl py-8 px-4 shadow-2xl sm:rounded-3xl sm:px-10 border border-white/20">
          
          {/* Login Method Toggle */}
          <div className="flex p-1 bg-slate-900/50 rounded-xl mb-8 border border-white/10">
            <button
              onClick={() => setLoginMethod('email')}
              className={`flex-1 py-2.5 text-sm font-medium rounded-lg transition-all duration-200 ${
                loginMethod === 'email' 
                  ? 'bg-blue-600 text-white shadow-md' 
                  : 'text-slate-300 hover:text-white hover:bg-white/5'
              }`}
            >
              Email & Password
            </button>
            <button
              onClick={() => setLoginMethod('super_phrase')}
              className={`flex-1 py-2.5 text-sm font-medium rounded-lg transition-all duration-200 ${
                loginMethod === 'super_phrase' 
                  ? 'bg-indigo-600 text-white shadow-md' 
                  : 'text-slate-300 hover:text-white hover:bg-white/5'
              }`}
            >
              Super Phrase
            </button>
          </div>

          <form className="space-y-6" onSubmit={handleLogin}>
            <AnimatePresence mode="wait">
              {loginMethod === 'email' ? (
                <motion.div
                  key="email"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  transition={{ duration: 0.2 }}
                  className="space-y-6"
                >
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-blue-100">
                      Email address
                    </label>
                    <div className="mt-1.5 relative rounded-md shadow-sm">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <Mail className="h-5 w-5 text-blue-300" />
                      </div>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="block w-full pl-10 sm:text-sm border-white/20 rounded-xl focus:ring-blue-500 focus:border-blue-500 bg-slate-900/50 text-white py-3 placeholder-slate-400"
                        placeholder="you@company.com"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="password" className="block text-sm font-medium text-blue-100">
                      Password
                    </label>
                    <div className="mt-1.5 relative rounded-md shadow-sm">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <Lock className="h-5 w-5 text-blue-300" />
                      </div>
                      <input
                        id="password"
                        name="password"
                        type="password"
                        autoComplete="current-password"
                        required
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="block w-full pl-10 sm:text-sm border-white/20 rounded-xl focus:ring-blue-500 focus:border-blue-500 bg-slate-900/50 text-white py-3 placeholder-slate-400"
                        placeholder="••••••••"
                      />
                    </div>
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center">
                      <input
                        id="remember-me"
                        name="remember-me"
                        type="checkbox"
                        className="h-4 w-4 text-blue-500 focus:ring-blue-500 border-white/20 rounded bg-slate-900/50"
                      />
                      <label htmlFor="remember-me" className="ml-2 block text-sm text-blue-100">
                        Remember me
                      </label>
                    </div>

                    <div className="text-sm">
                      <a href="#" className="font-medium text-blue-400 hover:text-blue-300 transition-colors">
                        Forgot password?
                      </a>
                    </div>
                  </div>
                  
                  <div className="p-3 bg-blue-900/30 border border-blue-500/30 rounded-lg text-xs text-blue-200 text-center">
                    Demo credentials have been pre-filled for your convenience.
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  key="super_phrase"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.2 }}
                  className="space-y-6"
                >
                  <div className="bg-indigo-900/40 border border-indigo-500/30 rounded-2xl p-5 mb-6 backdrop-blur-sm">
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <h4 className="text-sm font-bold text-indigo-100 flex items-center">
                          <Key className="w-4 h-4 mr-1.5 text-indigo-400" />
                          Your Daily Super Phrase
                        </h4>
                        <p className="text-xs text-indigo-300 mt-1">
                          Generated via mobile app. Valid for {getTimeRemaining()}.
                        </p>
                      </div>
                      <button 
                        type="button"
                        onClick={generateNewPhrase}
                        className="p-1.5 text-indigo-400 hover:bg-indigo-800/50 rounded-md transition-colors"
                        title="Generate new phrase (for demo)"
                      >
                        <RefreshCw className="w-4 h-4" />
                      </button>
                    </div>
                    
                    <div className="flex items-center space-x-4">
                      <div className="flex-1 bg-slate-900/80 border border-indigo-500/30 rounded-xl p-3 flex items-center justify-between">
                        <span className="font-mono text-sm font-bold text-indigo-100 tracking-wider">
                          {generatedPhrase}
                        </span>
                        <button 
                          type="button"
                          onClick={handleCopyPhrase}
                          className="text-indigo-400 hover:text-indigo-300 transition-colors"
                        >
                          {copied ? <CheckCircle2 className="w-5 h-5 text-emerald-400" /> : <Copy className="w-5 h-5" />}
                        </button>
                      </div>
                      <div className="bg-white p-2 rounded-xl border border-indigo-200 shadow-sm shrink-0">
                        <QRCodeSVG value={generatedPhrase} size={64} level="L" />
                      </div>
                    </div>
                    <p className="text-[10px] text-indigo-300 mt-3 text-center">
                      Scan QR with mobile app to auto-fill, or copy manually.
                    </p>
                  </div>

                  <div>
                    <label htmlFor="superPhrase" className="block text-sm font-medium text-indigo-100">
                      Enter Super Phrase
                    </label>
                    <div className="mt-1.5 relative rounded-md shadow-sm">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <Key className="h-5 w-5 text-indigo-300" />
                      </div>
                      <input
                        id="superPhrase"
                        name="superPhrase"
                        type="text"
                        required
                        value={superPhrase}
                        onChange={(e) => setSuperPhrase(e.target.value)}
                        className="block w-full pl-10 sm:text-sm border-white/20 rounded-xl focus:ring-indigo-500 focus:border-indigo-500 bg-slate-900/50 text-white py-3 font-mono tracking-wider placeholder-slate-500"
                        placeholder="alpha-bravo-charlie-delta"
                      />
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            <div>
              <button
                type="submit"
                disabled={isLoading}
                className={`w-full flex justify-center py-3.5 px-4 border border-transparent rounded-xl shadow-lg text-sm font-bold text-white ${
                  loginMethod === 'email' ? 'bg-blue-600 hover:bg-blue-500 focus:ring-blue-500 shadow-blue-900/50' : 'bg-indigo-600 hover:bg-indigo-500 focus:ring-indigo-500 shadow-indigo-900/50'
                } focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-900 transition-all duration-200 ${isLoading ? 'opacity-75 cursor-not-allowed' : ''}`}
              >
                {isLoading ? (
                  <RefreshCw className="w-5 h-5 animate-spin" />
                ) : (
                  <>
                    Access Terminal <ArrowRight className="ml-2 w-4 h-4" />
                  </>
                )}
              </button>
            </div>
          </form>
          
          <div className="mt-8">
            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-white/10" />
              </div>
              <div className="relative flex justify-center text-xs">
                <span className="px-3 bg-transparent text-slate-400 backdrop-blur-xl">
                  Secure Enterprise Access
                </span>
              </div>
            </div>
          </div>
          
        </div>
      </div>
    </div>
  );
}
