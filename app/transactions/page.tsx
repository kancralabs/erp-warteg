'use client'

import React, { useState } from 'react'
import { EyeIcon, CalendarIcon, MagnifyingGlassIcon } from '@heroicons/react/24/outline'
import { Transaction, TransactionItem } from '@/types'

// Data dummy transaksi
const initialTransactions = [
  {
    id: 'TRX001',
    date: '2024-01-15',
    time: '10:30',
    customer: 'Budi Santoso',
    items: [
      { name: 'Nasi Gudeg', quantity: 1, price: 15000 },
      { name: 'Ayam Goreng', quantity: 1, price: 10000 }
    ],
    total: 25000,
    status: 'completed'
  },
  {
    id: 'TRX002',
    date: '2024-01-15',
    time: '11:15',
    customer: 'Sari Dewi',
    items: [
      { name: 'Nasi Gudeg', quantity: 1, price: 15000 },
      { name: 'Sayur Lodeh', quantity: 1, price: 5000 }
    ],
    total: 20000,
    status: 'completed'
  },
  {
    id: 'TRX003',
    date: '2024-01-15',
    time: '11:45',
    customer: 'Ahmad Rizki',
    items: [
      { name: 'Nasi Gudeg', quantity: 1, price: 15000 },
      { name: 'Tahu Goreng', quantity: 2, price: 3000 },
      { name: 'Tempe Goreng', quantity: 1, price: 3000 }
    ],
    total: 21000,
    status: 'completed'
  },
  {
    id: 'TRX004',
    date: '2024-01-15',
    time: '12:00',
    customer: 'Maya Sinta',
    items: [
      { name: 'Nasi Gudeg', quantity: 2, price: 15000 },
      { name: 'Ayam Goreng', quantity: 2, price: 10000 },
      { name: 'Kerupuk', quantity: 2, price: 1000 }
    ],
    total: 52000,
    status: 'completed'
  },
  {
    id: 'TRX005',
    date: '2024-01-15',
    time: '12:30',
    customer: 'Joko Susilo',
    items: [
      { name: 'Nasi Gudeg', quantity: 1, price: 15000 },
      { name: 'Sayur Asem', quantity: 1, price: 5000 },
      { name: 'Es Teh Manis', quantity: 1, price: 3000 }
    ],
    total: 23000,
    status: 'completed'
  }
]

