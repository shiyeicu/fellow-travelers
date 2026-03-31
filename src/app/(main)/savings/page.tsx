'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { createClient } from '@/lib/supabase/client';
import { SavingTip } from '@/types';
import { Card, CardBody } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { ListSkeleton } from '@/components/ui/Loading';
import { Search, Plus, Heart, TrendingDown, Calendar } from 'lucide-react';
import { formatRelativeTime, formatPrice } from '@/lib/utils';

const categories = [
  { id: 'all', name: '全部' },
  { id: 'daily', name: '日常省钱' },
  { id: 'coupon', name: '优惠券' },
  { id: 'investment', name: '理财技巧' },
  { id: 'secondhand', name: '二手交易' },
];

export default function SavingsPage() {
  const [tips, setTips] = useState<SavingTip[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  useEffect(() => {
    fetchTips();
  }, [selectedCategory]);

  const fetchTips = async () => {
    setLoading(true);
    const supabase = createClient();

    let query = supabase
      .from('saving_tips')
      .select('*, user:users(*)')
      .order('created_at', { ascending: false });

    if (selectedCategory !== 'all') {
      query = query.eq('category', selectedCategory);
    }

    const { data, error } = await query;

    if (!error && data) {
      setTips(data);
    } else {
      setTips(mockTips);
    }
    setLoading(false);
  };

  const filteredTips = tips.filter(tip =>
    tip.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    tip.content.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-[#FAFBFC]">
      {/* Header */}
      <div className="bg-white border-b border-[#E5E7EB]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <h1 className="text-2xl font-bold text-[#1A1A2E]">省钱妙招</h1>
              <p className="text-[#6B7280] mt-1">分享实用省钱技巧，精打细算过日子</p>
            </div>
            <Link href="/savings/new">
              <Button>
                <Plus className="w-4 h-4 mr-2" />
                发布妙招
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
              placeholder="搜索妙招..."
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
          <ListSkeleton count={4} />
        ) : filteredTips.length === 0 ? (
          <div className="text-center py-16">
            <div className="w-20 h-20 mx-auto mb-6 text-[#E5E7EB]">
              <TrendingDown className="w-full h-full" />
            </div>
            <h3 className="text-lg font-medium text-[#1A1A2E] mb-2">暂无省钱妙招</h3>
            <p className="text-sm text-[#6B7280] mb-6">分享你的省钱经验，帮助更多人</p>
            <Link href="/savings/new">
              <Button>发布妙招</Button>
            </Link>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 gap-6">
            {filteredTips.map((tip) => (
              <Link key={tip.id} href={`/savings/${tip.id}`}>
                <Card className="h-full hover:border-[#1A1A2E]">
                  {tip.cover_image && (
                    <div className="aspect-video overflow-hidden">
                      <img
                        src={tip.cover_image}
                        alt={tip.title}
                        className="w-full h-full object-cover transition-transform hover:scale-105"
                      />
                    </div>
                  )}
                  <CardBody>
                    <div className="flex items-center gap-3 mb-3">
                      <Badge variant="success">{tip.category}</Badge>
                      {tip.saving_amount && (
                        <span className="flex items-center gap-1 text-sm text-[#10B981] font-medium">
                          <TrendingDown className="w-4 h-4" />
                          月省 {formatPrice(tip.saving_amount)}
                        </span>
                      )}
                    </div>
                    <h3 className="text-lg font-semibold text-[#1A1A2E] mb-2 line-clamp-2">
                      {tip.title}
                    </h3>
                    <p className="text-sm text-[#6B7280] mb-4 line-clamp-3">
                      {tip.content}
                    </p>
                    <div className="flex items-center justify-between text-sm text-[#6B7280]">
                      <span className="flex items-center gap-1">
                        <Heart className="w-4 h-4" />
                        {tip.like_count || 0}
                      </span>
                      <span className="flex items-center gap-1">
                        <Calendar className="w-4 h-4" />
                        {formatRelativeTime(tip.created_at)}
                      </span>
                    </div>
                  </CardBody>
                </Card>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

// Mock data
const mockTips: SavingTip[] = [
  {
    id: '1',
    user_id: '1',
    title: '失业期间我是如何把每月开销控制在1500元的',
    content: '失业后经济压力大，我开始精打细算。通过自己做饭、使用优惠券、二手平台购物等方式，成功把每月开销控制在了1500元以内。今天分享我的省钱经验...',
    cover_image: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=600&h=400&fit=crop',
    category: '日常省钱',
    saving_amount: 2000,
    like_count: 234,
    created_at: '2024-03-15T10:00:00Z',
  },
  {
    id: '2',
    user_id: '2',
    title: '各大平台隐藏优惠券合集，每月省下500+',
    content: '很多人不知道，其实很多电商平台都有隐藏的优惠券，需要特定的入口才能领取。今天整理了一份各大平台的优惠券入口清单...',
    cover_image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600&h=400&fit=crop',
    category: '优惠券',
    saving_amount: 500,
    like_count: 456,
    created_at: '2024-03-14T08:30:00Z',
  },
  {
    id: '3',
    user_id: '3',
    title: '闲鱼淘好物：100元预算打造温馨小窝',
    content: '刚租的房子什么都没有，通过闲鱼我花了不到100元就置办了基本的生活用品。今天分享我的闲鱼淘货技巧...',
    cover_image: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=600&h=400&fit=crop',
    category: '二手交易',
    saving_amount: 300,
    like_count: 189,
    created_at: '2024-03-13T15:00:00Z',
  },
  {
    id: '4',
    user_id: '4',
    title: '基金定投入门：每月300元，三年后攒下第一桶金',
    content: '虽然失业了，但我还是坚持每月拿出300元进行基金定投。三年下来，不仅攒下了一笔钱，还学到了理财知识。今天分享我的定投经验...',
    cover_image: 'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=600&h=400&fit=crop',
    category: '理财技巧',
    saving_amount: 10800,
    like_count: 312,
    created_at: '2024-03-12T12:00:00Z',
  },
];
