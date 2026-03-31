'use client';

import { useState, useEffect } from 'react';
import { createClient } from '@/lib/supabase/client';
import { Order } from '@/types';
import { Card, CardBody } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Modal } from '@/components/ui/Modal';
import { useToast } from '@/components/ui/Toast';
import { ListSkeleton } from '@/components/ui/Loading';
import { Search, Eye, Truck, CheckCircle } from 'lucide-react';
import { formatPrice, formatDate } from '@/lib/utils';

const statusConfig: Record<string, { label: string; variant: 'default' | 'primary' | 'success' | 'warning' | 'danger' }> = {
  pending: { label: '待支付', variant: 'warning' },
  paid: { label: '已支付', variant: 'primary' },
  shipped: { label: '已发货', variant: 'primary' },
  delivered: { label: '已完成', variant: 'success' },
  cancelled: { label: '已取消', variant: 'danger' },
};

export default function AdminOrdersPage() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
  const { showToast } = useToast();
  const supabase = createClient();

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from('orders')
      .select('*, order_items(*, product:products(*))')
      .order('created_at', { ascending: false });

    if (!error && data) {
      setOrders(data);
    } else {
      setOrders(mockOrders);
    }
    setLoading(false);
  };

  const handleUpdateStatus = async (orderId: string, newStatus: string) => {
    try {
      const { error } = await supabase
        .from('orders')
        .update({ status: newStatus, updated_at: new Date().toISOString() })
        .eq('id', orderId);

      if (error) throw error;

      setOrders(
        orders.map((o) =>
          o.id === orderId ? { ...o, status: newStatus as Order['status'] } : o
        )
      );
      showToast('订单状态已更新', 'success');
    } catch (error) {
      showToast('更新失败', 'error');
    }
  };

  const filteredOrders = orders.filter((order) => {
    const matchesSearch =
      order.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      order.order_items?.some((item) =>
        item.product?.title.toLowerCase().includes(searchQuery.toLowerCase())
      );
    const matchesStatus = statusFilter === 'all' || order.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-[#1A1A2E]">订单管理</h1>
        <p className="text-[#6B7280] mt-1">管理平台所有订单</p>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-4">
        <Input
          placeholder="搜索订单..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          icon={<Search className="w-4 h-4" />}
          className="max-w-md"
        />
        <div className="flex gap-2 overflow-x-auto pb-2 sm:pb-0">
          {[
            { id: 'all', name: '全部' },
            { id: 'pending', name: '待支付' },
            { id: 'paid', name: '已支付' },
            { id: 'shipped', name: '已发货' },
            { id: 'delivered', name: '已完成' },
          ].map((status) => (
            <button
              key={status.id}
              onClick={() => setStatusFilter(status.id)}
              className={`px-3 py-1.5 rounded-lg text-sm font-medium whitespace-nowrap transition-colors ${
                statusFilter === status.id
                  ? 'bg-[#1A1A2E] text-white'
                  : 'bg-white border border-[#E5E7EB] text-[#6B7280] hover:border-[#1A1A2E]'
              }`}
            >
              {status.name}
            </button>
          ))}
        </div>
      </div>

      {/* Orders Table */}
      <Card>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-[#E5E7EB]">
                <th className="text-left text-sm font-medium text-[#6B7280] px-4 py-3">
                  订单号
                </th>
                <th className="text-left text-sm font-medium text-[#6B7280] px-4 py-3">
                  商品
                </th>
                <th className="text-left text-sm font-medium text-[#6B7280] px-4 py-3">
                  金额
                </th>
                <th className="text-left text-sm font-medium text-[#6B7280] px-4 py-3">
                  状态
                </th>
                <th className="text-left text-sm font-medium text-[#6B7280] px-4 py-3">
                  时间
                </th>
                <th className="text-right text-sm font-medium text-[#6B7280] px-4 py-3">
                  操作
                </th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr>
                  <td colSpan={6} className="px-4 py-8">
                    <ListSkeleton count={5} />
                  </td>
                </tr>
              ) : filteredOrders.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-4 py-8 text-center text-[#6B7280]">
                    暂无订单
                  </td>
                </tr>
              ) : (
                filteredOrders.map((order) => (
                  <tr
                    key={order.id}
                    className="border-b border-[#E5E7EB] last:border-0 hover:bg-gray-50"
                  >
                    <td className="px-4 py-3">
                      <span className="text-sm font-medium text-[#1A1A2E]">
                        {order.id.slice(0, 8).toUpperCase()}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <div className="text-sm text-[#6B7280]">
                        {order.order_items?.length || 0} 件商品
                      </div>
                    </td>
                    <td className="px-4 py-3 text-sm font-medium text-[#E94560]">
                      {formatPrice(order.total_amount)}
                    </td>
                    <td className="px-4 py-3">
                      <Badge variant={statusConfig[order.status]?.variant || 'default'} size="sm">
                        {statusConfig[order.status]?.label || order.status}
                      </Badge>
                    </td>
                    <td className="px-4 py-3 text-sm text-[#6B7280]">
                      {formatDate(order.created_at)}
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center justify-end gap-2">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => setSelectedOrder(order)}
                        >
                          <Eye className="w-4 h-4" />
                        </Button>
                        {order.status === 'paid' && (
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => handleUpdateStatus(order.id, 'shipped')}
                          >
                            <Truck className="w-4 h-4" />
                          </Button>
                        )}
                        {order.status === 'shipped' && (
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => handleUpdateStatus(order.id, 'delivered')}
                          >
                            <CheckCircle className="w-4 h-4" />
                          </Button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </Card>

      {/* Order Detail Modal */}
      <Modal
        isOpen={!!selectedOrder}
        onClose={() => setSelectedOrder(null)}
        title="订单详情"
        size="lg"
      >
        {selectedOrder && (
          <div className="space-y-6">
            {/* Order Info */}
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <span className="text-[#6B7280]">订单号</span>
                <p className="font-medium text-[#1A1A2E]">
                  {selectedOrder.id.slice(0, 8).toUpperCase()}
                </p>
              </div>
              <div>
                <span className="text-[#6B7280]">订单状态</span>
                <p className="font-medium">
                  <Badge variant={statusConfig[selectedOrder.status]?.variant || 'default'}>
                    {statusConfig[selectedOrder.status]?.label}
                  </Badge>
                </p>
              </div>
              <div>
                <span className="text-[#6B7280]">下单时间</span>
                <p className="font-medium text-[#1A1A2E]">
                  {formatDate(selectedOrder.created_at)}
                </p>
              </div>
              <div>
                <span className="text-[#6B7280]">订单金额</span>
                <p className="font-medium text-[#E94560]">
                  {formatPrice(selectedOrder.total_amount)}
                </p>
              </div>
            </div>

            {/* Shipping Address */}
            <div>
              <h3 className="text-sm font-medium text-[#1A1A2E] mb-2">收货地址</h3>
              <div className="p-3 bg-gray-50 rounded-lg text-sm">
                <p>{selectedOrder.shipping_address.name}</p>
                <p>{selectedOrder.shipping_address.phone}</p>
                <p className="text-[#6B7280]">
                  {selectedOrder.shipping_address.province}
                  {selectedOrder.shipping_address.city}
                  {selectedOrder.shipping_address.district}
                  {selectedOrder.shipping_address.detail}
                </p>
              </div>
            </div>

            {/* Order Items */}
            <div>
              <h3 className="text-sm font-medium text-[#1A1A2E] mb-2">商品清单</h3>
              <div className="space-y-3">
                {selectedOrder.order_items?.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg"
                  >
                    {item.product?.images?.[0] && (
                      <img
                        src={item.product.images[0]}
                        alt={item.product.title}
                        className="w-12 h-12 rounded object-cover"
                      />
                    )}
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-[#1A1A2E] truncate">
                        {item.product?.title}
                      </p>
                      <p className="text-xs text-[#6B7280]">x{item.quantity}</p>
                    </div>
                    <span className="text-sm font-medium text-[#E94560]">
                      {formatPrice(item.price * item.quantity)}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Actions */}
            <div className="flex gap-3 pt-4 border-t border-[#E5E7EB]">
              {selectedOrder.status === 'pending' && (
                <Button
                  variant="danger"
                  className="flex-1"
                  onClick={() => {
                    handleUpdateStatus(selectedOrder.id, 'cancelled');
                    setSelectedOrder(null);
                  }}
                >
                  取消订单
                </Button>
              )}
              {selectedOrder.status === 'paid' && (
                <Button
                  className="flex-1"
                  onClick={() => {
                    handleUpdateStatus(selectedOrder.id, 'shipped');
                    setSelectedOrder(null);
                  }}
                >
                  <Truck className="w-4 h-4 mr-2" />
                  发货
                </Button>
              )}
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}

// Mock data
const mockOrders: Order[] = [
  {
    id: '1a2b3c4d5e6f7g8h',
    user_id: '1',
    status: 'delivered',
    total_amount: 134,
    shipping_address: {
      name: '张三',
      phone: '13800138000',
      province: '北京市',
      city: '北京市',
      district: '朝阳区',
      detail: '建国路88号1号楼',
    },
    created_at: '2024-03-10T10:00:00Z',
    updated_at: '2024-03-12T15:30:00Z',
    order_items: [
      {
        id: '1',
        order_id: '1a2b3c4d5e6f7g8h',
        product_id: '1',
        quantity: 1,
        price: 99,
        product: {
          id: '1',
          user_id: '1',
          title: '小米无线蓝牙耳机 AirDots',
          description: '',
          price: 99,
          images: ['https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=400&h=400&fit=crop'],
          video_url: null,
          stock: 5,
          status: 'active',
          category: '数码电子',
          created_at: '2024-03-15T10:00:00Z',
          updated_at: '2024-03-15T10:00:00Z',
        },
      },
    ],
  },
  {
    id: '2b3c4d5e6f7g8h9i',
    user_id: '2',
    status: 'shipped',
    total_amount: 89,
    shipping_address: {
      name: '李四',
      phone: '13900139000',
      province: '上海市',
      city: '上海市',
      district: '浦东新区',
      detail: '世纪大道100号',
    },
    created_at: '2024-03-14T10:00:00Z',
    updated_at: '2024-03-15T10:00:00Z',
    order_items: [
      {
        id: '2',
        order_id: '2b3c4d5e6f7g8h9i',
        product_id: '4',
        quantity: 1,
        price: 89,
        product: {
          id: '4',
          user_id: '4',
          title: '男士休闲运动鞋',
          description: '',
          price: 89,
          images: ['https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=400&fit=crop'],
          video_url: null,
          stock: 1,
          status: 'active',
          category: '服饰鞋包',
          created_at: '2024-03-12T12:00:00Z',
          updated_at: '2024-03-12T12:00:00Z',
        },
      },
    ],
  },
  {
    id: '3c4d5e6f7g8h9i0j',
    user_id: '3',
    status: 'pending',
    total_amount: 299,
    shipping_address: {
      name: '王五',
      phone: '13700137000',
      province: '广东省',
      city: '深圳市',
      district: '南山区',
      detail: '科技园南路88号',
    },
    created_at: '2024-03-16T10:00:00Z',
    updated_at: '2024-03-16T10:00:00Z',
    order_items: [
      {
        id: '3',
        order_id: '3c4d5e6f7g8h9i0j',
        product_id: '5',
        quantity: 1,
        price: 299,
        product: {
          id: '5',
          user_id: '5',
          title: '便携式投影仪',
          description: '',
          price: 299,
          images: ['https://images.unsplash.com/photo-1478737270239-2f02b77fc618?w=400&h=400&fit=crop'],
          video_url: null,
          stock: 2,
          status: 'active',
          category: '数码电子',
          created_at: '2024-03-11T09:00:00Z',
          updated_at: '2024-03-11T09:00:00Z',
        },
      },
    ],
  },
];
