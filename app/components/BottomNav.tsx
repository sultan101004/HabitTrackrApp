'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Home, Target, CheckCircle2, User } from 'lucide-react'

export default function BottomNav() {
  const pathname = usePathname()

  const navItems = [
    { href: '/', icon: Home, label: 'Home' },
    { href: '/goals', icon: Target, label: 'Goals' },
    { href: '/habits', icon: CheckCircle2, label: 'Habits' },
    { href: '/profile', icon: User, label: 'Profile' },
  ]

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white/90 dark:bg-gray-800/90 backdrop-blur-lg border-t border-gray-200 dark:border-gray-700 safe-bottom z-50">
      <div className="max-w-md mx-auto px-4 py-3">
        <div className="flex items-center justify-around">
          {navItems.map((item) => {
            const Icon = item.icon
            const isActive = pathname === item.href
            return (
              <Link
                key={item.href}
                href={item.href}
                className="flex flex-col items-center gap-1 py-2 px-4"
              >
                <div className={`w-6 h-6 ${isActive ? 'text-blue-500' : 'text-gray-400 dark:text-gray-500'}`}>
                  <Icon className="w-full h-full" />
                </div>
                <span className={`text-xs ${isActive ? 'font-medium text-blue-600 dark:text-blue-400' : 'text-gray-500 dark:text-gray-400'}`}>
                  {item.label}
                </span>
              </Link>
            )
          })}
        </div>
      </div>
    </nav>
  )
}

