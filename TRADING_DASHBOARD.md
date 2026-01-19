# Trading Dashboard

A professional trading analysis and performance dashboard built with Next.js, React, and Tailwind CSS.

## Features

### Dashboard Components
- **Real-time Statistics**: Display total profit, win rate, winning/losing trades count
- **Performance Metrics**: Average profit, best/worst trades, profit factor
- **Cumulative Profit Chart**: Visual representation of profit over time using Recharts
- **Trade History Table**: Detailed view of all trades with entry/exit prices, P&L, and status
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile devices

### Key Metrics
- Total Profit/Loss tracking
- Win Rate calculation
- Trade statistics (wins, losses, open positions)
- Performance indicators (best trade, worst trade)
- Profit factor analysis

## Tech Stack

- **Framework**: Next.js 15+ with React 19
- **Styling**: Tailwind CSS with custom color theme
- **Charts**: Recharts for data visualization
- **Icons**: Lucide React
- **Language**: TypeScript

## Project Structure

```
src/
├── app/
│   ├── layout.tsx          # Root layout with globals
│   └── page.tsx            # Main page
├── components/
│   ├── Dashboard.tsx       # Main dashboard component
│   ├── Header.tsx          # Top header with search
│   ├── Sidebar.tsx         # Navigation sidebar
│   ├── StatsCard.tsx       # Statistics cards
│   ├── ProfitChart.tsx     # Profit chart
│   └── TradesTable.tsx     # Trade history table
└── globals.css             # Global styles
```

## Getting Started

### Installation

```bash
npm install --legacy-peer-deps
```

### Development

```bash
npm run dev
```

Visit `http://localhost:3000`

### Build

```bash
npm run build
npm start
```

## Components Overview

### Dashboard
Main container showing all trading metrics and analysis with:
- 4 stat cards for key metrics
- Profit chart with 6-day history
- Performance metrics sidebar
- Recent trades table

### StatsCard
Displays individual metrics with:
- Title and value
- Icon and color coding
- Trend indicators

### TradesTable
Shows all trades with:
- Symbol, entry/exit prices
- Quantity and P&L
- Date and status
- Color-coded profit/loss

### ProfitChart
Line chart showing cumulative profit over time using Recharts

### Header
Top navigation with search, notifications, and user menu

### Sidebar
Left navigation menu for different dashboard sections

## Sample Data

The dashboard includes sample trades:
- BTC/USD: +$350 profit
- ETH/USD: +$100 profit
- AAPL: -$200 loss
- GOOGL: +$125 profit
- MSFT: +$15 profit

## Customization

### Theme Colors
Edit `tailwind.config.ts`:
- `primary`: #1F2937 (card backgrounds)
- `secondary`: #111827 (app background)
- `accent`: #3B82F6 (highlights)
- `success`: #10B981 (profits/green)
- `danger`: #EF4444 (losses/red)
- `warning`: #F59E0B (pending/yellow)

### Adding Real Data
Replace sample data in [Dashboard.tsx](src/components/Dashboard.tsx) with API calls to your trading platform.

## Performance Metrics Calculated

- **Total Profit**: Sum of all trade profits
- **Win Rate**: (Winning trades / Total trades) × 100
- **Average Profit**: Total profit / Number of trades
- **Best Trade**: Highest single trade profit
- **Worst Trade**: Lowest single trade profit
- **Profit Factor**: Total wins / Total losses

## License

MIT
