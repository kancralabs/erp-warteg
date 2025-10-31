'use client'

import React from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import {
  HomeIcon,
  CubeIcon,
  DocumentTextIcon,
  ChartBarIcon,
  ClipboardDocumentListIcon,
} from '@heroicons/react/24/outline'

const navigation = [
  { name: 'Dashboard', href: '/', icon: HomeIcon },
  { name: 'Produk', href: '/products', icon: CubeIcon },
  { name: 'Transaksi', href: '/transactions', icon: DocumentTextIcon },
  { name: 'Statistik', href: '/statistics', icon: ChartBarIcon },
  { name: 'Report Stock', href: '/stock-report', icon: ClipboardDocumentListIcon },
]

export default function Sidebar() {
  const pathname = usePathname()

  return (
    <div className="bg-gray-900 text-white w-64 space-y-6 py-7 px-2 absolute inset-y-0 left-0 transform -translate-x-full md:relative md:translate-x-0 transition duration-200 ease-in-out">
      <div className="flex items-center space-x-2 px-4">
        <CubeIcon className="h-8 w-8 text-blue-400" />
        <span className="text-2xl font-extrabold">ERP Warteg</span>
      </div>
      
      <nav className="space-y-1">
        {navigation.map((item) => {
          const isActive = pathname === item.href
          return (
            <Link
              key={item.name}
              href={item.href}
              className={`${
                isActive
                  ? 'bg-gray-800 text-white'
                  : 'text-gray-300 hover:bg-gray-700 hover:text-white'
              } group flex items-center px-2 py-2 text-sm font-medium rounded-md`}
            >
              <item.icon
                className={`${
                  isActive ? 'text-gray-300' : 'text-gray-400 group-hover:text-gray-300'
                } mr-3 h-6 w-6`}
              />
              {item.name}
            </Link>
          )
        })}
      </nav>
    </div>
  )
}