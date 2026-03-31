import { cn } from '@/lib/utils';

interface BadgeProps {
  children: React.ReactNode;
  variant?: 'default' | 'primary' | 'secondary' | 'success' | 'warning' | 'danger';
  size?: 'sm' | 'md';
  className?: string;
}

export function Badge({ children, variant = 'default', size = 'sm', className }: BadgeProps) {
  const variants = {
    default: 'bg-gray-100 text-[#6B7280]',
    primary: 'bg-[#EFF6FF] text-[#0F3460]',
    secondary: 'bg-[#F3F4F6] text-[#6B7280]',
    success: 'bg-[#ECFDF5] text-[#10B981]',
    warning: 'bg-[#FFFBEB] text-[#F59E0B]',
    danger: 'bg-[#FEF2F2] text-[#E94560]',
  };

  const sizes = {
    sm: 'px-2 py-0.5 text-xs',
    md: 'px-2.5 py-1 text-sm',
  };

  return (
    <span
      className={cn(
        'inline-flex items-center font-medium rounded-full',
        variants[variant],
        sizes[size],
        className
      )}
    >
      {children}
    </span>
  );
}
