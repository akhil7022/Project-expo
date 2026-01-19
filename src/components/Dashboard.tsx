'use client'

import { useState } from 'react'
import Header from './Header'
import StatsCard from './StatsCard'
import TradesTable from './TradesTable'
import ProfitChart from './ProfitChart'
import { TrendingUp, TrendingDown, DollarSign, Activity } from 'lucide-react'

export default function Dashboard() {
  const [trades] = useState([
    {
      id: 1,
      symbol: 'BTC/USD',
      entry: 42500,
      exit: 43200,
      quantity: 0.5,
      profit: 350,
      date: '2024-01-18',
      status: 'Closed',
    },
    {
      id: 2,
      symbol: 'ETH/USD',
      entry: 2100,
      exit: 2150,
      quantity: 2,
      profit: 100,
      date: '2024-01-18',
      status: 'Closed',
    },
    {
      id: 3,
      symbol: 'AAPL',
      entry: 190,
      exit: 0,
      quantity: 10,
      profit: -200,
      date: '2024-01-18',
      status: 'Open',
    },
    {
      id: 4,
      symbol: 'GOOGL',
      entry: 140,
      exit: 142.5,
      quantity: 5,
      profit: 125,
      date: '2024-01-17',
      status: 'Closed',
    },
    {
      id: 5,
      symbol: 'MSFT',
      entry: 380,
      exit: 385,
      quantity: 3,
      profit: 15,
      date: '2024-01-17',
      status: 'Closed',
    },
  ])

  const totalProfit = trades.reduce((sum, trade) => sum + trade.profit, 0)
  const winningTrades = trades.filter(t => t.profit > 0).length
  const losingTrades = trades.filter(t => t.profit < 0).length
  const winRate = Number(((winningTrades / trades.length) * 100).toFixed(1))

  const chartData = [
    { date: '2024-01-13', profit: 250 },
    { date: '2024-01-14', profit: 520 },
    { date: '2024-01-15', profit: 350 },
    { date: '2024-01-16', profit: 890 },
    { date: '2024-01-17', profit: 1140 },
    { date: '2024-01-18', profit: 1390 },
  ]

  return (
    <div className="p-6 space-y-6">
      <Header />

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatsCard
          title="Total Profit"
          value={`$${totalProfit.toFixed(2)}`}
          change={`+${((totalProfit / 1000) * 100).toFixed(1)}%`}
          icon={<DollarSign className="w-6 h-6" />}
          positive={totalProfit >= 0}
        />
        <StatsCard
          title="Win Rate"
          value={`${winRate}%`}
          change={`${winningTrades} wins / ${losingTrades} losses`}
          icon={<Activity className="w-6 h-6" />}
          positive={winRate >= 50}
        />
        <StatsCard
          title="Winning Trades"
          value={winningTrades}
          change={`+$${trades.filter(t => t.profit > 0).reduce((sum, t) => sum + t.profit, 0)}`}
          icon={<TrendingUp className="w-6 h-6" />}
          positive
        />
        <StatsCard
          title="Losing Trades"
          value={losingTrades}
          change={`-$${Math.abs(trades.filter(t => t.profit < 0).reduce((sum, t) => sum + t.profit, 0))}`}
          icon={<TrendingDown className="w-6 h-6" />}
          positive={false}
        />
      </div>

      {/* Charts and Tables */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <ProfitChart data={chartData} />
        </div>
        <div className="bg-primary rounded-lg p-6 border border-gray-700">
          <h3 className="text-lg font-semibold mb-4">Performance Metrics</h3>
          <div className="space-y-4">
            <div className="flex justify-between">
              <span className="text-gray-400">Total Trades</span>
              <span className="font-semibold">{trades.length}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-400">Avg Profit</span>
              <span className="font-semibold">${(totalProfit / trades.length).toFixed(2)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-400">Best Trade</span>
              <span className="font-semibold text-success">
                ${Math.max(...trades.map(t => t.profit)).toFixed(2)}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-400">Worst Trade</span>
              <span className="font-semibold text-danger">
                ${Math.min(...trades.map(t => t.profit)).toFixed(2)}
              </span>
            </div>
            <div className="border-t border-gray-700 pt-4 flex justify-between">
              <span className="text-gray-400">Profit Factor</span>
              <span className="font-semibold">
                {(
                  trades.filter(t => t.profit > 0).reduce((sum, t) => sum + t.profit, 0) /
                  Math.abs(trades.filter(t => t.profit < 0).reduce((sum, t) => sum + t.profit, 0)) || 0
                ).toFixed(2)}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Trades Table */}
      <TradesTable trades={trades} />
    </div>
  )
}
