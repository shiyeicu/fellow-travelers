'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { createClient } from '@/lib/supabase/client';
import { Product } from '@/types';
import { Card, CardBody } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { Input } from '@/components/ui/Input';
import { Modal } from '@/components/ui/Modal';
import { useToast } from '@/components/ui/Toast';
import { FileUpload } from '@/components/ui/Upload';
import { ListSkeleton } from '@/components/ui/Loading';
import { Plus, Search, Edit2, Trash2, ToggleLeft, ToggleRight } from 'lucide-react';
import { formatPrice } from '@/lib/utils';

export default function AdminProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const { showToast } = useToast();
  const supabase = createClient();

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from('products')
      .select('*')
      .order('created_at', { ascending: false });

    if (!error && data) {
      setProducts(data);
    } else {
      setProducts(mockProducts);
    }
    setLoading(false);
  };

  const handleSave = async () => {
    if (!editingProduct) return;

    try {
      if (editingProduct.id.startsWith('new-')) {
        // Create new
        const { error } = await supabase.from('products').insert({
          title: editingProduct.title,
          description: editingProduct.description,
          price: editingProduct.price,
          images: editingProduct.images,
          category: editingProduct.category,
          stock: editingProduct.stock,
          status: 'active',
          user_id: 'admin',
        });

        if (error) throw error;
        showToast('商品创建成功', 'success');
      } else {
        // Update
        const { error } = await supabase
          .from('products')
          .update({
            title: editingProduct.title,
            description: editingProduct.description,
            price: editingProduct.price,
            images: editingProduct.images,
            category: editingProduct.category,
            stock: editingProduct.stock,
          })
          .eq('id', editingProduct.id);

        if (error) throw error;
        showToast('商品更新成功', 'success');
      }

      setIsModalOpen(false);
      setEditingProduct(null);
      fetchProducts();
    } catch (error) {
      showToast('操作失败', 'error');
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('确定要删除这个商品吗？')) return;

    try {
      const { error } = await supabase.from('products').delete().eq('id', id);
      if (error) throw error;

      setProducts(products.filter((p) => p.id !== id));
      showToast('商品已删除', 'success');
    } catch (error) {
      showToast('删除失败', 'error');
    }
  };

  const handleToggleStatus = async (product: Product) => {
    const newStatus = product.status === 'active' ? 'inactive' : 'active';

    try {
      const { error } = await supabase
        .from('products')
        .update({ status: newStatus })
        .eq('id', product.id);

      if (error) throw error;

      setProducts(
        products.map((p) =>
          p.id === product.id ? { ...p, status: newStatus } : p
        )
      );
      showToast(`商品已${newStatus === 'active' ? '上架' : '下架'}`, 'success');
    } catch (error) {
      showToast('操作失败', 'error');
    }
  };

  const filteredProducts = products.filter(
    (p) =>
      p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const openNewProduct = () => {
    setEditingProduct({
      id: `new-${Date.now()}`,
      user_id: 'admin',
      title: '',
      description: '',
      price: 0,
      images: [],
      video_url: null,
      stock: 0,
      status: 'active',
      category: '',
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    });
    setIsModalOpen(true);
  };

  const openEditProduct = (product: Product) => {
    setEditingProduct(product);
    setIsModalOpen(true);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[#1A1A2E]">商品管理</h1>
          <p className="text-[#6B7280] mt-1">管理平台所有商品</p>
        </div>
        <Button onClick={openNewProduct}>
          <Plus className="w-4 h-4 mr-2" />
          添加商品
        </Button>
      </div>

      {/* Search */}
      <Input
        placeholder="搜索商品..."
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
        icon={<Search className="w-4 h-4" />}
        className="max-w-md"
      />

      {/* Products Table */}
      <Card>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-[#E5E7EB]">
                <th className="text-left text-sm font-medium text-[#6B7280] px-4 py-3">
                  商品
                </th>
                <th className="text-left text-sm font-medium text-[#6B7280] px-4 py-3">
                  分类
                </th>
                <th className="text-left text-sm font-medium text-[#6B7280] px-4 py-3">
                  价格
                </th>
                <th className="text-left text-sm font-medium text-[#6B7280] px-4 py-3">
                  库存
                </th>
                <th className="text-left text-sm font-medium text-[#6B7280] px-4 py-3">
                  状态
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
              ) : (
                filteredProducts.map((product) => (
                  <tr
                    key={product.id}
                    className="border-b border-[#E5E7EB] last:border-0 hover:bg-gray-50"
                  >
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        {product.images?.[0] && (
                          <img
                            src={product.images[0]}
                            alt={product.title}
                            className="w-12 h-12 rounded-lg object-cover"
                          />
                        )}
                        <span className="text-sm font-medium text-[#1A1A2E]">
                          {product.title}
                        </span>
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <Badge variant="secondary" size="sm">
                        {product.category}
                      </Badge>
                    </td>
                    <td className="px-4 py-3 text-sm font-medium text-[#E94560]">
                      {formatPrice(product.price)}
                    </td>
                    <td className="px-4 py-3 text-sm text-[#6B7280]">
                      {product.stock}
                    </td>
                    <td className="px-4 py-3">
                      <Badge
                        variant={product.status === 'active' ? 'success' : 'default'}
                        size="sm"
                      >
                        {product.status === 'active' ? '上架' : '下架'}
                      </Badge>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center justify-end gap-2">
                        <button
                          onClick={() => handleToggleStatus(product)}
                          className="p-1.5 text-[#6B7280] hover:text-[#1A1A2E] transition-colors"
                          title={product.status === 'active' ? '下架' : '上架'}
                        >
                          {product.status === 'active' ? (
                            <ToggleRight className="w-5 h-5" />
                          ) : (
                            <ToggleLeft className="w-5 h-5" />
                          )}
                        </button>
                        <button
                          onClick={() => openEditProduct(product)}
                          className="p-1.5 text-[#6B7280] hover:text-[#1A1A2E] transition-colors"
                        >
                          <Edit2 className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleDelete(product.id)}
                          className="p-1.5 text-[#6B7280] hover:text-[#E94560] transition-colors"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </Card>

      {/* Edit Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setEditingProduct(null);
        }}
        title={editingProduct?.id.startsWith('new-') ? '添加商品' : '编辑商品'}
        size="lg"
      >
        {editingProduct && (
          <div className="space-y-4">
            <Input
              label="商品名称"
              value={editingProduct.title}
              onChange={(e) =>
                setEditingProduct({ ...editingProduct, title: e.target.value })
              }
            />
            <div className="grid grid-cols-2 gap-4">
              <Input
                label="价格"
                type="number"
                value={editingProduct.price}
                onChange={(e) =>
                  setEditingProduct({
                    ...editingProduct,
                    price: Number(e.target.value),
                  })
                }
              />
              <Input
                label="库存"
                type="number"
                value={editingProduct.stock}
                onChange={(e) =>
                  setEditingProduct({
                    ...editingProduct,
                    stock: Number(e.target.value),
                  })
                }
              />
            </div>
            <Input
              label="分类"
              value={editingProduct.category}
              onChange={(e) =>
                setEditingProduct({
                  ...editingProduct,
                  category: e.target.value,
                })
              }
            />
            <div>
              <label className="block text-sm font-medium text-[#1A1A2E] mb-2">
                商品图片
              </label>
              <FileUpload
                value={editingProduct.images}
                onChange={(urls) =>
                  setEditingProduct({ ...editingProduct, images: urls })
                }
                accept={['image/*']}
                maxFiles={5}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-[#1A1A2E] mb-2">
                商品描述
              </label>
              <textarea
                className="w-full px-3 py-2 border border-[#E5E7EB] rounded-lg text-sm focus:outline-none focus:border-[#1A1A2E]"
                rows={4}
                value={editingProduct.description}
                onChange={(e) =>
                  setEditingProduct({
                    ...editingProduct,
                    description: e.target.value,
                  })
                }
              />
            </div>
            <div className="flex gap-3 pt-4">
              <Button
                variant="outline"
                className="flex-1"
                onClick={() => {
                  setIsModalOpen(false);
                  setEditingProduct(null);
                }}
              >
                取消
              </Button>
              <Button className="flex-1" onClick={handleSave}>
                保存
              </Button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}

// Mock data
const mockProducts: Product[] = [
  {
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
  {
    id: '2',
    user_id: '2',
    title: '九阳多功能电饭煲',
    description: '1.5L小容量，适合1-3人使用',
    price: 159,
    images: ['https://images.unsplash.com/photo-1515674476717-9b4b096c689a?w=400&h=400&fit=crop'],
    video_url: null,
    stock: 3,
    status: 'active',
    category: '生活用品',
    created_at: '2024-03-14T08:30:00Z',
    updated_at: '2024-03-14T08:30:00Z',
  },
];
