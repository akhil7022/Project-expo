import { ChevronRight, TrendingUp, TrendingDown } from 'lucide-react'

interface Trade {
  id: number
  symbol: string
  entry: number
  exit: number
  quantity: number
  profit: number
  date: string
  status: string
}

interface TradesTableProps {
  trades: Trade[]
}

export default function TradesTable({ trades }: TradesTableProps) {
  return (
    <div className="bg-primary rounded-lg border border-gray-700 overflow-hidden">
      <div className="p-6 border-b border-gray-700">
        <h3 className="text-lg font-semibold">Recent Trades</h3>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-gray-700 bg-secondary/50">
              <th className="px-6 py-4 text-left text-sm font-semibold text-gray-300">Symbol</th>
              <th className="px-6 py-4 text-left text-sm font-semibold text-gray-300">Entry Price</th>
              <th className="px-6 py-4 text-left text-sm font-semibold text-gray-300">Exit Price</th>
              <th className="px-6 py-4 text-left text-sm font-semibold text-gray-300">Quantity</th>
              <th className="px-6 py-4 text-left text-sm font-semibold text-gray-300">P&L</th>
              <th className="px-6 py-4 text-left text-sm font-semibold text-gray-300">Date</th>
              <th className="px-6 py-4 text-left text-sm font-semibold text-gray-300">Status</th>
              <th className="px-6 py-4 text-center text-sm font-semibold text-gray-300">Action</th>
            </tr>
          </thead>
          <tbody>
            {trades.map((trade) => (
              <tr
                key={trade.id}
                className="border-b border-gray-700 hover:bg-secondary/30 transition-colors"
              >
                <td className="px-6 py-4">
                  <div className="flex items-center gap-2">
                    <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center">
                      <span className="text-xs font-bold text-accent">
                        {trade.symbol.charAt(0)}
                      </span>
                    </div>
                    <span className="font-semibold">{trade.symbol}</span>
                  </div>
                </td>
                <td className="px-6 py-4 text-gray-300">${trade.entry.toFixed(2)}</td>
                <td className="px-6 py-4 text-gray-300">
                  {trade.exit ? `$${trade.exit.toFixed(2)}` : '-'}
                </td>
                <td className="px-6 py-4 text-gray-300">{trade.quantity}</td>
                <td className="px-6 py-4">
                  <div className={`flex items-center gap-1 font-semibold ${
                    trade.profit >= 0 ? 'text-success' : 'text-danger'
                  }`}>
                    {trade.profit >= 0 ? (
                      <TrendingUp className="w-4 h-4" />
                    ) : (
                      <TrendingDown className="w-4 h-4" />
                    )}
                    ${Math.abs(trade.profit).toFixed(2)}
                  </div>
                </td>
                <td className="px-6 py-4 text-gray-400 text-sm">{trade.date}</td>
                <td className="px-6 py-4">
                  <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                    trade.status === 'Closed'
                      ? 'bg-success/10 text-success'
                      : 'bg-warning/10 text-warning'
                  }`}>
                    {trade.status}
                  </span>
                </td>
                <td className="px-6 py-4 text-center">
                  <button className="text-gray-400 hover:text-accent transition-colors">
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
