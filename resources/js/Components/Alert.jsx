import { cn } from '@/lib/utils';

export function Alert({ className, ...props }) {
  return (
    <div
      className={cn(
        'rounded-lg border px-4 py-3 text-sm',
        className
      )}
      {...props}
    />
  );
}

export function AlertSuccess({ className, ...props }) {
  return (
    <Alert
      className={cn(
        'border-badge-success-border bg-badge-success-bg text-badge-success-text',
        className
      )}
      {...props}
    />
  );
}

export function AlertError({ className, ...props }) {
  return (
    <Alert
      className={cn(
        'border-badge-danger-border bg-badge-danger-bg text-badge-danger-text',
        className
      )}
      {...props}
    />
  );
}

export function AlertWarning({ className, ...props }) {
  return (
    <Alert
      className={cn(
        'border-badge-warning-border bg-badge-warning-bg text-badge-warning-text',
        className
      )}
      {...props}
    />
  );
}

export function AlertInfo({ className, ...props }) {
  return (
    <Alert
      className={cn(
        'border-badge-info-border bg-badge-info-bg text-badge-info-text',
        className
      )}
      {...props}
    />
  );
}
