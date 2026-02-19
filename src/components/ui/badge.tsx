import { cn } from '@/lib/utils';

interface BadgeProps {
  children: React.ReactNode;
  variant?: 'default' | 'gold' | 'success' | 'warning' | 'error';
  className?: string;
}

export function Badge({ children, variant = 'default', className }: BadgeProps) {
  const variants = {
    default: 'bg-background-tertiary text-foreground-muted border-border',
    gold: 'bg-gold/10 text-gold border-gold/30',
    success: 'bg-success/10 text-success border-success/30',
    warning: 'bg-warning/10 text-warning border-warning/30',
    error: 'bg-error/10 text-error border-error/30',
  };

  return (
    <span
      className={cn(
        'inline-flex items-center px-3 py-1',
        'text-xs font-medium tracking-wide uppercase',
        'border',
        variants[variant],
        className
      )}
    >
      {children}
    </span>
  );
}
