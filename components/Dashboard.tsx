'use client'

import React, { useState } from 'react'
import { 
  CurrencyDollarIcon, 
  CubeIcon, 
  ShoppingCartIcon, 
  UserGroupIcon,
  ArrowUpIcon,
  ArrowDownIcon
} from '@heroicons/react/24/outline'
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line
} from 'recharts'

// Data dummy untuk dashboard
const stats = [
  {
    name: 'Total Penjualan',
    value: 'Rp 12.450.000',
    change: '+12%',
    changeType: 'increase',
    icon: CurrencyDollarIcon,
  },
  {
    name: 'Total Produk',
    value: '147',
    change: '+3',
    changeType: 'increase',
    icon: CubeIcon,
  },
  {
    name: 'Transaksi Hari Ini',
    value: '23',
    change: '-2',
    changeType: 'decrease',
    icon: ShoppingCartIcon,
  },
  {
    name: 'Total Pelanggan',
    value: '1.234',
    change: '+18',
    changeType: 'increase',
    icon: UserGroupIcon,
  },
]

const salesData = [
  { name: 'Sen', penjualan: 2400, transaksi: 12 },
  { name: 'Sel', penjualan: 1398, transaksi: 8 },
  { name: 'Rab', penjualan: 9800, transaksi: 15 },
  { name: 'Kam', penjualan: 3908, transaksi: 10 },
  { name: 'Jum', penjualan: 4800, transaksi: 18 },
  { name: 'Sab', penjualan: 3800, transaksi: 14 },
  { name: 'Min', penjualan: 4300, transaksi: 16 },
]

const productData = [
  { name: 'Nasi Gudeg', value: 400, color: '#8884d8' },
  { name: 'Ayam Goreng', value: 300, color: '#82ca9d' },
  { name: 'Tahu Tempe', value: 200, color: '#ffc658' },
  { name: 'Sayur Lodeh', value: 150, color: '#ff7300' },
  { name: 'Lainnya', value: 100, color: '#0088fe' },
]

const recentTransactions = [
  { id: 'TRX001', customer: 'Budi Santoso', items: 'Nasi Gudeg + Ayam', total: 25000, time: '10:30' },
  { id: 'TRX002', customer: 'Sari Dewi', items: 'Nasi + Sayur Lodeh', total: 15000, time: '11:15' },
  { id: 'TRX003', customer: 'Ahmad Rizki', items: 'Nasi + Tahu Tempe', total: 12000, time: '11:45' },
  { id: 'TRX004', customer: 'Maya Sinta', items: 'Nasi Gudeg Complete', total: 30000, time: '12:00' },
  { id: 'TRX005', customer: 'Joko Susilo', items: 'Nasi + Ayam Goreng', total: 20000, time: '12:30' },
]

const lowStockProducts = [
  { name: 'Ayam Goreng', stock: 5, minStock: 10, status: 'critical' },
  { name: 'Tahu Goreng', stock: 8, minStock: 15, status: 'warning' },
  { name: 'Tempe Goreng', stock: 12, minStock: 20, status: 'warning' },
  { name: 'Sayur Lodeh', stock: 3, minStock: 8, status: 'critical' },
]

export default function Dashboard() {
  const [selectedPeriod, setSelectedPeriod] = useState('7d')

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
        <select 
          value={selectedPeriod}
          onChange={(e) => setSelectedPeriod(e.target.value)}
          className="border border-gray-300 rounded-md px-3 py-2 bg-white"
        >
          <option value="7d">7 Hari Terakhir</option>
          <option value="30d">30 Hari Terakhir</option>
          <option value="90d">90 Hari Terakhir</option>
        </select>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => (
          <div key={stat.name} className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <stat.icon className="h-8 w-8 text-gray-600" />
              </div>
              <div className="ml-5 w-0 flex-1">
                <dl>
                  <dt className="text-sm font-medium text-gray-500 truncate">
                    {stat.name}
                  </dt>
                  <dd className="flex items-baseline">
                    <div className="text-2xl font-semibold text-gray-900">
                      {stat.value}
                    </div>
                    <div className={`ml-2 flex items-baseline text-sm font-semibold ${
                      stat.changeType === 'increase' ? 'text-green-600' : 'text-red-600'
                    }`}>
                      {stat.changeType === 'increase' ? (
                        <ArrowUpIcon className="self-center flex-shrink-0 h-4 w-4" />
                      ) : (
                        <ArrowDownIcon className="self-center flex-shrink-0 h-4 w-4" />
                      )}
                      <span className="sr-only">
                        {stat.changeType === 'increase' ? 'Increased' : 'Decreased'} by
                      </span>
                      {stat.change}
                    </div>
                  </dd>
                </dl>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Sales Chart */}
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-lg font-medium text-gray-900 mb-4">Penjualan Mingguan</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={salesData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip formatter={(value, name) => [
                  name === 'penjualan' ? `Rp ${value.toLocaleString()}` : value,
                  name === 'penjualan' ? 'Penjualan' : 'Transaksi'
                ]} />
                <Bar dataKey="penjualan" fill="#3b82f6" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Product Distribution */}
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-lg font-medium text-gray-900 mb-4">Distribusi Produk Terlaris</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={productData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {productData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Tables Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Transactions */}
        <div className="bg-white rounded-lg shadow">
          <div className="px-6 py-4 border-b border-gray-200">
            <h3 className="text-lg font-medium text-gray-900">Transaksi Terbaru</h3>
          </div>
          <div className="overflow-hidden">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    ID
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Pelanggan
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Total
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Waktu
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {recentTransactions.map((transaction) => (
                  <tr key={transaction.id}>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                      {transaction.id}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900">{transaction.customer}</div>
                      <div className="text-sm text-gray-500">{transaction.items}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      Rp {transaction.total.toLocaleString()}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {transaction.time}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Low Stock Alert */}
        <div className="bg-white rounded-lg shadow">
          <div className="px-6 py-4 border-b border-gray-200">
            <h3 className="text-lg font-medium text-gray-900">Stock Menipis</h3>
          </div>
          <div className="p-6">
            <div className="space-y-4">
              {lowStockProducts.map((product, index) => (
                <div key={index} className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-900">{product.name}</p>
                    <p className="text-sm text-gray-500">Stock: {product.stock} / Min: {product.minStock}</p>
                  </div>
                  <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                    product.status === 'critical' 
                      ? 'bg-red-100 text-red-800' 
                      : 'bg-yellow-100 text-yellow-800'
                  }`}>
                    {product.status === 'critical' ? 'Kritis' : 'Peringatan'}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}