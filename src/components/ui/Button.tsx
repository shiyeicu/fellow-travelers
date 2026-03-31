import { forwardRef, ButtonHTMLAttributes, ReactNode } from 'react';
import { cn } from '@/lib/utils';
import { Loader2 } from 'lucide-react';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost' | 'danger' | 'outline';
  size?: 'sm' | 'md' | 'lg';
  loading?: boolean;
  children: ReactNode;
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'primary', size = 'md', loading, children, disabled, ...props }, ref) => {
    const baseStyles = 'inline-flex items-center justify-center font-medium transition-all duration-150 ease-out focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed rounded-lg';

    const variants = {
      primary: 'bg-[#1A1A2E] text-white hover:bg-[#16213E] active:scale-[0.98] focus-visible:ring-[#1A1A2E]',
      secondary: 'bg-[#E5E7EB] text-[#1A1A2E] hover:bg-[#D1D5DB] active:scale-[0.98] focus-visible:ring-[#E5E7EB]',
      ghost: 'bg-transparent text-[#1A1A2E] hover:bg-gray-100 active:scale-[0.98] focus-visible:ring-[#1A1A2E]',
      danger: 'bg-[#E94560] text-white hover:bg-[#D63850] active:scale-[0.98] focus-visible:ring-[#E94560]',
      outline: 'border-2 border-[#1A1A2E] text-[#1A1A2E] hover:bg-[#1A1A2E] hover:text-white active:scale-[0.98] focus-visible:ring-[#1A1A2E]',
    };

    const sizes = {
      sm: 'h-8 px-3 text-sm gap-1.5',
      md: 'h-10 px-4 text-sm gap-2',
      lg: 'h-12 px-6 text-base gap-2',
    };

    return (
      <button
        ref={ref}
        className={cn(baseStyles, variants[variant], sizes[size], className)}
        disabled={disabled || loading}
        {...props}
      >
        {loading && <Loader2 className="w-4 h-4 animate-spin" />}
        {children}
      </button>
    );
  }
);

Button.displayName = 'Button';

export { Button };
