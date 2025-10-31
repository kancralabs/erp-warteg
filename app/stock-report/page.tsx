'use client'

import React, { useState } from 'react'
import { 
  ExclamationTriangleIcon, 
  InformationCircleIcon,
  DocumentArrowDownIcon,
  FunnelIcon 
} from '@heroicons/react/24/outline'
import { StockItem } from '@/types'

// Data dummy untuk stock report
const stockData = [
  { 
    id: 1, 
    name: 'Nasi Gudeg', 
    category: 'Makanan Utama', 
    currentStock: 45, 
    minStock: 20, 
    maxStock: 100,
    unit: 'porsi',
    lastRestock: '2024-01-10',
    supplier: 'Dapur Utama',
    avgDaily: 15,
    status: 'normal'
  },
  { 
    id: 2, 
    name: 'Ayam Goreng', 
    category: 'Lauk Pauk', 
    currentStock: 8, 
    minStock: 15, 
    maxStock: 50,
    unit: 'potong',
    lastRestock: '2024-01-12',
    supplier: 'Supplier Ayam',
    avgDaily: 12,
    status: 'low'
  },
  { 
    id: 3, 
    name: 'Tahu Goreng', 
    category: 'Lauk Pauk', 
    currentStock: 25, 
    minStock: 20, 
    maxStock: 80,
    unit: 'potong',
    lastRestock: '2024-01-13',
    supplier: 'Tahu Berkah',
    avgDaily: 8,
    status: 'normal'
  },
  { 
    id: 4, 
    name: 'Tempe Goreng', 
    category: 'Lauk Pauk', 
    currentStock: 18, 
    minStock: 25, 
    maxStock: 75,
    unit: 'potong',
    lastRestock: '2024-01-11',
    supplier: 'Tempe Segar',
    avgDaily: 10,
    status: 'low'
  },
  { 
    id: 5, 
    name: 'Sayur Lodeh', 
    category: 'Sayuran', 
    currentStock: 3, 
    minStock: 10, 
    maxStock: 30,
    unit: 'porsi',
    lastRestock: '2024-01-14',
    supplier: 'Sayur Fresh',
    avgDaily: 6,
    status: 'critical'
  },
  { 
    id: 6, 
    name: 'Sayur Asem', 
    category: 'Sayuran', 
    currentStock: 12, 
    minStock: 8, 
    maxStock: 25,
    unit: 'porsi',
    lastRestock: '2024-01-13',
    supplier: 'Sayur Fresh',
    avgDaily: 5,
    status: 'normal'
  },
  { 
    id: 7, 
    name: 'Kerupuk', 
    category: 'Pelengkap', 
    currentStock: 85, 
    minStock: 50, 
    maxStock: 200,
    unit: 'bungkus',
    lastRestock: '2024-01-08',
    supplier: 'Kerupuk Makmur',
    avgDaily: 20,
    status: 'normal'
  },
  { 
    id: 8, 
    name: 'Es Teh Manis', 
    category: 'Minuman', 
    currentStock: 35, 
    minStock: 30, 
    maxStock: 100,
    unit: 'gelas',
    lastRestock: '2024-01-14',
    supplier: 'Beverage Co',
    avgDaily: 18,
    status: 'normal'
  },
]

const categories = ['Semua', 'Makanan Utama', 'Lauk Pauk', 'Sayuran', 'Pelengkap', 'Minuman']
const statusFilters = ['Semua', 'Normal', 'Low', 'Critical']

