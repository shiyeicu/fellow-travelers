import { ReactNode, CSSProperties } from 'react';
import { cn } from '@/lib/utils';

interface CardProps {
  children: ReactNode;
  className?: string;
  hover?: boolean;
  onClick?: () => void;
  style?: CSSProperties;
}

export function Card({ children, className, hover = true, onClick, style }: CardProps) {
  return (
    <div
      className={cn(
        'bg-white rounded-xl border border-[#E5E7EB] overflow-hidden',
        hover && 'transition-all duration-150 hover:border-[#1A1A2E] hover:shadow-sm',
        onClick && 'cursor-pointer',
        className
      )}
      onClick={onClick}
      style={style}
    >
      {children}
    </div>
  );
}

interface CardImageProps {
  src: string;
  alt: string;
  className?: string;
  aspectRatio?: 'square' | 'video' | 'auto';
}

export function CardImage({ src, alt, className, aspectRatio = 'auto' }: CardImageProps) {
  const aspectClasses = {
    square: 'aspect-square',
    video: 'aspect-video',
    auto: '',
  };

  return (
    <div className={cn('relative overflow-hidden', aspectClasses[aspectRatio])}>
      <img
        src={src}
        alt={alt}
        className={cn(
          'w-full h-full object-cover',
          'transition-transform duration-300',
          className
        )}
      />
    </div>
  );
}

export function CardHeader({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div className={cn('px-4 py-3 border-b border-[#E5E7EB]', className)}>
      {children}
    </div>
  );
}

export function CardBody({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div className={cn('p-4', className)}>
      {children}
    </div>
  );
}

export function CardFooter({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div className={cn('px-4 py-3 border-t border-[#E5E7EB] bg-gray-50', className)}>
      {children}
    </div>
  );
}
