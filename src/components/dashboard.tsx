import { Users, UtensilsCrossed, ShoppingCart, DollarSign } from 'lucide-react';

export function Dashboard() {
  const stats = [
    {
      title: 'Total Siswa',
      value: '245',
      icon: Users,
      color: 'bg-blue-500',
      change: '+12 bulan ini',
    },
    {
      title: 'Menu Aktif',
      value: '8',
      icon: UtensilsCrossed,
      color: 'bg-green-500',
      change: '3 kategori',
    },
    {
      title: 'Pesanan Hari Ini',
      value: '187',
      icon: ShoppingCart,
      color: 'bg-purple-500',
      change: '76% dari total',
    },
    {
      title: 'Pendapatan Bulan Ini',
      value: 'Rp 18.5 Jt',
      icon: DollarSign,
      color: 'bg-orange-500',
      change: '+23% dari bulan lalu',
    },
  ];

  const recentOrders = [
    { id: '001', student: 'Ahmad Rizki', class: '7A', menu: 'Nasi Goreng + Teh', time: '07:30', status: 'Selesai' },
    { id: '002', student: 'Siti Nurhaliza', class: '8B', menu: 'Mie Ayam + Jus Jeruk', time: '07:45', status: 'Selesai' },
    { id: '003', student: 'Budi Santoso', class: '9C', menu: 'Nasi Kuning + Air Mineral', time: '08:00', status: 'Proses' },
    { id: '004', student: 'Dewi Lestari', class: '7B', menu: 'Soto Ayam + Es Teh', time: '08:15', status: 'Proses' },
    { id: '005', student: 'Rudi Hermawan', class: '8A', menu: 'Ayam Geprek + Jus Alpukat', time: '08:20', status: 'Menunggu' },
  ];

  const popularMenu = [
    { name: 'Nasi Goreng', orders: 45, percentage: 24 },
    { name: 'Mie Ayam', orders: 38, percentage: 20 },
    { name: 'Ayam Geprek', orders: 32, percentage: 17 },
    { name: 'Soto Ayam', orders: 28, percentage: 15 },
    { name: 'Nasi Kuning', orders: 24, percentage: 13 },
  ];

  return (
    <div className="space-y-6">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <div key={index} className="bg-white rounded-lg shadow p-6">
              <div className="flex items-center justify-between">
                <div className="flex-1">
                  <p className="text-gray-500 text-sm">{stat.title}</p>
                  <p className="mt-2">{stat.value}</p>
                  <p className="text-gray-400 text-xs mt-1">{stat.change}</p>
                </div>
                <div className={`${stat.color} p-3 rounded-lg`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Orders */}
        <div className="lg:col-span-2 bg-white rounded-lg shadow">
          <div className="p-6 border-b">
            <h2>Pesanan Terbaru</h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b">
                <tr>
                  <th className="px-6 py-3 text-left text-xs text-gray-500">ID</th>
                  <th className="px-6 py-3 text-left text-xs text-gray-500">Siswa</th>
                  <th className="px-6 py-3 text-left text-xs text-gray-500">Kelas</th>
                  <th className="px-6 py-3 text-left text-xs text-gray-500">Menu</th>
                  <th className="px-6 py-3 text-left text-xs text-gray-500">Waktu</th>
                  <th className="px-6 py-3 text-left text-xs text-gray-500">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {recentOrders.map((order) => (
                  <tr key={order.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 text-sm text-gray-900">#{order.id}</td>
                    <td className="px-6 py-4 text-sm text-gray-900">{order.student}</td>
                    <td className="px-6 py-4 text-sm text-gray-600">{order.class}</td>
                    <td className="px-6 py-4 text-sm text-gray-600">{order.menu}</td>
                    <td className="px-6 py-4 text-sm text-gray-600">{order.time}</td>
                    <td className="px-6 py-4">
                      <span
                        className={`inline-flex px-2 py-1 rounded-full text-xs ${
                          order.status === 'Selesai'
                            ? 'bg-green-100 text-green-800'
                            : order.status === 'Proses'
                            ? 'bg-blue-100 text-blue-800'
                            : 'bg-yellow-100 text-yellow-800'
                        }`}
                      >
                        {order.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Popular Menu */}
        <div className="bg-white rounded-lg shadow">
          <div className="p-6 border-b">
            <h2>Menu Populer</h2>
            <p className="text-sm text-gray-500 mt-1">Berdasarkan pesanan hari ini</p>
          </div>
          <div className="p-6 space-y-4">
            {popularMenu.map((item, index) => (
              <div key={index}>
                <div className="flex items-center justify-between mb-1">
                  <span className="text-sm text-gray-900">{item.name}</span>
                  <span className="text-sm text-gray-500">{item.orders} pesanan</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className="bg-blue-600 h-2 rounded-full"
                    style={{ width: `${item.percentage}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