export default function StockReportPage() {
  const [selectedCategory, setSelectedCategory] = useState('Semua')
  const [selectedStatus, setSelectedStatus] = useState('Semua')
  const [searchTerm, setSearchTerm] = useState('')

  // Filter data berdasarkan kategori, status, dan pencarian
  const filteredData = stockData.filter(item => {
    const matchesCategory = selectedCategory === 'Semua' || item.category === selectedCategory
    const matchesStatus = selectedStatus === 'Semua' || 
      (selectedStatus.toLowerCase() === item.status)
    const matchesSearch = item.name.toLowerCase().includes(searchTerm.toLowerCase())
    return matchesCategory && matchesStatus && matchesSearch
  })

  const getStatusBadge = (status: string, currentStock: number, minStock: number) => {
    if (status === 'critical') {
      return <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-red-100 text-red-800">Kritis</span>
    } else if (status === 'low') {
      return <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-yellow-100 text-yellow-800">Rendah</span>
    } else {
      return <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">Normal</span>
    }
  }

  const getStockPercentage = (current: number, max: number) => {
    return Math.round((current / max) * 100)
  }

  const exportToCSV = () => {
    const headers = ['Nama Produk', 'Kategori', 'Stock Saat Ini', 'Stock Minimum', 'Stock Maksimum', 'Unit', 'Terakhir Restock', 'Supplier', 'Rata-rata Harian', 'Status']
    const csvContent = [
      headers.join(','),
      ...filteredData.map(item => [
        item.name,
        item.category,
        item.currentStock,
        item.minStock,
        item.maxStock,
        item.unit,
        item.lastRestock,
        item.supplier,
        item.avgDaily,
        item.status
      ].join(','))
    ].join('\n')

    const blob = new Blob([csvContent], { type: 'text/csv' })
    const url = window.URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'stock-report.csv'
    a.click()
    window.URL.revokeObjectURL(url)
  }

  const criticalItems = stockData.filter(item => item.status === 'critical').length
  const lowItems = stockData.filter(item => item.status === 'low').length
  const normalItems = stockData.filter(item => item.status === 'normal').length

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold text-gray-900">Laporan Stock</h1>
        <button
          onClick={exportToCSV}
          className="bg-green-600 hover:bg-green-700 text-white font-medium py-2 px-4 rounded-lg flex items-center space-x-2"
        >
          <DocumentArrowDownIcon className="h-5 w-5" />
          <span>Export CSV</span>
        </button>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <ExclamationTriangleIcon className="h-8 w-8 text-red-500" />
            </div>
            <div className="ml-5">
              <p className="text-sm font-medium text-gray-500">Stock Kritis</p>
              <p className="text-2xl font-semibold text-red-600">{criticalItems}</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <InformationCircleIcon className="h-8 w-8 text-yellow-500" />
            </div>
            <div className="ml-5">
              <p className="text-sm font-medium text-gray-500">Stock Rendah</p>
              <p className="text-2xl font-semibold text-yellow-600">{lowItems}</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <InformationCircleIcon className="h-8 w-8 text-green-500" />
            </div>
            <div className="ml-5">
              <p className="text-sm font-medium text-gray-500">Stock Normal</p>
              <p className="text-2xl font-semibold text-green-600">{normalItems}</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <FunnelIcon className="h-8 w-8 text-blue-500" />
            </div>
            <div className="ml-5">
              <p className="text-sm font-medium text-gray-500">Total Produk</p>
              <p className="text-2xl font-semibold text-blue-600">{stockData.length}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-lg shadow p-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Cari Produk</label>
            <input
              type="text"
              placeholder="Nama produk..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Kategori</label>
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              {categories.map(category => (
                <option key={category} value={category}>{category}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Status Stock</label>
            <select
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              {statusFilters.map(status => (
                <option key={status} value={status}>{status}</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Critical Items Alert */}
      {criticalItems > 0 && (
        <div className="bg-red-50 border border-red-200 rounded-lg p-4">
          <div className="flex">
            <ExclamationTriangleIcon className="h-5 w-5 text-red-400" />
            <div className="ml-3">
              <h3 className="text-sm font-medium text-red-800">
                Peringatan: {criticalItems} produk memiliki stock kritis!
              </h3>
              <p className="text-sm text-red-700 mt-1">
                Segera lakukan restocking untuk produk dengan status kritis untuk menghindari kehabisan stock.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Stock Table */}
      <div className="bg-white rounded-lg shadow overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-200">
          <h3 className="text-lg font-medium text-gray-900">Detail Stock Produk</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Produk
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Stock Saat Ini
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Min/Max
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Persentase
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Supplier
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Terakhir Restock
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Estimasi Habis
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Status
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredData.map((item) => {
                const percentage = getStockPercentage(item.currentStock, item.maxStock)
                const daysUntilEmpty = Math.floor(item.currentStock / item.avgDaily)
                
                return (
                  <tr key={item.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div>
                        <div className="text-sm font-medium text-gray-900">{item.name}</div>
                        <div className="text-sm text-gray-500">{item.category}</div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900">
                        {item.currentStock} {item.unit}
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2 mt-1">
                        <div 
                          className={`h-2 rounded-full ${
                            item.status === 'critical' ? 'bg-red-500' :
                            item.status === 'low' ? 'bg-yellow-500' : 'bg-green-500'
                          }`}
                          style={{ width: `${Math.min(percentage, 100)}%` }}
                        ></div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {item.minStock} / {item.maxStock}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {percentage}%
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {item.supplier}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {new Date(item.lastRestock).toLocaleDateString('id-ID')}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {daysUntilEmpty > 0 ? `${daysUntilEmpty} hari` : 'Segera'}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      {getStatusBadge(item.status, item.currentStock, item.minStock)}
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}