import { ReactNode } from 'react';
import { cn } from '@/lib/utils';
import { Button } from './Button';
import { Package, FileText, Briefcase, ShoppingBag, Search } from 'lucide-react';

interface EmptyStateProps {
  icon?: ReactNode;
  title: string;
  description?: string;
  action?: {
    label: string;
    onClick: () => void;
  };
  className?: string;
}

export function EmptyState({ icon, title, description, action, className }: EmptyStateProps) {
  return (
    <div className={cn('flex flex-col items-center justify-center py-16 px-4 text-center', className)}>
      <div className="w-20 h-20 mb-6 text-[#E5E7EB]">
        {icon || <Package className="w-full h-full" />}
      </div>
      <h3 className="text-lg font-medium text-[#1A1A2E] mb-2">{title}</h3>
      {description && (
        <p className="text-sm text-[#6B7280] max-w-sm mb-6">{description}</p>
      )}
      {action && (
        <Button onClick={action.onClick}>{action.label}</Button>
      )}
    </div>
  );
}

// Pre-built empty states for different modules
export function EmptySkills() {
  return (
    <EmptyState
      icon={<FileText className="w-full h-full" />}
      title="暂无技能文章"
      description="还没有人发布技能提升文章，成为第一个分享者吧！"
      action={{
        label: '发布文章',
        onClick: () => window.location.href = '/skills/new',
      }}
    />
  );
}

export function EmptyProducts() {
  return (
    <EmptyState
      icon={<ShoppingBag className="w-full h-full" />}
      title="暂无商品"
      description="好物分享区空空如也，快来分享你的发现吧！"
      action={{
        label: '发布商品',
        onClick: () => window.location.href = '/products/new',
      }}
    />
  );
}

export function EmptyJobs() {
  return (
    <EmptyState
      icon={<Briefcase className="w-full h-full" />}
      title="暂无职位"
      description="求职专区还没有职位信息，耐心等待机会吧！"
    />
  );
}

export function EmptySearch() {
  return (
    <EmptyState
      icon={<Search className="w-full h-full" />}
      title="没有找到相关内容"
      description="换个关键词试试，或者浏览其他内容"
    />
  );
}
