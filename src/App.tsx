import React, { useState } from 'react';
import { INITIAL_BOTS, INITIAL_BALANCES } from './data';
import { BotStatus, Balance } from './types';
import FleetStatus from './components/FleetStatus';
import AnalysisDoc from './components/AnalysisDoc';
import Backtester from './components/Backtester';
import CodeViewer from './components/CodeViewer';
import { ShieldCheck, HardDrive, Cpu, ExternalLink, Mail, Clock, ShieldAlert, Zap, Send } from 'lucide-react';

export default function App() {
  const [bots, setBots] = useState<BotStatus[]>(INITIAL_BOTS);
  const [balances, setBalances] = useState<Balance[]>(INITIAL_BALANCES);
  const [telegramLogs, setTelegramLogs] = useState<string[]>([
    "🚀 Stella Quantum Fleet Online | Latenza media: 12ms",
    "📈 Profitto cumulativo odierno: +49.80 €",
    "🔔 Monitoraggio Zabbix attivo per tutti i nodi di calcolo"
  ]);
  const [newLog, setNewLog] = useState('');

  const handleToggleBot = (id: string) => {
    setBots((prev) =>
      prev.map((bot) => {
        if (bot.id === id) {
          const newStatus = bot.status === 'active' ? 'paused' : 'active';
          return {
            ...bot,
            status: newStatus,
            latency: newStatus === 'active' ? Math.floor(Math.random() * 15) + 10 : 0
          };
        }
        return bot;
      })
    );
  };

  const handleAddTelegramLog = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newLog.trim()) return;
    setTelegramLogs((prev) => [newLog, ...prev]);
    setNewLog('');
  };

  return (
    <div className="min-h-screen bg-[#050505] text-[#e5e5e5] flex flex-col font-sans">
      {/* Top Ribbon for Sergio Context */}
      <div className="bg-[#080808] border-b border-white/10 px-6 py-2.5 flex flex-wrap justify-between items-center gap-4 text-xs font-mono">
        <div className="flex items-center gap-4">
          <span className="text-white/60 flex items-center gap-2 shrink-0">
            <span className="h-2 w-2 rounded-full bg-[#10b981] shadow-[0_0_8px_#10b981] animate-pulse"></span>
            Stella Quant Agent
          </span>
          <span className="hidden md:inline text-white/20">|</span>
          <span className="hidden md:inline text-white/50">
            Server: <strong className="text-indigo-400 font-mono">Aruba Cloud Rome-1 (Frankfurt Jito Proxy)</strong>
          </span>
        </div>
        <div className="flex items-center gap-4 text-white/50">
          <span className="flex items-center gap-1 font-mono">
            <Clock className="w-3.5 h-3.5 text-indigo-400" /> 22:34 Rome Time
          </span>
          <span className="hidden md:inline text-white/20">|</span>
          <span className="flex items-center gap-1 text-white/70 font-mono">
            <Mail className="w-3.5 h-3.5 text-indigo-400" /> sergio@grivetto.eu
          </span>
        </div>
      </div>

      {/* Main Terminal Shell Container */}
      <main className="grow max-w-7xl w-full mx-auto p-4 md:p-6 space-y-6">
        {/* Terminal Title Banner */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4 glass p-6 rounded-xl border border-white/10 relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-indigo-500/30 to-transparent"></div>
          <div>
            <div className="flex items-center gap-2 mb-1.5">
              <span className="serif text-xs uppercase tracking-widest text-[#10b981] font-bold active-green">
                ΑΩ Alpha Omega Fleet
              </span>
              <span className="text-white/30 text-[10px] font-mono">v4.2.0-STABLE</span>
            </div>
            <h1 className="serif text-3xl md:text-4xl font-light italic text-white tracking-tight flex items-center gap-3">
              Stella Quantum Trading Terminal <span className="text-[11px] font-mono not-italic px-2 py-0.5 border border-white/10 bg-white/5 rounded text-white/60">Node 01</span>
            </h1>
            <p className="text-sm text-white/40 font-light mt-1">
              Refactoring Alpha-Omega kernel for sub-millisecond execution. Backtester, optimizer, and status visualization.
            </p>
          </div>
          <div className="flex gap-2.5 shrink-0">
            <a
              href="https://github.com/grivetto/alpha-omega-trading"
              target="_blank"
              rel="noreferrer"
              className="px-3.5 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-white/80 font-medium text-xs flex items-center gap-1.5 transition-all border border-white/10"
            >
              Github Repo <ExternalLink className="w-3 h-3 text-white/50" />
            </a>
            <span className="bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 font-mono text-xs px-2.5 py-1.5 rounded-lg flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-emerald-400" /> Secure Jito Core
            </span>
          </div>
        </div>

        {/* SECTION 1: Fleet status & Balances */}
        <FleetStatus bots={bots} balances={balances} onToggleBot={handleToggleBot} />

        {/* SECTION 2: Interactive Backtester / Performance Lab */}
        <section className="space-y-3.5">
          <div className="flex items-center gap-2.5">
            <span className="bg-[#10b981] w-1 h-4 shadow-[0_0_8px_#10b981]"></span>
            <h2 className="serif text-lg font-light tracking-wide text-white/90 italic">
              Ambiente di Test & Simulazione Prestazioni
            </h2>
          </div>
          <Backtester />
        </section>

        {/* SECTION 3 & 4: Code Viewer & Architectural Docs */}
        <div className="grid grid-cols-1 xl:grid-cols-5 gap-6">
          {/* Documentation Block */}
          <div className="xl:col-span-2">
            <AnalysisDoc />
          </div>

          {/* Embedded Code block */}
          <div className="xl:col-span-3 flex flex-col">
            <CodeViewer />
          </div>
        </div>

        {/* Section 5: Real-time Notification Logs Sim */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 bg-[#080808] border border-white/10 rounded-xl p-5 shadow-lg relative overflow-hidden">
          <div className="lg:col-span-1">
            <h3 className="serif text-md text-white/90 font-light flex items-center gap-2 mb-2">
              <Send className="w-4 h-4 text-[#10b981]" /> Telegram Channel Log di Stella
            </h3>
            <p className="text-xs text-white/40 font-light leading-relaxed mb-4">
              I canali automatizzati notificano Sergio su Telegram non appena un profitto viene generato o un parametro viene ottimizzato da Stella.
            </p>
            <form onSubmit={handleAddTelegramLog} className="flex gap-2">
              <input
                type="text"
                placeholder="Invia un messaggio di test..."
                value={newLog}
                onChange={(e) => setNewLog(e.target.value)}
                className="grow bg-black border border-white/10 rounded px-2.5 py-1.5 text-xs text-white/80 placeholder-white/20 focus:outline-none focus:border-white/30 font-mono"
              />
              <button
                type="submit"
                className="bg-white hover:bg-[#10b981] hover:text-black text-black font-semibold text-[11px] px-3.5 rounded transition uppercase tracking-wider"
              >
                Invia
              </button>
            </form>
          </div>
          <div className="lg:col-span-2 bg-[#050505] p-3.5 rounded-lg border border-white/10 max-h-[120px] overflow-y-auto font-mono text-xs text-white/60 space-y-2 scrollbar-thin">
            {telegramLogs.map((log, index) => (
              <div key={index} className="flex gap-2 items-start">
                <span className="text-emerald-400 shrink-0 select-none font-bold">💬</span>
                <span>{log}</span>
              </div>
            ))}
          </div>
        </div>
      </main>

      {/* Footer copyright */}
      <footer className="bg-[#050505] border-t border-white/5 py-8 text-center text-xs text-white/30 font-mono">
        <p>© 2026 Alpha-Omega Trading Company · Stella Quantum Core 4.2 · Sergio Grivetto</p>
      </footer>
    </div>
  );
}
