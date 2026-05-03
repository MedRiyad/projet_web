import { useEffect, useState } from 'react';
import { CheckCircle2, AlertTriangle } from 'lucide-react';
import { cn } from '@/lib/utils';

const styles = {
  success: 'border-emerald-200 bg-emerald-50 text-emerald-900',
  error: 'border-red-200 bg-red-50 text-red-900',
  info: 'border-blue-200 bg-blue-50 text-blue-900',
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
