'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { createClient } from '@/lib/supabase/client';
import { Product } from '@/types';
import { Card, CardBody } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { EmptyProducts } from '@/components/ui/Empty';
import { CardSkeleton } from '@/components/ui/Loading';
import { Input } from '@/components/ui/Input';
import { Modal } from '@/components/ui/Modal';
import { useCart } from '@/contexts/CartContext';
import { useToast } from '@/components/ui/Toast';
import { useAuth } from '@/contexts/AuthContext';
import { Search, Plus, ShoppingCart, Heart, Filter } from 'lucide-react';
import { formatPrice } from '@/lib/utils';

const categories = [
  { id: 'all', name: '全部' },
  { id: 'electronics', name: '数码电子' },
  { id: 'daily', name: '生活用品' },
  { id: 'food', name: '食品饮料' },
  { id: 'books', name: '图书文具' },
  { id: 'fashion', name: '服饰鞋包' },
];

export default function ProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const { addItem } = useCart();
  const { showToast } = useToast();
  const { user } = useAuth();

  useEffect(() => {
    fetchProducts();
  }, [selectedCategory]);

  const fetchProducts = async () => {
    setLoading(true);
    const supabase = createClient();

    let query = supabase
      .from('products')
      .select('*, user:users(*)')
      .eq('status', 'active')
      .order('created_at', { ascending: false });

    if (selectedCategory !== 'all') {
      query = query.eq('category', selectedCategory);
    }

    const { data, error } = await query;

    if (!error && data) {
      setProducts(data);
    } else {
      setProducts(mockProducts);
    }
    setLoading(false);
  };

  const filteredProducts = products.filter(product =>
    product.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    product.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleAddToCart = (product: Product, e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();

    if (!user) {
      showToast('请先登录后再添加购物车', 'warning');
      return;
    }

    addItem(product);
    showToast('已添加到购物车', 'success');
  };

  return (
    <div className="min-h-screen bg-[#FAFBFC]">
      {/* Header */}
      <div className="bg-white border-b border-[#E5E7EB]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <h1 className="text-2xl font-bold text-[#1A1A2E]">好物分享</h1>
              <p className="text-[#6B7280] mt-1">发现高性价比的生活好物</p>
            </div>
            <Link href="/products/new">
              <Button>
                <Plus className="w-4 h-4 mr-2" />
                发布商品
              </Button>
            </Link>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Filters */}
        <div className="flex flex-col md:flex-row gap-4 mb-8">
          <div className="flex-1 max-w-md">
            <Input
              placeholder="搜索商品..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              icon={<Search className="w-4 h-4" />}
            />
          </div>
          <div className="flex gap-2 overflow-x-auto pb-2 md:pb-0">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-colors ${
                  selectedCategory === cat.id
                    ? 'bg-[#1A1A2E] text-white'
                    : 'bg-white border border-[#E5E7EB] text-[#6B7280] hover:border-[#1A1A2E]'
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>
        </div>

        {/* Content */}
        {loading ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {Array.from({ length: 8 }).map((_, i) => (
              <CardSkeleton key={i} />
            ))}
          </div>
        ) : filteredProducts.length === 0 ? (
          <EmptyProducts />
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredProducts.map((product) => (
              <Link key={product.id} href={`/products/${product.id}`}>
                <Card className="h-full hover:border-[#1A1A2E]">
                  <div className="aspect-square overflow-hidden bg-gray-100">
                    {product.images?.[0] ? (
                      <img
                        src={product.images[0]}
                        alt={product.title}
                        className="w-full h-full object-cover transition-transform hover:scale-105"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-[#9CA3AF]">
                        <ShoppingCart className="w-12 h-12" />
                      </div>
                    )}
                  </div>
                  <CardBody>
                    <Badge variant="secondary" size="sm" className="mb-2">{product.category}</Badge>
                    <h3 className="text-base font-semibold text-[#1A1A2E] mb-2 line-clamp-2">
                      {product.title}
                    </h3>
                    <p className="text-sm text-[#6B7280] mb-3 line-clamp-2">
                      {product.description}
                    </p>
                    <div className="flex items-center justify-between">
                      <span className="text-lg font-bold text-[#E94560]">
                        {formatPrice(product.price)}
                      </span>
                      <button
                        onClick={(e) => handleAddToCart(product, e)}
                        className="p-2 bg-[#1A1A2E] text-white rounded-lg hover:bg-[#16213E] transition-colors"
                      >
                        <ShoppingCart className="w-4 h-4" />
                      </button>
                    </div>
                  </CardBody>
                </Card>
              </Link>
            ))}
          </div>
        )}
      </div>

      {/* Product Detail Modal */}
      {selectedProduct && (
        <Modal
          isOpen={!!selectedProduct}
          onClose={() => setSelectedProduct(null)}
          title={selectedProduct.title}
          size="lg"
        >
          <div className="space-y-4">
            {selectedProduct.images?.length > 0 && (
              <img
                src={selectedProduct.images[0]}
                alt={selectedProduct.title}
                className="w-full h-64 object-cover rounded-lg"
              />
            )}
            <div className="flex items-center justify-between">
              <span className="text-2xl font-bold text-[#E94560]">
                {formatPrice(selectedProduct.price)}
              </span>
              <Badge variant="secondary">{selectedProduct.category}</Badge>
            </div>
            <p className="text-[#6B7280]">{selectedProduct.description}</p>
            <div className="flex gap-3 pt-4">
              <Button
                className="flex-1"
                onClick={() => {
                  if (!user) {
                    showToast('请先登录', 'warning');
                    return;
                  }
                  addItem(selectedProduct);
                  showToast('已添加到购物车', 'success');
                  setSelectedProduct(null);
                }}
              >
                <ShoppingCart className="w-4 h-4 mr-2" />
                加入购物车
              </Button>
              <Button variant="outline" className="flex-1">
                <Heart className="w-4 h-4 mr-2" />
                收藏
              </Button>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
}

// Mock data
const mockProducts: Product[] = [
  {
    id: '1',
    user_id: '1',
    title: '小米无线蓝牙耳机 AirDots',
    description: '全新未拆封，支持蓝牙5.0，续航时间长，音质清晰。适合日常通勤和运动使用。',
    price: 99,
    images: ['https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=400&h=400&fit=crop'],
    video_url: null,
    stock: 5,
    status: 'active',
    category: '数码电子',
    created_at: '2024-03-15T10:00:00Z',
    updated_at: '2024-03-15T10:00:00Z',
  },
  {
    id: '2',
    user_id: '2',
    title: '九阳多功能电饭煲',
    description: '1.5L小容量，适合1-3人使用。可煮饭、煲汤、蒸菜，功能齐全。',
    price: 159,
    images: ['https://images.unsplash.com/photo-1515674476717-9b4b096c689a?w=400&h=400&fit=crop'],
    video_url: null,
    stock: 3,
    status: 'active',
    category: '生活用品',
    created_at: '2024-03-14T08:30:00Z',
    updated_at: '2024-03-14T08:30:00Z',
  },
  {
    id: '3',
    user_id: '3',
    title: '《Python编程：从入门到实践》',
    description: '二手书，九成新，无笔记涂写。Python入门经典教材，适合零基础学习者。',
    price: 35,
    images: ['https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=400&h=400&fit=crop'],
    video_url: null,
    stock: 1,
    status: 'active',
    category: '图书文具',
    created_at: '2024-03-13T15:00:00Z',
    updated_at: '2024-03-13T15:00:00Z',
  },
  {
    id: '4',
    user_id: '4',
    title: '男士休闲运动鞋',
    description: '码数42，九成新，只穿过几次。品牌品质，舒适度高。',
    price: 89,
    images: ['https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=400&fit=crop'],
    video_url: null,
    stock: 1,
    status: 'active',
    category: '服饰鞋包',
    created_at: '2024-03-12T12:00:00Z',
    updated_at: '2024-03-12T12:00:00Z',
  },
  {
    id: '5',
    user_id: '5',
    title: '便携式投影仪',
    description: '家用小型投影仪，支持手机投屏，适合租房使用。送投影幕布。',
    price: 299,
    images: ['https://images.unsplash.com/photo-1478737270239-2f02b77fc618?w=400&h=400&fit=crop'],
    video_url: null,
    stock: 2,
    status: 'active',
    category: '数码电子',
    created_at: '2024-03-11T09:00:00Z',
    updated_at: '2024-03-11T09:00:00Z',
  },
  {
    id: '6',
    user_id: '6',
    title: '厨房收纳置物架',
    description: '多层收纳架，可放调料、锅具等。节省空间，让厨房更整洁。',
    price: 45,
    images: ['https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=400&h=400&fit=crop'],
    video_url: null,
    stock: 8,
    status: 'active',
    category: '生活用品',
    created_at: '2024-03-10T14:00:00Z',
    updated_at: '2024-03-10T14:00:00Z',
  },
];
