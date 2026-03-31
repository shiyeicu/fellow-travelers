'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useCart } from '@/contexts/CartContext';
import { useAuth } from '@/contexts/AuthContext';
import { useToast } from '@/components/ui/Toast';
import { Card, CardBody } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { Input } from '@/components/ui/Input';
import { Modal } from '@/components/ui/Modal';
import { EmptyState } from '@/components/ui/Empty';
import { ShoppingBag, Trash2, Plus, Minus, ArrowLeft, CreditCard } from 'lucide-react';
import { formatPrice } from '@/lib/utils';

export default function CartPage() {
  const router = useRouter();
  const { items, removeItem, updateQuantity, totalAmount, totalItems } = useCart();
  const { user } = useAuth();
  const { showToast } = useToast();
  const [checkoutModalOpen, setCheckoutModalOpen] = useState(false);
  const [address, setAddress] = useState({
    name: user?.nickname || '',
    phone: '',
    province: '',
    city: '',
    district: '',
    detail: '',
  });

  const handleCheckout = () => {
    if (!user) {
      showToast('请先登录', 'warning');
      router.push('/login');
      return;
    }

    if (!address.name || !address.phone || !address.detail) {
      showToast('请填写完整的收货信息', 'warning');
      return;
    }

    // Simulate checkout
    showToast('订单提交成功！', 'success');
    setCheckoutModalOpen(false);
    router.push('/orders');
  };

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-[#FAFBFC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <EmptyState
            icon={<ShoppingBag className="w-full h-full" />}
            title="购物车是空的"
            description="去发现一些好物吧，这里有很多性价比高的商品等你发现"
            action={{
              label: '去逛逛',
              onClick: () => router.push('/products'),
            }}
          />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FAFBFC]">
      {/* Header */}
      <div className="bg-white border-b border-[#E5E7EB]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex items-center gap-4">
            <Link href="/products" className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
              <ArrowLeft className="w-5 h-5 text-[#6B7280]" />
            </Link>
            <div>
              <h1 className="text-2xl font-bold text-[#1A1A2E]">购物车</h1>
              <p className="text-sm text-[#6B7280]">共 {totalItems} 件商品</p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-4">
            {items.map((item) => (
              <Card key={item.id} className="hover:border-[#1A1A2E]">
                <CardBody>
                  <div className="flex gap-4">
                    {item.product?.images?.[0] && (
                      <img
                        src={item.product.images[0]}
                        alt={item.product.title}
                        className="w-24 h-24 object-cover rounded-lg flex-shrink-0"
                      />
                    )}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-4">
                        <div>
                          <Link
                            href={`/products/${item.product_id}`}
                            className="text-lg font-semibold text-[#1A1A2E] hover:text-[#0F3460] line-clamp-1"
                          >
                            {item.product?.title}
                          </Link>
                          <Badge variant="secondary" size="sm" className="mt-1">
                            {item.product?.category}
                          </Badge>
                        </div>
                        <button
                          onClick={() => removeItem(item.id)}
                          className="p-2 text-[#6B7280] hover:text-[#E94560] transition-colors"
                        >
                          <Trash2 className="w-5 h-5" />
                        </button>
                      </div>
                      <div className="flex items-end justify-between mt-4">
                        <span className="text-lg font-bold text-[#E94560]">
                          {formatPrice(item.product?.price || 0)}
                        </span>
                        <div className="flex items-center gap-3">
                          <button
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                            className="w-8 h-8 flex items-center justify-center border border-[#E5E7EB] rounded-lg hover:bg-gray-50 transition-colors"
                          >
                            <Minus className="w-4 h-4" />
                          </button>
                          <span className="w-8 text-center font-medium">{item.quantity}</span>
                          <button
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                            className="w-8 h-8 flex items-center justify-center border border-[#E5E7EB] rounded-lg hover:bg-gray-50 transition-colors"
                          >
                            <Plus className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardBody>
              </Card>
            ))}
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <Card className="sticky top-24">
              <CardBody>
                <h2 className="text-lg font-semibold text-[#1A1A2E] mb-4">订单摘要</h2>
                <div className="space-y-3 mb-6">
                  <div className="flex justify-between text-[#6B7280]">
                    <span>商品总价</span>
                    <span>{formatPrice(totalAmount)}</span>
                  </div>
                  <div className="flex justify-between text-[#6B7280]">
                    <span>运费</span>
                    <span className="text-[#10B981]">免运费</span>
                  </div>
                  <div className="border-t border-[#E5E7EB] pt-3 flex justify-between text-lg font-bold">
                    <span>合计</span>
                    <span className="text-[#E94560]">{formatPrice(totalAmount)}</span>
                  </div>
                </div>
                <Button
                  className="w-full"
                  size="lg"
                  onClick={() => setCheckoutModalOpen(true)}
                >
                  <CreditCard className="w-4 h-4 mr-2" />
                  去结算
                </Button>
              </CardBody>
            </Card>
          </div>
        </div>
      </div>

      {/* Checkout Modal */}
      <Modal
        isOpen={checkoutModalOpen}
        onClose={() => setCheckoutModalOpen(false)}
        title="确认订单"
        size="lg"
      >
        <div className="space-y-6">
          {/* Shipping Address */}
          <div>
            <h3 className="text-base font-semibold text-[#1A1A2E] mb-3">收货信息</h3>
            <div className="grid grid-cols-2 gap-4">
              <Input
                label="收货人姓名"
                placeholder="请输入收货人姓名"
                value={address.name}
                onChange={(e) => setAddress({ ...address, name: e.target.value })}
              />
              <Input
                label="手机号码"
                placeholder="请输入手机号码"
                value={address.phone}
                onChange={(e) => setAddress({ ...address, phone: e.target.value })}
              />
              <Input
                label="省份"
                placeholder="请输入省份"
                value={address.province}
                onChange={(e) => setAddress({ ...address, province: e.target.value })}
              />
              <Input
                label="城市"
                placeholder="请输入城市"
                value={address.city}
                onChange={(e) => setAddress({ ...address, city: e.target.value })}
              />
              <Input
                label="区县"
                placeholder="请输入区县"
                value={address.district}
                onChange={(e) => setAddress({ ...address, district: e.target.value })}
              />
              <Input
                label="详细地址"
                placeholder="请输入详细地址"
                value={address.detail}
                onChange={(e) => setAddress({ ...address, detail: e.target.value })}
              />
            </div>
          </div>

          {/* Order Items */}
          <div>
            <h3 className="text-base font-semibold text-[#1A1A2E] mb-3">商品清单</h3>
            <div className="space-y-3">
              {items.map((item) => (
                <div key={item.id} className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                  {item.product?.images?.[0] && (
                    <img
                      src={item.product.images[0]}
                      alt={item.product.title}
                      className="w-12 h-12 object-cover rounded"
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
                    {formatPrice((item.product?.price || 0) * item.quantity)}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Total */}
          <div className="border-t border-[#E5E7EB] pt-4">
            <div className="flex justify-between text-lg font-bold">
              <span>合计</span>
              <span className="text-[#E94560]">{formatPrice(totalAmount)}</span>
            </div>
          </div>

          {/* Actions */}
          <div className="flex gap-3">
            <Button
              variant="outline"
              className="flex-1"
              onClick={() => setCheckoutModalOpen(false)}
            >
              取消
            </Button>
            <Button className="flex-1" onClick={handleCheckout}>
              确认订单
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
