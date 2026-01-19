import { Bell, Search, User } from 'lucide-react'

export default function Header() {
  return (
    <div className="flex items-center justify-between bg-primary rounded-lg p-4 border border-gray-700">
      <div>
        <h2 className="text-2xl font-bold">Trading Dashboard</h2>
        <p className="text-gray-400 text-sm">Welcome back! Here's your trading performance</p>
      </div>
      
      <div className="flex items-center gap-4">
        <div className="hidden md:flex items-center bg-secondary rounded-lg px-3 py-2 border border-gray-700">
          <Search className="w-4 h-4 text-gray-500" />
          <input
            type="text"
            placeholder="Search trades..."
            className="bg-transparent ml-2 outline-none text-sm placeholder-gray-500 w-48"
          />
        </div>
        
        <button className="relative p-2 hover:bg-secondary rounded-lg transition-colors">
          <Bell className="w-5 h-5 text-gray-400" />
          <span className="absolute top-1 right-1 w-2 h-2 bg-danger rounded-full"></span>
        </button>
        
        <button className="p-2 hover:bg-secondary rounded-lg transition-colors">
          <User className="w-5 h-5 text-gray-400" />
        </button>
      </div>
    </div>
  )
}
