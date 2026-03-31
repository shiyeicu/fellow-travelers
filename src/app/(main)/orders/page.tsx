'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { createClient } from '@/lib/supabase/client';
import { useAuth } from '@/contexts/AuthContext';
import { Order } from '@/types';
import { Card, CardBody } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { EmptyState } from '@/components/ui/Empty';
import { ListSkeleton } from '@/components/ui/Loading';
import { ShoppingBag, Package, ChevronRight, Clock } from 'lucide-react';
import { formatPrice, formatDate } from '@/lib/utils';

const statusLabels: Record<string, { label: string; variant: 'default' | 'primary' | 'success' | 'warning' | 'danger' }> = {
  pending: { label: '待支付', variant: 'warning' },
  paid: { label: '已支付', variant: 'primary' },
  shipped: { label: '已发货', variant: 'primary' },
  delivered: { label: '已完成', variant: 'success' },
  cancelled: { label: '已取消', variant: 'danger' },
};

export default function OrdersPage() {
  const router = useRouter();
  const { user, loading: authLoading } = useAuth();
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('all');

  useEffect(() => {
    if (!authLoading && !user) {
      router.push('/login');
      return;
    }

    if (user) {
      fetchOrders();
    }
  }, [user, authLoading]);

  const fetchOrders = async () => {
    setLoading(true);
    const supabase = createClient();

    const { data, error } = await supabase
      .from('orders')
      .select('*, order_items(*, product:products(*))')
      .eq('user_id', user?.id)
      .order('created_at', { ascending: false });

    if (!error && data) {
      setOrders(data);
    } else {
      setOrders(mockOrders);
    }
    setLoading(false);
  };

  const filteredOrders = activeTab === 'all'
    ? orders
    : orders.filter(order => order.status === activeTab);

  if (authLoading || loading) {
    return (
      <div className="min-h-screen bg-[#FAFBFC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <ListSkeleton count={3} />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FAFBFC]">
      {/* Header */}
      <div className="bg-white border-b border-[#E5E7EB]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <h1 className="text-2xl font-bold text-[#1A1A2E]">我的订单</h1>
          <p className="text-[#6B7280] mt-1">查看和管理你的订单</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Tabs */}
        <div className="flex gap-2 mb-8 overflow-x-auto pb-2">
          {[
            { id: 'all', name: '全部' },
            { id: 'pending', name: '待支付' },
            { id: 'paid', name: '已支付' },
            { id: 'shipped', name: '已发货' },
            { id: 'delivered', name: '已完成' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-colors ${
                activeTab === tab.id
                  ? 'bg-[#1A1A2E] text-white'
                  : 'bg-white border border-[#E5E7EB] text-[#6B7280] hover:border-[#1A1A2E]'
              }`}
            >
              {tab.name}
            </button>
          ))}
        </div>

        {/* Orders */}
        {filteredOrders.length === 0 ? (
          <EmptyState
            icon={<ShoppingBag className="w-full h-full" />}
            title="暂无订单"
            description="你还没有创建任何订单，去逛逛发现好物吧"
            action={{
              label: '去逛逛',
              onClick: () => router.push('/products'),
            }}
          />
        ) : (
          <div className="space-y-4">
            {filteredOrders.map((order) => (
              <Card key={order.id} className="hover:border-[#1A1A2E]">
                <CardBody>
                  {/* Order Header */}
                  <div className="flex items-center justify-between pb-4 border-b border-[#E5E7EB]">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 bg-[#FAFBFC] rounded-lg flex items-center justify-center">
                        <Package className="w-5 h-5 text-[#6B7280]" />
                      </div>
                      <div>
                        <p className="text-sm text-[#6B7280]">
                          订单号：{order.id.slice(0, 8).toUpperCase()}
                        </p>
                        <p className="text-xs text-[#9CA3AF] flex items-center gap-1">
                          <Clock className="w-3 h-3" />
                          {formatDate(order.created_at)}
                        </p>
                      </div>
                    </div>
                    <Badge variant={statusLabels[order.status]?.variant || 'default'}>
                      {statusLabels[order.status]?.label || order.status}
                    </Badge>
                  </div>

                  {/* Order Items */}
                  <div className="py-4 space-y-3">
                    {order.order_items?.map((item) => (
                      <div key={item.id} className="flex items-center gap-3">
                        {item.product?.images?.[0] && (
                          <img
                            src={item.product.images[0]}
                            alt={item.product.title}
                            className="w-16 h-16 object-cover rounded-lg"
                          />
                        )}
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium text-[#1A1A2E] truncate">
                            {item.product?.title}
                          </p>
                          <p className="text-xs text-[#6B7280]">
                            x{item.quantity}
                          </p>
                        </div>
                        <span className="text-sm font-medium text-[#E94560]">
                          {formatPrice(item.price * item.quantity)}
                        </span>
                      </div>
                    ))}
                  </div>

                  {/* Order Footer */}
                  <div className="flex items-center justify-between pt-4 border-t border-[#E5E7EB]">
                    <span className="text-lg font-bold text-[#1A1A2E]">
                      合计：<span className="text-[#E94560]">{formatPrice(order.total_amount)}</span>
                    </span>
                    <div className="flex gap-2">
                      {order.status === 'pending' && (
                        <Button size="sm" onClick={() => {}}>
                          去支付
                        </Button>
                      )}
                      <Link href={`/orders/${order.id}`}>
                        <Button variant="ghost" size="sm">
                          查看详情
                          <ChevronRight className="w-4 h-4 ml-1" />
                        </Button>
                      </Link>
                    </div>
                  </div>
                </CardBody>
              </Card>
            ))}
          </div>
        )}
      </div>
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
          description: '全新未拆封，支持蓝牙5.0',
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
      {
        id: '2',
        order_id: '1a2b3c4d5e6f7g8h',
        product_id: '2',
        quantity: 1,
        price: 35,
        product: {
          id: '2',
          user_id: '2',
          title: '《Python编程：从入门到实践》',
          description: '二手书，九成新',
          price: 35,
          images: ['https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=400&h=400&fit=crop'],
          video_url: null,
          stock: 1,
          status: 'active',
          category: '图书文具',
          created_at: '2024-03-14T08:30:00Z',
          updated_at: '2024-03-14T08:30:00Z',
        },
      },
    ],
  },
  {
    id: '2b3c4d5e6f7g8h9i',
    user_id: '1',
    status: 'shipped',
    total_amount: 89,
    shipping_address: {
      name: '张三',
      phone: '13800138000',
      province: '北京市',
      city: '北京市',
      district: '朝阳区',
      detail: '建国路88号1号楼',
    },
    created_at: '2024-03-14T10:00:00Z',
    updated_at: '2024-03-15T10:00:00Z',
    order_items: [
      {
        id: '3',
        order_id: '2b3c4d5e6f7g8h9i',
        product_id: '4',
        quantity: 1,
        price: 89,
        product: {
          id: '4',
          user_id: '4',
          title: '男士休闲运动鞋',
          description: '码数42，九成新',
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
    user_id: '1',
    status: 'pending',
    total_amount: 299,
    shipping_address: {
      name: '张三',
      phone: '13800138000',
      province: '北京市',
      city: '北京市',
      district: '朝阳区',
      detail: '建国路88号1号楼',
    },
    created_at: '2024-03-16T10:00:00Z',
    updated_at: '2024-03-16T10:00:00Z',
    order_items: [
      {
        id: '4',
        order_id: '3c4d5e6f7g8h9i0j',
        product_id: '5',
        quantity: 1,
        price: 299,
        product: {
          id: '5',
          user_id: '5',
          title: '便携式投影仪',
          description: '家用小型投影仪，支持手机投屏',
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
