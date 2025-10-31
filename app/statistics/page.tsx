'use client'

import React, { useState } from 'react'
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  AreaChart,
  Area
} from 'recharts'

// Data dummy untuk statistik
const dailySalesData = [
  { date: '15 Jan', penjualan: 2400000, transaksi: 45, pelanggan: 38 },
  { date: '16 Jan', penjualan: 1398000, transaksi: 28, pelanggan: 25 },
  { date: '17 Jan', penjualan: 3800000, transaksi: 67, pelanggan: 59 },
  { date: '18 Jan', penjualan: 3908000, transaksi: 72, pelanggan: 63 },
  { date: '19 Jan', penjualan: 4800000, transaksi: 89, pelanggan: 78 },
  { date: '20 Jan', penjualan: 3800000, transaksi: 65, pelanggan: 56 },
  { date: '21 Jan', penjualan: 4300000, transaksi: 78, pelanggan: 68 },
]

const monthlySalesData = [
  { month: 'Sep', penjualan: 85000000, target: 80000000 },
  { month: 'Okt', penjualan: 92000000, target: 85000000 },
  { month: 'Nov', penjualan: 78000000, target: 90000000 },
  { month: 'Des', penjualan: 95000000, target: 95000000 },
  { month: 'Jan', penjualan: 88000000, target: 85000000 },
]

const topProductsData = [
  { name: 'Nasi Gudeg', value: 35, color: '#8884d8', penjualan: 45000000 },
  { name: 'Ayam Goreng', value: 25, color: '#82ca9d', penjualan: 32000000 },
  { name: 'Sayur Lodeh', value: 15, color: '#ffc658', penjualan: 19000000 },
  { name: 'Tahu Tempe', value: 12, color: '#ff7300', penjualan: 15000000 },
  { name: 'Lainnya', value: 13, color: '#0088fe', penjualan: 16000000 },
]

const hourlyData = [
  { hour: '06:00', transaksi: 2 },
  { hour: '07:00', transaksi: 8 },
  { hour: '08:00', transaksi: 15 },
  { hour: '09:00', transaksi: 22 },
  { hour: '10:00', transaksi: 28 },
  { hour: '11:00', transaksi: 35 },
  { hour: '12:00', transaksi: 45 },
  { hour: '13:00', transaksi: 38 },
  { hour: '14:00', transaksi: 25 },
  { hour: '15:00', transaksi: 18 },
  { hour: '16:00', transaksi: 12 },
  { hour: '17:00', transaksi: 8 },
  { hour: '18:00', transaksi: 15 },
  { hour: '19:00', transaksi: 22 },
  { hour: '20:00', transaksi: 18 },
  { hour: '21:00', transaksi: 5 },
]

export default function StatisticsPage() {
  const [selectedPeriod, setSelectedPeriod] = useState('week')

  const formatRupiah = (value: number) => {
    return `Rp ${value.toLocaleString()}`
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold text-gray-900">Statistik Penjualan</h1>
        <select 
          value={selectedPeriod}
          onChange={(e) => setSelectedPeriod(e.target.value)}
          className="border border-gray-300 rounded-md px-3 py-2 bg-white"
        >
          <option value="week">Mingguan</option>
          <option value="month">Bulanan</option>
          <option value="year">Tahunan</option>
        </select>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-sm font-medium text-gray-500">Total Penjualan</h3>
          <p className="text-2xl font-bold text-green-600">Rp 24.5M</p>
          <p className="text-xs text-green-600">+12% dari minggu lalu</p>
        </div>
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-sm font-medium text-gray-500">Total Transaksi</h3>
          <p className="text-2xl font-bold text-blue-600">444</p>
          <p className="text-xs text-blue-600">+8% dari minggu lalu</p>
        </div>
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-sm font-medium text-gray-500">Rata-rata per Transaksi</h3>
          <p className="text-2xl font-bold text-purple-600">Rp 55.2K</p>
          <p className="text-xs text-purple-600">+3% dari minggu lalu</p>
        </div>
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-sm font-medium text-gray-500">Pelanggan Unik</h3>
          <p className="text-2xl font-bold text-orange-600">387</p>
          <p className="text-xs text-orange-600">+15% dari minggu lalu</p>
        </div>
      </div>

      {/* Charts Row 1 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Daily Sales Trend */}
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-lg font-medium text-gray-900 mb-4">Tren Penjualan Harian</h3>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={dailySalesData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="date" />
                <YAxis tickFormatter={(value) => `${value / 1000000}M`} />
                <Tooltip formatter={(value, name) => [
                  name === 'penjualan' ? formatRupiah(Number(value)) : value,
                  name === 'penjualan' ? 'Penjualan' : 'Transaksi'
                ]} />
                <Area 
                  type="monotone" 
                  dataKey="penjualan" 
                  stroke="#3b82f6" 
                  fill="#3b82f6" 
                  fillOpacity={0.1}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Top Products */}
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-lg font-medium text-gray-900 mb-4">Produk Terlaris</h3>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={topProductsData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, value }) => `${name}: ${value}%`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {topProductsData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip formatter={(value) => [`${value}%`, 'Persentase']} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Charts Row 2 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Monthly Performance */}
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-lg font-medium text-gray-900 mb-4">Performa vs Target Bulanan</h3>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={monthlySalesData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis tickFormatter={(value) => `${value / 1000000}M`} />
                <Tooltip formatter={(value, name) => [
                  formatRupiah(Number(value)),
                  name === 'penjualan' ? 'Penjualan' : 'Target'
                ]} />
                <Bar dataKey="target" fill="#e5e7eb" name="Target" />
                <Bar dataKey="penjualan" fill="#3b82f6" name="Penjualan" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Hourly Transaction Pattern */}
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-lg font-medium text-gray-900 mb-4">Pola Transaksi per Jam</h3>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={hourlyData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="hour" />
                <YAxis />
                <Tooltip formatter={(value) => [value, 'Transaksi']} />
                <Line 
                  type="monotone" 
                  dataKey="transaksi" 
                  stroke="#059669" 
                  strokeWidth={2}
                  dot={{ fill: '#059669' }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Detailed Product Performance */}
      <div className="bg-white rounded-lg shadow">
        <div className="px-6 py-4 border-b border-gray-200">
          <h3 className="text-lg font-medium text-gray-900">Detail Performa Produk</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Produk
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Total Penjualan
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Persentase
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Tren
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {topProductsData.map((product, index) => (
                <tr key={index}>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <div className={`w-3 h-3 rounded-full mr-3`} style={{ backgroundColor: product.color }}></div>
                      <div className="text-sm font-medium text-gray-900">{product.name}</div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {formatRupiah(product.penjualan)}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {product.value}%
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                      index < 2 ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'
                    }`}>
                      {index < 2 ? '↑ Naik' : '→ Stabil'}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}