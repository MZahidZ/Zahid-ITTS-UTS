import { useState } from 'react';
import { Plus, Search, X, Clock } from 'lucide-react';

interface Order {
  id: string;
  studentName: string;
  studentClass: string;
  items: { name: string; price: number; quantity: number }[];
  total: number;
  status: 'Menunggu' | 'Proses' | 'Selesai' | 'Dibatalkan';
  orderTime: string;
  completedTime?: string;
}

export function OrderManagement() {
  const [orders, setOrders] = useState<Order[]>([
    {
      id: '001',
      studentName: 'Ahmad Rizki',
      studentClass: '7A',
      items: [
        { name: 'Nasi Goreng', price: 15000, quantity: 1 },
        { name: 'Es Teh', price: 3000, quantity: 1 },
      ],
      total: 18000,
      status: 'Selesai',
      orderTime: '07:30',
      completedTime: '07:45',
    },
    {
      id: '002',
      studentName: 'Siti Nurhaliza',
      studentClass: '8B',
      items: [
        { name: 'Mie Ayam', price: 12000, quantity: 1 },
        { name: 'Jus Jeruk', price: 8000, quantity: 1 },
      ],
      total: 20000,
      status: 'Selesai',
      orderTime: '07:45',
      completedTime: '08:00',
    },
    {
      id: '003',
      studentName: 'Budi Santoso',
      studentClass: '9C',
      items: [{ name: 'Nasi Kuning', price: 13000, quantity: 1 }],
      total: 13000,
      status: 'Proses',
      orderTime: '08:00',
    },
    {
      id: '004',
      studentName: 'Dewi Lestari',
      studentClass: '7B',
      items: [
        { name: 'Soto Ayam', price: 14000, quantity: 1 },
        { name: 'Es Teh', price: 3000, quantity: 1 },
      ],
      total: 17000,
      status: 'Proses',
      orderTime: '08:15',
    },
    {
      id: '005',
      studentName: 'Rudi Hermawan',
      studentClass: '8A',
      items: [
        { name: 'Ayam Geprek', price: 18000, quantity: 1 },
        { name: 'Jus Alpukat', price: 10000, quantity: 1 },
      ],
      total: 28000,
      status: 'Menunggu',
      orderTime: '08:20',
    },
  ]);

  const [searchQuery, setSearchQuery] = useState('');
  const [filterStatus, setFilterStatus] = useState('Semua');
  const [showDetailModal, setShowDetailModal] = useState(false);
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
  const [showNewOrderModal, setShowNewOrderModal] = useState(false);

  const statuses = ['Semua', 'Menunggu', 'Proses', 'Selesai', 'Dibatalkan'];

  const filteredOrders = orders.filter((order) => {
    const matchesSearch =
      order.studentName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      order.id.includes(searchQuery) ||
      order.studentClass.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = filterStatus === 'Semua' || order.status === filterStatus;
    return matchesSearch && matchesStatus;
  });

  const updateOrderStatus = (orderId: string, newStatus: Order['status']) => {
    setOrders(
      orders.map((order) => {
        if (order.id === orderId) {
          return {
            ...order,
            status: newStatus,
            completedTime: newStatus === 'Selesai' ? new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' }) : order.completedTime,
          };
        }
        return order;
      })
    );
  };

  const openOrderDetail = (order: Order) => {
    setSelectedOrder(order);
    setShowDetailModal(true);
  };

  const getStatusColor = (status: Order['status']) => {
    switch (status) {
      case 'Menunggu':
        return 'bg-yellow-100 text-yellow-800';
      case 'Proses':
        return 'bg-blue-100 text-blue-800';
      case 'Selesai':
        return 'bg-green-100 text-green-800';
      case 'Dibatalkan':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row gap-4 justify-between items-start sm:items-center">
        <div>
          <h2>Manajemen Pesanan</h2>
          <p className="text-gray-500 text-sm mt-1">Kelola pesanan makanan dan minuman</p>
        </div>
        <button
          onClick={() => setShowNewOrderModal(true)}
          className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
        >
          <Plus className="w-4 h-4" />
          Pesanan Baru
        </button>
      </div>

      {/* Search and Filter */}
      <div className="bg-white rounded-lg shadow p-4 space-y-4">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type="text"
            placeholder="Cari pesanan berdasarkan ID, nama siswa, atau kelas..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
        <div className="flex gap-2 flex-wrap">
          {statuses.map((status) => (
            <button
              key={status}
              onClick={() => setFilterStatus(status)}
              className={`px-4 py-2 rounded-lg text-sm transition-colors ${
                filterStatus === status
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {status}
            </button>
          ))}
        </div>
      </div>

      {/* Orders Table */}
      <div className="bg-white rounded-lg shadow overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b">
              <tr>
                <th className="px-6 py-3 text-left text-xs text-gray-500">ID</th>
                <th className="px-6 py-3 text-left text-xs text-gray-500">Siswa</th>
                <th className="px-6 py-3 text-left text-xs text-gray-500">Kelas</th>
                <th className="px-6 py-3 text-left text-xs text-gray-500">Total</th>
                <th className="px-6 py-3 text-left text-xs text-gray-500">Waktu</th>
                <th className="px-6 py-3 text-left text-xs text-gray-500">Status</th>
                <th className="px-6 py-3 text-left text-xs text-gray-500">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {filteredOrders.map((order) => (
                <tr key={order.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 text-sm text-gray-900">#{order.id}</td>
                  <td className="px-6 py-4 text-sm text-gray-900">{order.studentName}</td>
                  <td className="px-6 py-4 text-sm text-gray-600">{order.studentClass}</td>
                  <td className="px-6 py-4 text-sm text-gray-900">
                    Rp {order.total.toLocaleString('id-ID')}
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-600">
                    <div className="flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {order.orderTime}
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex px-2 py-1 rounded-full text-xs ${getStatusColor(order.status)}`}>
                      {order.status}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => openOrderDetail(order)}
                        className="text-sm text-blue-600 hover:underline"
                      >
                        Detail
                      </button>
                      {order.status === 'Menunggu' && (
                        <button
                          onClick={() => updateOrderStatus(order.id, 'Proses')}
                          className="text-sm text-green-600 hover:underline"
                        >
                          Proses
                        </button>
                      )}
                      {order.status === 'Proses' && (
                        <button
                          onClick={() => updateOrderStatus(order.id, 'Selesai')}
                          className="text-sm text-green-600 hover:underline"
                        >
                          Selesai
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Order Detail Modal */}
      {showDetailModal && selectedOrder && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg shadow-xl max-w-md w-full">
            <div className="flex items-center justify-between p-6 border-b">
              <h3>Detail Pesanan #{selectedOrder.id}</h3>
              <button
                onClick={() => setShowDetailModal(false)}
                className="text-gray-400 hover:text-gray-600"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6 space-y-4">
              <div>
                <p className="text-sm text-gray-500">Siswa</p>
                <p className="mt-1">{selectedOrder.studentName} ({selectedOrder.studentClass})</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Waktu Pemesanan</p>
                <p className="mt-1">{selectedOrder.orderTime}</p>
              </div>
              {selectedOrder.completedTime && (
                <div>
                  <p className="text-sm text-gray-500">Waktu Selesai</p>
                  <p className="mt-1">{selectedOrder.completedTime}</p>
                </div>
              )}
              <div>
                <p className="text-sm text-gray-500 mb-2">Item Pesanan</p>
                <div className="space-y-2">
                  {selectedOrder.items.map((item, index) => (
                    <div key={index} className="flex items-center justify-between bg-gray-50 p-3 rounded-lg">
                      <div>
                        <p className="text-sm">{item.name}</p>
                        <p className="text-xs text-gray-500">x{item.quantity}</p>
                      </div>
                      <p className="text-sm">Rp {(item.price * item.quantity).toLocaleString('id-ID')}</p>
                    </div>
                  ))}
                </div>
              </div>
              <div className="border-t pt-4">
                <div className="flex items-center justify-between">
                  <span>Total</span>
                  <span>Rp {selectedOrder.total.toLocaleString('id-ID')}</span>
                </div>
              </div>
              <div className="flex gap-3 pt-4">
                {selectedOrder.status === 'Menunggu' && (
                  <>
                    <button
                      onClick={() => {
                        updateOrderStatus(selectedOrder.id, 'Dibatalkan');
                        setShowDetailModal(false);
                      }}
                      className="flex-1 px-4 py-2 border border-red-300 text-red-600 rounded-lg hover:bg-red-50 transition-colors"
                    >
                      Batalkan
                    </button>
                    <button
                      onClick={() => {
                        updateOrderStatus(selectedOrder.id, 'Proses');
                        setShowDetailModal(false);
                      }}
                      className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                    >
                      Mulai Proses
                    </button>
                  </>
                )}
                {selectedOrder.status === 'Proses' && (
                  <button
                    onClick={() => {
                      updateOrderStatus(selectedOrder.id, 'Selesai');
                      setShowDetailModal(false);
                    }}
                    className="w-full px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
                  >
                    Tandai Selesai
                  </button>
                )}
                {(selectedOrder.status === 'Selesai' || selectedOrder.status === 'Dibatalkan') && (
                  <button
                    onClick={() => setShowDetailModal(false)}
                    className="w-full px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors"
                  >
                    Tutup
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* New Order Modal */}
      {showNewOrderModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg shadow-xl max-w-md w-full">
            <div className="flex items-center justify-between p-6 border-b">
              <h3>Pesanan Baru</h3>
              <button
                onClick={() => setShowNewOrderModal(false)}
                className="text-gray-400 hover:text-gray-600"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6">
              <p className="text-gray-600 text-center">
                Fitur pembuatan pesanan baru sedang dalam pengembangan.
              </p>
              <button
                onClick={() => setShowNewOrderModal(false)}
                className="w-full mt-4 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                Tutup
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
