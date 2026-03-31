'use client';

import { useState, useEffect } from 'react';
import { createClient } from '@/lib/supabase/client';
import { Card, CardBody } from '@/components/ui/Card';
import { Users, Package, ShoppingCart, TrendingUp } from 'lucide-react';

interface Stats {
  totalUsers: number;
  totalProducts: number;
  totalOrders: number;
  totalRevenue: number;
}

export default function AdminDashboard() {
  const [stats, setStats] = useState<Stats>({
    totalUsers: 0,
    totalProducts: 0,
    totalOrders: 0,
    totalRevenue: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    setLoading(true);
    const supabase = createClient();

    try {
      const [usersRes, productsRes, ordersRes] = await Promise.all([
        supabase.from('users').select('id', { count: 'exact' }),
        supabase.from('products').select('id', { count: 'exact' }),
        supabase.from('orders').select('total_amount'),
      ]);

      const totalRevenue = ordersRes.data?.reduce((sum, order) => sum + order.total_amount, 0) || 0;

      setStats({
        totalUsers: usersRes.count || 0,
        totalProducts: productsRes.count || 0,
        totalOrders: ordersRes.data?.length || 0,
        totalRevenue,
      });
    } catch (error) {
      // Mock data
      setStats({
        totalUsers: 1256,
        totalProducts: 342,
        totalOrders: 89,
        totalRevenue: 15890,
      });
    }
    setLoading(false);
  };

  const statCards = [
    {
      label: '用户总数',
      value: stats.totalUsers.toLocaleString(),
      icon: Users,
      color: 'bg-blue-50 text-blue-600',
      change: '+12%',
    },
    {
      label: '商品总数',
      value: stats.totalProducts.toLocaleString(),
      icon: Package,
      color: 'bg-purple-50 text-purple-600',
      change: '+8%',
    },
    {
      label: '订单总数',
      value: stats.totalOrders.toLocaleString(),
      icon: ShoppingCart,
      color: 'bg-green-50 text-green-600',
      change: '+23%',
    },
    {
      label: '总收入',
      value: `¥${stats.totalRevenue.toLocaleString()}`,
      icon: TrendingUp,
      color: 'bg-orange-50 text-orange-600',
      change: '+15%',
    },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-[#1A1A2E]">仪表盘</h1>
        <p className="text-[#6B7280] mt-1">平台数据概览</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {statCards.map((stat) => (
          <Card key={stat.label}>
            <CardBody>
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm text-[#6B7280]">{stat.label}</p>
                  <p className="text-2xl font-bold text-[#1A1A2E] mt-1">
                    {loading ? '-' : stat.value}
                  </p>
                </div>
                <div className={`p-3 rounded-xl ${stat.color}`}>
                  <stat.icon className="w-6 h-6" />
                </div>
              </div>
              <p className="text-sm text-[#10B981] mt-3">
                较上月 {stat.change}
              </p>
            </CardBody>
          </Card>
        ))}
      </div>

      {/* Recent Activity */}
      <div className="grid lg:grid-cols-2 gap-6">
        <Card>
          <CardBody>
            <h2 className="text-lg font-semibold text-[#1A1A2E] mb-4">最近订单</h2>
            <div className="space-y-4">
              {[
                { id: 'ORD001', user: '张三', amount: 299, status: '待处理' },
                { id: 'ORD002', user: '李四', amount: 158, status: '已发货' },
                { id: 'ORD003', user: '王五', amount: 89, status: '已完成' },
              ].map((order) => (
                <div
                  key={order.id}
                  className="flex items-center justify-between py-3 border-b border-[#E5E7EB] last:border-0"
                >
                  <div>
                    <p className="text-sm font-medium text-[#1A1A2E]">{order.id}</p>
                    <p className="text-xs text-[#6B7280]">{order.user}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-medium text-[#E94560]">¥{order.amount}</p>
                    <p className="text-xs text-[#6B7280]">{order.status}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardBody>
        </Card>

        <Card>
          <CardBody>
            <h2 className="text-lg font-semibold text-[#1A1A2E] mb-4">热门商品</h2>
            <div className="space-y-4">
              {[
                { name: '小米无线蓝牙耳机', sales: 156 },
                { name: '便携式投影仪', sales: 89 },
                { name: 'Python编程书籍', sales: 67 },
              ].map((product, index) => (
                <div
                  key={product.name}
                  className="flex items-center justify-between py-3 border-b border-[#E5E7EB] last:border-0"
                >
                  <div className="flex items-center gap-3">
                    <span className="w-6 h-6 bg-[#FAFBFC] rounded-full flex items-center justify-center text-xs font-medium text-[#6B7280]">
                      {index + 1}
                    </span>
                    <p className="text-sm font-medium text-[#1A1A2E]">{product.name}</p>
                  </div>
                  <p className="text-sm text-[#6B7280]">{product.sales} 件</p>
                </div>
              ))}
            </div>
          </CardBody>
        </Card>
      </div>
    </div>
  );
}
