import { Menu, BarChart3 } from 'lucide-react'

interface SidebarProps {
  isOpen: boolean
  onToggle: () => void
}

export default function Sidebar({ isOpen, onToggle }: SidebarProps) {
  const menuItems = [
    { icon: '📊', label: 'Dashboard', active: true },
    { icon: '💰', label: 'Trades', active: false },
    { icon: '📈', label: 'Analysis', active: false },
    { icon: '⚙️', label: 'Settings', active: false },
  ]

  return (
    <aside className={`bg-primary border-r border-gray-700 transition-all duration-300 ${isOpen ? 'w-64' : 'w-0'} hidden md:block`}>
      <div className="p-6">
        <div className="flex items-center gap-2 mb-8">
          <BarChart3 className="w-8 h-8 text-accent" />
          {isOpen && <h1 className="text-xl font-bold">TradeDash</h1>}
        </div>
        <nav className="space-y-2">
          {menuItems.map((item, idx) => (
            <div
              key={idx}
              className={`flex items-center gap-3 px-4 py-3 rounded-lg cursor-pointer transition-colors ${
                item.active
                  ? 'bg-accent text-white'
                  : 'text-gray-300 hover:bg-gray-700'
              }`}
            >
              <span className="text-lg">{item.icon}</span>
              {isOpen && <span className="font-medium">{item.label}</span>}
            </div>
          ))}
        </nav>
      </div>
    </aside>
  )
}
