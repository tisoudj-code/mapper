'use client'

import { useState } from 'react'
import { 
  HomeIcon, 
  ExclamationTriangleIcon, 
  ListBulletIcon 
} from '@heroicons/react/24/outline'

type NavItem = 'dashboard' | 'issues' | 'logs'

export default function Sidebar() {
  const [activeItem, setActiveItem] = useState<NavItem>('dashboard')

  const navItems = [
    { id: 'dashboard' as NavItem, label: 'Dashboard', icon: HomeIcon },
    { id: 'issues' as NavItem, label: 'Issues', icon: ExclamationTriangleIcon },
    { id: 'logs' as NavItem, label: 'Logs', icon: ListBulletIcon },
  ]

  return (
    <aside className="w-64 bg-blue-50 p-4">
      <nav className="space-y-2">
        {navItems.map((item) => {
          const Icon = item.icon
          const isActive = activeItem === item.id
          return (
            <button
              key={item.id}
              onClick={() => setActiveItem(item.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                isActive
                  ? 'bg-blue-600 text-white'
                  : 'text-gray-700 hover:bg-blue-100'
              }`}
            >
              <Icon className="w-5 h-5" />
              <span className="font-medium">{item.label}</span>
            </button>
          )
        })}
      </nav>
    </aside>
  )
}

