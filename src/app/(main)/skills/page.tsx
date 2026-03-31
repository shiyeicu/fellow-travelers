'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { createClient } from '@/lib/supabase/client';
import { Skill } from '@/types';
import { Card, CardBody } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { EmptySkills } from '@/components/ui/Empty';
import { ListSkeleton } from '@/components/ui/Loading';
import { Input } from '@/components/ui/Input';
import { Search, Plus, Eye, Heart, Calendar } from 'lucide-react';
import { formatRelativeTime } from '@/lib/utils';

const categories = [
  { id: 'all', name: '全部' },
  { id: 'programming', name: '编程' },
  { id: 'design', name: '设计' },
  { id: 'marketing', name: '营销' },
  { id: 'soft-skills', name: '职业软技能' },
  { id: 'interview', name: '面试技巧' },
];

export default function SkillsPage() {
  const [skills, setSkills] = useState<Skill[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  useEffect(() => {
    fetchSkills();
  }, [selectedCategory]);

  const fetchSkills = async () => {
    setLoading(true);
    const supabase = createClient();

    let query = supabase
      .from('skills')
      .select('*, user:users(*)')
      .order('created_at', { ascending: false });

    if (selectedCategory !== 'all') {
      query = query.eq('category', selectedCategory);
    }

    const { data, error } = await query;

    if (!error && data) {
      setSkills(data);
    } else {
      // Mock data for demo
      setSkills(mockSkills);
    }
    setLoading(false);
  };

  const filteredSkills = skills.filter(skill =>
    skill.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    skill.summary.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-[#FAFBFC]">
      {/* Header */}
      <div className="bg-white border-b border-[#E5E7EB]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <h1 className="text-2xl font-bold text-[#1A1A2E]">技能提升</h1>
              <p className="text-[#6B7280] mt-1">学习新技能，提升职场竞争力</p>
            </div>
            <Link href="/skills/new">
              <Button>
                <Plus className="w-4 h-4 mr-2" />
                发布文章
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
              placeholder="搜索文章..."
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
          <ListSkeleton count={6} />
        ) : filteredSkills.length === 0 ? (
          <EmptySkills />
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredSkills.map((skill) => (
              <Link key={skill.id} href={`/skills/${skill.id}`}>
                <Card className="h-full hover:border-[#1A1A2E]">
                  {skill.cover_image && (
                    <div className="aspect-video overflow-hidden">
                      <img
                        src={skill.cover_image}
                        alt={skill.title}
                        className="w-full h-full object-cover transition-transform hover:scale-105"
                      />
                    </div>
                  )}
                  <CardBody>
                    <div className="flex items-center gap-2 mb-3">
                      <Badge variant="primary">{skill.category}</Badge>
                      {skill.tags?.slice(0, 2).map((tag) => (
                        <Badge key={tag} variant="secondary" size="sm">{tag}</Badge>
                      ))}
                    </div>
                    <h3 className="text-lg font-semibold text-[#1A1A2E] mb-2 line-clamp-2">
                      {skill.title}
                    </h3>
                    <p className="text-sm text-[#6B7280] mb-4 line-clamp-2">
                      {skill.summary}
                    </p>
                    <div className="flex items-center justify-between text-sm text-[#6B7280]">
                      <div className="flex items-center gap-4">
                        <span className="flex items-center gap-1">
                          <Eye className="w-4 h-4" />
                          {skill.view_count || 0}
                        </span>
                        <span className="flex items-center gap-1">
                          <Heart className="w-4 h-4" />
                          {skill.like_count || 0}
                        </span>
                      </div>
                      <span className="flex items-center gap-1">
                        <Calendar className="w-4 h-4" />
                        {formatRelativeTime(skill.created_at)}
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

// Mock data for demo
const mockSkills: Skill[] = [
  {
    id: '1',
    user_id: '1',
    title: '零基础转行前端开发：我是如何用3个月找到工作的',
    content: '',
    summary: '分享我从一个完全不懂代码的文科生，到成功入职一家互联网公司的完整经历。包括学习路线、资源推荐和面试技巧。',
    cover_image: 'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=600&h=400&fit=crop',
    category: '编程',
    tags: ['前端', '转行', '面试'],
    view_count: 1234,
    like_count: 89,
    created_at: '2024-03-15T10:00:00Z',
    updated_at: '2024-03-15T10:00:00Z',
  },
  {
    id: '2',
    user_id: '2',
    title: 'UI设计入门：如何从零开始学习设计思维',
    content: '',
    summary: '设计不仅仅是会画图，更重要的是设计思维。本文将从用户研究、信息架构、视觉设计等方面，带你建立完整的设计知识体系。',
    cover_image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=600&h=400&fit=crop',
    category: '设计',
    tags: ['UI设计', '入门', '设计思维'],
    view_count: 856,
    like_count: 67,
    created_at: '2024-03-14T08:30:00Z',
    updated_at: '2024-03-14T08:30:00Z',
  },
  {
    id: '3',
    user_id: '3',
    title: '失业期间如何保持心理健康？5个亲测有效的方法',
    content: '',
    summary: '失业的压力不仅来自经济层面，更来自心理层面。这篇文章分享我在失业期间如何调整心态，保持积极的生活状态。',
    cover_image: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=600&h=400&fit=crop',
    category: '职业软技能',
    tags: ['心理健康', '自我调节', '积极心态'],
    view_count: 2341,
    like_count: 156,
    created_at: '2024-03-13T15:00:00Z',
    updated_at: '2024-03-13T15:00:00Z',
  },
  {
    id: '4',
    user_id: '4',
    title: '新媒体运营面试攻略：常见问题及回答技巧',
    content: '',
    summary: '整理了我在20多场面试中遇到的高频问题，并给出了详细的回答思路。帮助你在面试中更好地展示自己的能力。',
    cover_image: 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=600&h=400&fit=crop',
    category: '面试技巧',
    tags: ['新媒体运营', '面试技巧', '求职'],
    view_count: 987,
    like_count: 78,
    created_at: '2024-03-12T12:00:00Z',
    updated_at: '2024-03-12T12:00:00Z',
  },
];
