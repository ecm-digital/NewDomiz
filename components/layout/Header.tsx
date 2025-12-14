'use client'

import Link from 'next/link'
import { Button } from '../ui/Button'

export const Header = () => {
  const navItems = [
    { label: 'Strona główna', href: '/' },
    { label: 'Oferty', href: '/oferty' },
    { label: 'Mieszkania', href: '/oferty?type=APARTMENT' },
    { label: 'Domy', href: '/oferty?type=HOUSE' },
    { label: 'Działki', href: '/oferty?type=LAND' },
    { label: 'Komercyjne', href: '/oferty?type=COMMERCIAL' },
    { label: 'O nas', href: '/o-nas' },
    { label: 'Kontakt', href: '/kontakt' },
  ]

  return (
    <header className="bg-gray-100 sticky top-0 z-50 border-b border-gray-200">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="text-2xl font-bold text-[#00429d]">
            New Domiz
          </Link>

          {/* Navigation */}
          <nav className="hidden md:flex items-center space-x-6">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-gray-700 hover:text-[#00429d] transition-colors font-medium"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Actions */}
          <div className="flex items-center space-x-4">
            <Button variant="primary" size="sm">
              Dodaj ogłoszenie
            </Button>
          </div>
        </div>
      </div>
    </header>
  )
}

