'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { createClient } from '@/lib/supabase/client';
import { Job } from '@/types';
import { Card, CardBody } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { ListSkeleton } from '@/components/ui/Loading';
import { EmptyJobs } from '@/components/ui/Empty';
import { Search, Plus, MapPin, DollarSign, Building2, Briefcase, Clock } from 'lucide-react';
import { formatRelativeTime } from '@/lib/utils';

const jobTypes = [
  { id: 'all', name: '全部' },
  { id: 'full-time', name: '全职' },
  { id: 'part-time', name: '兼职' },
  { id: 'contract', name: '合同制' },
  { id: 'remote', name: '远程' },
];

const jobTypeLabels: Record<string, string> = {
  'full-time': '全职',
  'part-time': '兼职',
  'contract': '合同制',
  'remote': '远程',
};

export default function JobsPage() {
  const [jobs, setJobs] = useState<Job[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedType, setSelectedType] = useState('all');

  useEffect(() => {
    fetchJobs();
  }, [selectedType]);

  const fetchJobs = async () => {
    setLoading(true);
    const supabase = createClient();

    let query = supabase
      .from('jobs')
      .select('*')
      .eq('status', 'active')
      .order('created_at', { ascending: false });

    if (selectedType !== 'all') {
      query = query.eq('job_type', selectedType);
    }

    const { data, error } = await query;

    if (!error && data) {
      setJobs(data);
    } else {
      setJobs(mockJobs);
    }
    setLoading(false);
  };

  const filteredJobs = jobs.filter(job =>
    job.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    job.company_name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    job.location.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-[#FAFBFC]">
      {/* Header */}
      <div className="bg-white border-b border-[#E5E7EB]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <h1 className="text-2xl font-bold text-[#1A1A2E]">求职专区</h1>
              <p className="text-[#6B7280] mt-1">发现工作机会，助力求职之路</p>
            </div>
            <Link href="/jobs/new">
              <Button>
                <Plus className="w-4 h-4 mr-2" />
                发布职位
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
              placeholder="搜索职位、公司或地点..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              icon={<Search className="w-4 h-4" />}
            />
          </div>
          <div className="flex gap-2 overflow-x-auto pb-2 md:pb-0">
            {jobTypes.map((type) => (
              <button
                key={type.id}
                onClick={() => setSelectedType(type.id)}
                className={`px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-colors ${
                  selectedType === type.id
                    ? 'bg-[#1A1A2E] text-white'
                    : 'bg-white border border-[#E5E7EB] text-[#6B7280] hover:border-[#1A1A2E]'
                }`}
              >
                {type.name}
              </button>
            ))}
          </div>
        </div>

        {/* Content */}
        {loading ? (
          <ListSkeleton count={5} />
        ) : filteredJobs.length === 0 ? (
          <EmptyJobs />
        ) : (
          <div className="space-y-4">
            {filteredJobs.map((job) => (
              <Link key={job.id} href={`/jobs/${job.id}`}>
                <Card className="hover:border-[#1A1A2E]">
                  <CardBody>
                    <div className="flex flex-col md:flex-row md:items-center gap-4">
                      <div className="w-12 h-12 bg-[#FAFBFC] rounded-lg flex items-center justify-center flex-shrink-0">
                        <Building2 className="w-6 h-6 text-[#6B7280]" />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-start justify-between mb-2">
                          <div>
                            <h3 className="text-lg font-semibold text-[#1A1A2E]">
                              {job.title}
                            </h3>
                            <p className="text-sm text-[#6B7280]">
                              {job.company_name}
                            </p>
                          </div>
                          <Badge variant="success" className="ml-auto md:ml-4">
                            {job.salary_range}
                          </Badge>
                        </div>
                        <div className="flex flex-wrap items-center gap-3 text-sm text-[#6B7280]">
                          <span className="flex items-center gap-1">
                            <MapPin className="w-4 h-4" />
                            {job.location}
                          </span>
                          <span className="flex items-center gap-1">
                            <Briefcase className="w-4 h-4" />
                            {jobTypeLabels[job.job_type] || job.job_type}
                          </span>
                          <span className="flex items-center gap-1">
                            <Clock className="w-4 h-4" />
                            {formatRelativeTime(job.created_at)}
                          </span>
                        </div>
                      </div>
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
const mockJobs: Job[] = [
  {
    id: '1',
    company_name: '字节跳动',
    title: '前端开发工程师',
    description: '负责公司产品的Web端开发工作，参与技术方案设计和实现。',
    requirements: '1. 本科及以上学历，计算机相关专业\n2. 熟练掌握React/Vue等前端框架\n3. 有良好的代码风格和团队协作能力\n4. 有大型项目经验优先',
    salary_range: '15K-30K',
    location: '北京',
    job_type: 'full-time',
    status: 'active',
    created_at: '2024-03-15T10:00:00Z',
  },
  {
    id: '2',
    company_name: '阿里巴巴',
    title: 'UI设计师',
    description: '负责公司产品的UI设计工作，参与产品视觉规范制定。',
    requirements: '1. 本科及以上学历，设计相关专业\n2. 精通Figma/Sketch等设计工具\n3. 有良好的审美和创意思维\n4. 有APP或Web设计经验优先',
    salary_range: '12K-25K',
    location: '杭州',
    job_type: 'full-time',
    status: 'active',
    created_at: '2024-03-14T08:30:00Z',
  },
  {
    id: '3',
    company_name: '远程工作平台',
    title: '内容编辑（远程）',
    description: '负责平台内容的审核、编辑和发布工作。',
    requirements: '1. 大专及以上学历\n2. 有良好的文字功底\n3. 工作时间灵活\n4. 有编辑经验优先',
    salary_range: '5K-8K',
    location: '全国',
    job_type: 'remote',
    status: 'active',
    created_at: '2024-03-13T15:00:00Z',
  },
  {
    id: '4',
    company_name: '美团',
    title: '产品经理',
    description: '负责美团外卖相关产品的需求分析和产品设计。',
    requirements: '1. 本科及以上学历\n2. 有互联网产品经验\n3. 逻辑清晰，善于分析数据\n4. 有良好的沟通协调能力',
    salary_range: '18K-35K',
    location: '北京',
    job_type: 'full-time',
    status: 'active',
    created_at: '2024-03-12T12:00:00Z',
  },
  {
    id: '5',
    company_name: '教育机构',
    title: '兼职课程顾问',
    description: '负责课程咨询和学员服务工作。',
    requirements: '1. 有销售或客服经验\n2. 善于沟通，表达能力强\n3. 工作时间可协商\n4. 在校生或待业人员均可',
    salary_range: '3K-6K',
    location: '上海',
    job_type: 'part-time',
    status: 'active',
    created_at: '2024-03-11T09:00:00Z',
  },
];