export default function TransactionsPage() {
  const [transactions, setTransactions] = useState<Transaction[]>(initialTransactions)
  const [selectedTransaction, setSelectedTransaction] = useState<Transaction | null>(null)
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedDate, setSelectedDate] = useState('')
  const [isModalOpen, setIsModalOpen] = useState(false)

  // Filter transaksi berdasarkan pencarian dan tanggal
  const filteredTransactions = transactions.filter(transaction => {
    const matchesSearch = 
      transaction.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      transaction.customer.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesDate = !selectedDate || transaction.date === selectedDate
    return matchesSearch && matchesDate
  })

  const handleViewDetail = (transaction: Transaction) => {
    setSelectedTransaction(transaction)
    setIsModalOpen(true)
  }

  const getTotalItems = (items: TransactionItem[]) => {
    return items.reduce((total: number, item: TransactionItem) => total + item.quantity, 0)
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold text-gray-900">Riwayat Transaksi</h1>
        <div className="text-sm text-gray-600">
          Total Transaksi: {filteredTransactions.length}
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-lg shadow p-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Search */}
          <div className="relative">
            <MagnifyingGlassIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
            <input
              type="text"
              placeholder="Cari berdasarkan ID atau nama pelanggan..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* Date Filter */}
          <div className="relative">
            <CalendarIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
            <input
              type="date"
              value={selectedDate}
              onChange={(e) => setSelectedDate(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-lg font-medium text-gray-900 mb-2">Total Transaksi Hari Ini</h3>
          <p className="text-3xl font-bold text-blue-600">{filteredTransactions.length}</p>
        </div>
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-lg font-medium text-gray-900 mb-2">Total Penjualan</h3>
          <p className="text-3xl font-bold text-green-600">
            Rp {filteredTransactions.reduce((total, t) => total + t.total, 0).toLocaleString()}
          </p>
        </div>
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-lg font-medium text-gray-900 mb-2">Rata-rata per Transaksi</h3>
          <p className="text-3xl font-bold text-purple-600">
            Rp {filteredTransactions.length > 0 
              ? Math.round(filteredTransactions.reduce((total, t) => total + t.total, 0) / filteredTransactions.length).toLocaleString()
              : 0
            }
          </p>
        </div>
      </div>

      {/* Transactions Table */}
      <div className="bg-white rounded-lg shadow overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-200">
          <h3 className="text-lg font-medium text-gray-900">Daftar Transaksi</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  ID Transaksi
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Tanggal & Waktu
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Pelanggan
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Items
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Total
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Aksi
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredTransactions.map((transaction) => (
                <tr key={transaction.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                    {transaction.id}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    <div>{new Date(transaction.date).toLocaleDateString('id-ID')}</div>
                    <div>{transaction.time}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {transaction.customer}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {getTotalItems(transaction.items)} items
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                    Rp {transaction.total.toLocaleString()}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                      Selesai
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                    <button
                      onClick={() => handleViewDetail(transaction)}
                      className="text-blue-600 hover:text-blue-900 flex items-center space-x-1"
                    >
                      <EyeIcon className="h-4 w-4" />
                      <span>Detail</span>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Detail Modal */}
      {isModalOpen && selectedTransaction && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-2xl max-h-screen overflow-y-auto">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-bold text-gray-900">
                Detail Transaksi {selectedTransaction.id}
              </h2>
              <button
                onClick={() => setIsModalOpen(false)}
                className="text-gray-400 hover:text-gray-600"
              >
                ✕
              </button>
            </div>

            <div className="space-y-6">
              {/* Transaction Info */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700">ID Transaksi</label>
                  <p className="mt-1 text-sm text-gray-900">{selectedTransaction.id}</p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">Tanggal & Waktu</label>
                  <p className="mt-1 text-sm text-gray-900">
                    {new Date(selectedTransaction.date).toLocaleDateString('id-ID')} - {selectedTransaction.time}
                  </p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">Pelanggan</label>
                  <p className="mt-1 text-sm text-gray-900">{selectedTransaction.customer}</p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">Status</label>
                  <span className="mt-1 inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                    Selesai
                  </span>
                </div>
              </div>

              {/* Items */}
              <div>
                <h3 className="text-lg font-medium text-gray-900 mb-3">Detail Pesanan</h3>
                <div className="border border-gray-200 rounded-lg overflow-hidden">
                  <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                          Produk
                        </th>
                        <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                          Harga
                        </th>
                        <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                          Qty
                        </th>
                        <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                          Subtotal
                        </th>
                      </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                      {selectedTransaction.items.map((item, index) => (
                        <tr key={index}>
                          <td className="px-4 py-3 text-sm text-gray-900">{item.name}</td>
                          <td className="px-4 py-3 text-sm text-gray-900">Rp {item.price.toLocaleString()}</td>
                          <td className="px-4 py-3 text-sm text-gray-900">{item.quantity}</td>
                          <td className="px-4 py-3 text-sm font-medium text-gray-900">
                            Rp {(item.price * item.quantity).toLocaleString()}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                    <tfoot className="bg-gray-50">
                      <tr>
                        <td colSpan={3} className="px-4 py-3 text-sm font-medium text-gray-900 text-right">
                          Total:
                        </td>
                        <td className="px-4 py-3 text-sm font-bold text-gray-900">
                          Rp {selectedTransaction.total.toLocaleString()}
                        </td>
                      </tr>
                    </tfoot>
                  </table>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}