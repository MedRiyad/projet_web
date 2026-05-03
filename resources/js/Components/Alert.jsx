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
        'border-emerald-200 bg-emerald-50 text-emerald-900',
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
        'border-red-200 bg-red-50 text-red-900',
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
        'border-amber-200 bg-amber-50 text-amber-900',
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
        'border-blue-200 bg-blue-50 text-blue-900',
        className
      )}
      {...props}
    />
  );
}
