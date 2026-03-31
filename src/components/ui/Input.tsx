import { forwardRef, InputHTMLAttributes, ReactNode } from 'react';
import { cn } from '@/lib/utils';

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  icon?: ReactNode;
  suffix?: ReactNode;
}

const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ className, label, error, icon, suffix, type = 'text', ...props }, ref) => {
    return (
      <div className="w-full">
        {label && (
          <label className="block text-sm font-medium text-[#1A1A2E] mb-2">
            {label}
          </label>
        )}
        <div className="relative">
          {icon && (
            <div className="absolute left-3 top-1/2 -translate-y-1/2 text-[#6B7280]">
              {icon}
            </div>
          )}
          <input
            ref={ref}
            type={type}
            className={cn(
              'w-full h-10 px-3 bg-white border border-[#E5E7EB] rounded-lg text-[#1A1A2E] placeholder:text-[#9CA3AF] transition-colors duration-150',
              'focus:outline-none focus:border-[#1A1A2E] focus:ring-1 focus:ring-[#1A1A2E]',
              'disabled:bg-gray-50 disabled:cursor-not-allowed',
              error && 'border-[#E94560] focus:border-[#E94560] focus:ring-[#E94560]',
              icon && 'pl-10',
              suffix && 'pr-10',
              className
            )}
            {...props}
          />
          {suffix && (
            <div className="absolute right-3 top-1/2 -translate-y-1/2">
              {suffix}
            </div>
          )}
        </div>
        {error && (
          <p className="mt-1.5 text-sm text-[#E94560]">{error}</p>
        )}
      </div>
    );
  }
);

Input.displayName = 'Input';

interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  error?: string;
}

const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ className, label, error, ...props }, ref) => {
    return (
      <div className="w-full">
        {label && (
          <label className="block text-sm font-medium text-[#1A1A2E] mb-2">
            {label}
          </label>
        )}
        <textarea
          ref={ref}
          className={cn(
            'w-full px-3 py-2 bg-white border border-[#E5E7EB] rounded-lg text-[#1A1A2E] placeholder:text-[#9CA3AF] transition-colors duration-150 resize-none',
            'focus:outline-none focus:border-[#1A1A2E] focus:ring-1 focus:ring-[#1A1A2E]',
            'disabled:bg-gray-50 disabled:cursor-not-allowed',
            error && 'border-[#E94560] focus:border-[#E94560] focus:ring-[#E94560]',
            className
          )}
          {...props}
        />
        {error && (
          <p className="mt-1.5 text-sm text-[#E94560]">{error}</p>
        )}
      </div>
    );
  }
);

Textarea.displayName = 'Textarea';

export { Input, Textarea };
