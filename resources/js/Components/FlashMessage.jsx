import { useEffect, useState } from 'react';
import { CheckCircle2, AlertTriangle } from 'lucide-react';
import { cn } from '@/lib/utils';

const styles = {
  success: 'border-badge-success-border bg-badge-success-bg text-badge-success-text',
  error: 'border-badge-danger-border bg-badge-danger-bg text-badge-danger-text',
  info: 'border-badge-info-border bg-badge-info-bg text-badge-info-text',
};

export default function FlashMessage({ message, type = 'success', duration = 5000 }) {
  const [visible, setVisible] = useState(Boolean(message));

  useEffect(() => {
    if (!message) {
      setVisible(false);
      return;
    }

    setVisible(true);
    const timeout = window.setTimeout(() => {
      setVisible(false);
    }, duration);

    return () => window.clearTimeout(timeout);
  }, [message, duration]);

  if (!message || !visible) {
    return null;
  }

  return (
    <div className={cn('rounded-md border px-4 py-3 text-sm flex items-start gap-3', styles[type] ?? styles.success)}>
      <div className="mt-0.5">
        {type === 'error' ? (
          <AlertTriangle className="h-5 w-5" />
        ) : (
          <CheckCircle2 className="h-5 w-5" />
        )}
      </div>
      <p>{message}</p>
    </div>
  );
}
