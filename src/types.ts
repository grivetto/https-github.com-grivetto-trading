export interface BotStatus {
  id: string;
  name: string;
  type: 'solana-copy' | 'flash-loan' | 'sentiment-scalp' | 'grid-bot' | 'rsi-reversion';
  status: 'active' | 'paused' | 'error';
  ping: number;
  apiType: 'gRPC Geyser' | 'Web3 WebSockets' | 'CCXT Pro' | 'REST Polling';
  latency: number;
  ordersCount: number;
  profitEquivalent: number;
}

export interface Balance {
  asset: string;
  platform: string;
  amount: number;
  valueEur: number;
  unit: string;
}

export interface Trade {
  id: string;
  timestamp: string;
  pair: string;
  type: 'BUY' | 'SELL';
  price: number;
  amount: number;
  originalExecutionTime: number; // millisecondi
  optimizedExecutionTime: number; // millisecondi
  originalSlippage: number; // percento
  optimizedSlippage: number; // percento
  profitOriginal: number;
  profitOptimized: number;
}

export interface SimulationMetrics {
  originalProfit: number;
  optimizedProfit: number;
  originalAverageLatency: number;
  optimizedAverageLatency: number;
  originalSlippage: number;
  optimizedSlippage: number;
  originalSharpe: number;
  optimizedSharpe: number;
  originalWinRate: number;
  optimizedWinRate: number;
}
