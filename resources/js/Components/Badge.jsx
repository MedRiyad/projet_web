import { cn } from '@/lib/utils';

export function Badge({ className, variant = 'default', ...props }) {
  const variants = {
    default: 'bg-badge-default-bg text-badge-default-text border border-badge-default-border',
    secondary: 'bg-badge-default-bg text-badge-default-text border border-badge-default-border',
    success: 'bg-badge-success-bg text-badge-success-text border border-badge-success-border',
    warning: 'bg-badge-warning-bg text-badge-warning-text border border-badge-warning-border',
    danger: 'bg-badge-danger-bg text-badge-danger-text border border-badge-danger-border',
    info: 'bg-badge-info-bg text-badge-info-text border border-badge-info-border',
  };

  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold',
        variants[variant],
        className
      )}
      {...props}
    />
  );
}
