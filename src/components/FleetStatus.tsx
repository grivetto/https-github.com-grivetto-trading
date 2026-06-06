import React, { useState } from 'react';
import { BotStatus, Balance } from '../types';
import { ShieldAlert, Server, Coins, Zap, RefreshCw, Cpu, Activity, Play, Pause, AlertTriangle } from 'lucide-react';

interface FleetStatusProps {
  bots: BotStatus[];
  balances: Balance[];
  onToggleBot: (id: string) => void;
}

export default function FleetStatus({ bots, balances, onToggleBot }: FleetStatusProps) {
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [fakeDelay, setFakeDelay] = useState(4); // ms

  const handleManualRefresh = () => {
    setIsRefreshing(true);
    setTimeout(() => {
      setIsRefreshing(false);
      setFakeDelay(Math.floor(Math.random() * 3) + 3);
    }, 800);
  };

  const totalBalanceEur = balances.reduce((sum, item) => sum + item.valueEur, 0);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* Balances Card */}
      <div className="lg:col-span-1 glass rounded-xl p-6 relative overflow-hidden flex flex-col justify-between border border-white/10">
        <div className="absolute top-0 right-0 p-8 opacity-5">
          <Coins className="w-40 h-40 text-[#10b981] rotate-12" />
        </div>
        <div>
          <div className="flex justify-between items-center mb-5">
            <span className="text-white/60 font-mono text-xs uppercase tracking-widest flex items-center gap-2">
              <Coins className="w-4 h-4 text-[#10b981]" /> Capitale di Sergio
            </span>
            <span className="bg-[#10b981]/10 text-[#10b981] font-mono text-[10px] px-2 py-0.5 rounded border border-[#10b981]/20 uppercase tracking-wider font-semibold">
              Prop Funds
            </span>
          </div>
          <div className="mb-6">
            <div className="text-4xl font-serif font-light text-white tracking-tight">
              €{totalBalanceEur.toFixed(2)}
            </div>
            <p className="text-white/40 text-xs mt-1">Valutazione totale convertita in tempo reale</p>
          </div>

          <div className="space-y-3">
            {balances.map((bal, idx) => (
              <div key={idx} className="flex justify-between items-center p-3 bg-white/5 rounded-lg border border-white/5 hover:border-white/10 transition-colors">
                <div>
                  <div className="text-[10px] uppercase tracking-wider font-mono text-white/40">{bal.platform}</div>
                  <div className="text-white/90 text-sm font-medium mt-0.5">
                    {bal.amount} {bal.asset}
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-[10px] uppercase tracking-wider text-white/40 font-mono">Valore</div>
                  <div className="text-white/80 font-mono text-sm">
                    {bal.unit === 'SOL' ? `~${bal.amount} SOL` : `€${bal.valueEur.toFixed(2)}`}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-6 pt-4 border-t border-white/5 flex items-center gap-2.5 text-xs text-white/40 font-light">
          <ShieldAlert className="w-4 h-4 text-[#10b981]" />
          <span>Fondi protetti da Trailing Limits & Stop-Loss</span>
        </div>
      </div>

      {/* Fleet Bots Card */}
      <div className="lg:col-span-2 glass rounded-xl p-6 flex flex-col justify-between border border-white/10">
        <div>
          <div className="flex justify-between items-center mb-5">
            <div className="flex items-center gap-2">
              <Server className="w-4 h-4 text-indigo-400" />
              <h3 className="serif text-lg font-light italic tracking-wide text-white/90">
                Topologia della Flotta Quantitativa (Stella Fleet)
              </h3>
            </div>
            <button
              onClick={handleManualRefresh}
              disabled={isRefreshing}
              className={`p-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-white/60 border border-white/10 transition-all ${
                isRefreshing ? 'animate-spin' : ''
              }`}
              title="Aggiorna Status Flotta"
            >
              <RefreshCw className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {bots.map((bot) => (
              <div
                key={bot.id}
                className="p-4 bg-white/5 border border-white/5 rounded-lg hover:border-white/10 transition-all flex flex-col justify-between group"
              >
                <div className="flex justify-between items-start mb-2.5">
                  <div>
                    <h4 className="text-sm font-semibold text-white/90 group-hover:text-[#10b981] transition-colors">
                      {bot.name}
                    </h4>
                    <span className="text-[10px] font-mono bg-white/5 text-white/50 border border-white/10 px-1.5 py-0.5 rounded mt-1 inline-block">
                      {bot.apiType}
                    </span>
                  </div>
                  <span
                    className={`h-2.5 w-2.5 rounded-full ring-4 ${
                      bot.status === 'active'
                        ? 'bg-[#10b981] ring-[#10b981]/10 shadow-[0_0_8px_#10b981]'
                        : bot.status === 'paused'
                        ? 'bg-amber-400 ring-amber-400/10'
                        : 'bg-rose-500 ring-rose-500/10'
                    }`}
                  />
                </div>

                <div className="grid grid-cols-3 gap-2 py-2.5 text-center text-white/40 border-t border-b border-white/5 my-2.5">
                  <div>
                    <div className="text-[9px] uppercase tracking-widest font-mono">Ping</div>
                    <div className="text-xs text-white/80 font-mono mt-0.5">{bot.ping} ms</div>
                  </div>
                  <div>
                    <div className="text-[9px] uppercase tracking-widest font-mono">Latenza</div>
                    <div className="text-xs text-indigo-400 font-mono mt-0.5">{bot.latency} ms</div>
                  </div>
                  <div>
                    <div className="text-[9px] uppercase tracking-widest font-mono">Ordini</div>
                    <div className="text-xs text-white/80 font-mono mt-0.5">{bot.ordersCount}</div>
                  </div>
                </div>

                <div className="flex justify-between items-center mt-1">
                  <div className="flex items-center gap-1.5">
                    <Activity className={`w-3.5 h-3.5 text-[#10b981] ${bot.status === 'active' ? 'animate-pulse' : ''}`} />
                    <span className="text-xs text-[#10b981] font-mono font-medium">+{bot.profitEquivalent.toFixed(2)} €</span>
                  </div>
                  <button
                    onClick={() => onToggleBot(bot.id)}
                    className={`flex items-center gap-1 px-2.5 py-1 rounded text-[11px] font-mono border transition-all ${
                      bot.status === 'active'
                        ? 'bg-amber-500/10 hover:bg-amber-500/20 text-amber-300 border-amber-500/20'
                        : 'bg-[#10b981]/10 hover:bg-[#10b981]/20 text-[#10b981] border-[#10b981]/20'
                    }`}
                  >
                    {bot.status === 'active' ? (
                      <>
                        <Pause className="w-3 h-3" /> Pausa
                      </>
                    ) : (
                      <>
                        <Play className="w-3 h-3" /> Avvia
                      </>
                    )}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-5 pt-3.5 border-t border-white/5 flex justify-between items-center text-xs text-white/40 font-light">
          <div className="flex items-center gap-2">
            <Cpu className="w-3.5 h-3.5 text-indigo-400" />
            <span>Branch attivo: <strong className="font-mono text-indigo-400">optimization-v2</strong></span>
          </div>
          <span className="text-[10px] font-mono bg-white/5 px-2 py-0.5 rounded border border-white/10 text-white/60">
            Node Jito: Frankfurt Proxy-02
          </span>
        </div>
      </div>
    </div>
  );
}
