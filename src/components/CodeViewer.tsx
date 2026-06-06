import React, { useState } from 'react';
import { Copy, Check, FileCode, Terminal, Download, FileText } from 'lucide-react';
import {
  CODE_OPTIMIZATION_V4,
  CODE_EXECUTION_OPTIMIZER,
  CODE_SOLANA_HFT,
  BASH_DEPLOY_SCRIPT
} from '../data';

interface CodeFile {
  name: string;
  type: 'python' | 'bash';
  code: string;
  description: string;
}

export default function CodeViewer() {
  const [activeTab, setActiveTab] = useState(0);
  const [copied, setCopied] = useState(false);

  const files: CodeFile[] = [
    {
      name: 'denaro_v4_optimized.py',
      type: 'python',
      code: CODE_OPTIMIZATION_V4,
      description: 'Il modulo core quantitativo parallelo con WebSockets (ccxt.pro) e NumPy.'
    },
    {
      name: 'execution_optimizer.py',
      type: 'python',
      code: CODE_EXECUTION_OPTIMIZER,
      description: 'Piazzatore di ordini limite asincroni via aiohttp per azzerare lo slippage.'
    },
    {
      name: 'solana_hft_executor.py',
      type: 'python',
      code: CODE_SOLANA_HFT,
      description: 'Copy-Trader basato su Stream Solana gRPC Geyser e bundle di transazione Jito.'
    },
    {
      name: 'deploy_stella_quantum.sh',
      type: 'bash',
      code: BASH_DEPLOY_SCRIPT,
      description: 'Script Bash automatico per fermare i bot lenti, installare le dipendenze e avviare Stella.'
    }
  ];

  const handleCopy = () => {
    navigator.clipboard.writeText(files[activeTab].code);
    setCopied(true);
    setTimeout(() => {
      setCopied(false);
    }, 2000);
  };

  return (
    <div className="glass rounded-xl overflow-hidden border border-white/10 flex flex-col justify-between shadow-lg">
      {/* Code Header with Tabs */}
      <div className="bg-black/95 px-4 pt-3.5 pb-0 border-b border-white/10 flex flex-col gap-2">
        <div className="flex justify-between items-center">
          <span className="text-white/60 font-mono text-[11px] uppercase tracking-widest flex items-center gap-2">
            <FileCode className="w-4 h-4 text-[#10b981] active-green" /> Files di Algoritmi Ottimizzati (Branch: optimization-v2)
          </span>
          <span className="bg-[#10b981]/10 text-[#10b981] border border-[#10b981]/20 px-2.5 py-0.5 rounded-full text-[9px] font-mono uppercase tracking-wider font-semibold">
            Prod-Ready Python 3.10+
          </span>
        </div>

        {/* Tab Strip */}
        <div className="flex overflow-x-auto gap-1 scrollbar-none pt-2.5">
          {files.map((file, idx) => (
            <button
              key={idx}
              onClick={() => setActiveTab(idx)}
              className={`px-3 py-2 text-xs font-mono rounded-t-lg transition-all flex items-center gap-1.5 shrink-0 border-t ${
                activeTab === idx
                  ? 'bg-white/5 text-[#10b981] border-t-[#10b981] font-semibold'
                  : 'bg-transparent hover:bg-white/5 text-white/40 border-t-transparent'
              }`}
            >
              {file.type === 'python' ? <FileCode className="w-3.5 h-3.5 text-white/60" /> : <Terminal className="w-3.5 h-3.5 text-white/60" />}
              {file.name}
            </button>
          ))}
        </div>
      </div>

      {/* Description Bar */}
      <div className="bg-[#080808] p-3.5 border-b border-white/10 flex justify-between items-center text-xs text-white/50">
        <div className="flex items-center gap-2 font-sans font-light">
          <FileText className="w-4 h-4 text-white/30 shrink-0" />
          <span>{files[activeTab].description}</span>
        </div>
        <button
          onClick={handleCopy}
          className="bg-white/5 hover:bg-white/10 text-white/80 hover:text-white px-3 py-1.5 rounded-md border border-white/10 flex items-center gap-1.5 transition-all text-xs font-mono"
        >
          {copied ? (
            <>
              <Check className="w-3.5 h-3.5 text-[#10b981]" /> <span className="text-[#10b981] font-bold">Copiato</span>
            </>
          ) : (
            <>
              <Copy className="w-3.5 h-3.5 text-white/40" /> Copia Codice
            </>
          )}
        </button>
      </div>

      {/* Code Block Container */}
      <div className="grow bg-black p-4 font-mono text-[11px] leading-relaxed relative max-h-[380px] overflow-y-auto text-white/70 scrollbar-thin">
        <pre className="leading-relaxed font-sans block whitespace-pre overflow-x-auto selection:bg-[#10b981]/20 selection:text-white">
          <code className="block font-mono text-zinc-300">
            {files[activeTab].code}
          </code>
        </pre>
      </div>

      {/* Footer Info */}
      <div className="bg-[#080808] p-3 border-t border-white/5 flex justify-between items-center text-[10px] text-white/40 font-mono">
        <span>Pronto per il deploy asincrono sul server Zabbix Stella</span>
        <span>Branch: optimization-v2</span>
      </div>
    </div>
  );
}
