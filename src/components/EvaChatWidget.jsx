import React, { useState, useEffect } from 'react';
import { 
  Bot, X, Send, MessageSquare, ChevronUp
} from 'lucide-react';

export default function EvaChatWidget({ externalOpenTrigger }) {
  // Open welcome card on desktop, keep collapsed on mobile/tablet so it doesn't cover the UI
  const [isOpen, setIsOpen] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth >= 1024 : false
  );
  const [isChatExpanded, setIsChatExpanded] = useState(false);
  const [messages, setMessages] = useState([
    { from: 'eva', text: 'Namaskar! I am EVA, your Raju Tours & Travels assistant at CBS Kolhapur. Ask me about Konduskar, VRL, Sanjay, Travel Insurance, or 0% EMI!' }
  ]);
  const [inputText, setInputText] = useState('');

  useEffect(() => {
    if (externalOpenTrigger > 0) {
      setIsOpen(true);
      setIsChatExpanded(true);
    }
  }, [externalOpenTrigger]);

  const quickPrompts = [
    'Kolhapur to Pune bus timings',
    'Travel Insurance plans',
    'CBS Agency office address',
    '0% No-Cost EMI details'
  ];

  const handleSend = (textToSend) => {
    const query = textToSend || inputText;
    if (!query.trim()) return;

    const userMsg = { from: 'user', text: query };
    setMessages(prev => [...prev, userMsg]);
    setInputText('');
    setIsChatExpanded(true);

    setTimeout(() => {
      let reply = 'You can book Konduskar, VRL, Sanjay, Paulo, MSRTC buses and instant Travel Insurance directly through Raju Tours & Travels at CBS Kolhapur!';
      const q = query.toLowerCase();

      if (q.includes('pune') || q.includes('timing')) {
        reply = 'We have daily CBS Kolhapur → Pune departures: MSRTC Shivneri (07:30 AM, ₹550), Sanjay Travels (09:00 PM, ₹650), Konduskar Volvo (10:30 PM, ₹850), and VRL Travels (11:15 PM, ₹900)!';
      } else if (q.includes('insur') || q.includes('medical') || q.includes('cover')) {
        reply = 'Raju Tours & Travels offers instant Travel Insurance starting at ₹49 for Domestic Bus/Flight trips (₹5 Lakh cover) and Worldwide Cashless Medical Insurance up to $500,000. Tap the "Insurance" tab to calculate your policy!';
      } else if (q.includes('cbs') || q.includes('office') || q.includes('address')) {
        reply = 'Raju Tours & Travels counter is at Shop No. 4 & 5, Mahalaxmi Chambers, opposite Central Bus Stand (CBS), Station Road, Kolhapur. Call 0231-2651234!';
      } else if (q.includes('emi') || q.includes('cost')) {
        reply = 'We offer 0% No-Cost EMI on HDFC, ICICI, SBI, Axis Bank, and Bajaj Finserv EMI Card across 3, 6, or 12 months with zero interest!';
      } else if (q.includes('ambabai') || q.includes('temple') || q.includes('darshan')) {
        reply = 'You can book the Shri Ambabai Mahalaxmi Temple VIP Darshan pass under the "Activities" tab for ₹499!';
      }

      setMessages(prev => [...prev, { from: 'eva', text: reply }]);
    }, 500);
  };

  if (!isOpen) {
    return (
      <button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-20 md:bottom-6 right-4 sm:right-6 z-40 px-3.5 py-3 bg-gradient-to-r from-[#0066cc] to-[#1688f2] text-white rounded-full shadow-2xl hover:scale-105 transition-all flex items-center gap-2 border-2 border-white cursor-pointer"
      >
        <Bot className="w-5 h-5" />
        <span className="font-extrabold text-xs pr-0.5">Ask EVA</span>
      </button>
    );
  }

  return (
    <div className="fixed bottom-20 md:bottom-6 right-3 sm:right-6 z-50 w-[calc(100vw-1.5rem)] max-w-[360px] animate-in slide-in-from-bottom-5 duration-300">
      
      {!isChatExpanded ? (
        <div className="bg-white/95 backdrop-blur-md rounded-3xl p-5 sm:p-6 shadow-2xl border border-sky-100 relative overflow-hidden ring-1 ring-black/5">
          <div className="absolute -top-12 -right-12 w-32 h-32 bg-sky-200/50 rounded-full blur-2xl pointer-events-none" />

          <button
            onClick={() => setIsOpen(false)}
            aria-label="Close EVA"
            className="absolute top-3.5 right-3.5 w-7 h-7 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-500 hover:text-slate-800 flex items-center justify-center transition cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>

          <div className="flex flex-col items-center text-center">
            <div className="w-14 h-14 rounded-full bg-gradient-to-b from-[#e1f0ff] to-[#c7e3ff] border-2 border-[#1688f2]/30 flex items-center justify-center text-[#1688f2] shadow-inner mb-2.5">
              <Bot className="w-8 h-8" />
            </div>

            <span className="text-xs font-semibold text-slate-500">Hi, I am</span>
            <h3 className="text-2xl sm:text-3xl font-black text-[#0066cc] tracking-tight -mt-0.5">
              EVA
            </h3>

            <p className="text-xs font-bold text-slate-800 mt-1">
              Your intelligent AI travel companion.
            </p>
            <p className="text-[11px] text-slate-500 mt-0.5">
              Ask about CBS Kolhapur buses, trains, flights & 0% EMI.
            </p>

            <div className="flex flex-wrap gap-1.5 justify-center mt-3.5">
              {quickPrompts.slice(0, 2).map((p, i) => (
                <button
                  key={i}
                  onClick={() => handleSend(p)}
                  className="px-2.5 py-1 rounded-full bg-sky-50 hover:bg-sky-100 border border-sky-200 text-[10px] font-bold text-[#0066cc] transition cursor-pointer"
                >
                  {p}
                </button>
              ))}
            </div>

            <button
              onClick={() => setIsChatExpanded(true)}
              className="mt-3.5 w-full py-2.5 rounded-xl bg-[#1688f2] hover:bg-[#0066cc] text-white font-extrabold text-xs shadow-md transition flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <MessageSquare className="w-3.5 h-3.5" />
              <span>Chat with EVA</span>
            </button>
          </div>
        </div>
      ) : (
        <div className="bg-white rounded-3xl shadow-2xl border border-slate-200 overflow-hidden flex flex-col h-[70vh] max-h-[460px]">
          {/* Header */}
          <div className="bg-gradient-to-r from-[#0066cc] to-[#1688f2] text-white p-3.5 sm:p-4 flex items-center justify-between shrink-0">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-full bg-white/20 flex items-center justify-center text-white font-bold">
                <Bot className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-extrabold text-sm leading-tight">EVA Travel AI</h4>
                <span className="text-[10px] text-emerald-300 font-bold flex items-center gap-1">
                  ● Online • Raju Tours & Travels
                </span>
              </div>
            </div>

            <div className="flex items-center gap-1">
              <button
                onClick={() => setIsChatExpanded(false)}
                className="p-1.5 rounded-lg hover:bg-white/10 text-white/80 hover:text-white cursor-pointer"
              >
                <ChevronUp className="w-4 h-4" />
              </button>
              <button
                onClick={() => setIsOpen(false)}
                className="p-1.5 rounded-lg hover:bg-white/10 text-white/80 hover:text-white cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Messages Body */}
          <div className="p-3.5 sm:p-4 flex-1 overflow-y-auto space-y-3 bg-slate-50 text-xs">
            {messages.map((m, i) => (
              <div
                key={i}
                className={`flex ${m.from === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`p-3 rounded-2xl max-w-[85%] leading-relaxed ${
                    m.from === 'user'
                      ? 'bg-[#0066cc] text-white rounded-br-xs font-semibold'
                      : 'bg-white text-slate-800 border border-slate-200 rounded-bl-xs shadow-xs'
                  }`}
                >
                  {m.text}
                </div>
              </div>
            ))}
          </div>

          {/* Quick suggestions */}
          <div className="p-2 bg-white border-t border-slate-100 flex gap-1.5 overflow-x-auto no-scrollbar shrink-0">
            {quickPrompts.map((p, i) => (
              <button
                key={i}
                onClick={() => handleSend(p)}
                className="px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 text-[10px] font-bold text-slate-600 whitespace-nowrap cursor-pointer"
              >
                {p}
              </button>
            ))}
          </div>

          {/* Input Bar */}
          <div className="p-3 bg-white border-t border-slate-100 flex items-center gap-2 shrink-0">
            <input
              type="text"
              placeholder="Ask about buses, timings, fares..."
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              className="flex-1 px-3 py-2 rounded-xl border border-slate-200 text-xs text-slate-900 focus:outline-hidden focus:border-[#0066cc]"
            />
            <button
              onClick={() => handleSend()}
              className="p-2.5 rounded-xl bg-[#0066cc] hover:bg-[#1688f2] text-white transition cursor-pointer"
            >
              <Send className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
