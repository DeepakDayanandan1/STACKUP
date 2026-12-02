import { FiCheckCircle, FiAlertCircle, FiInfo, FiX } from 'react-icons/fi';
import { useToast } from '../../hooks/useToast';

const TOAST_ICONS = {
  success: FiCheckCircle,
  error: FiAlertCircle,
  info: FiInfo,
};

export function ToastContainer() {
  const { toasts, dismissToast } = useToast();

  if (toasts.length === 0) return null;

  return (
    <div className="toast-container" aria-live="polite" aria-atomic="true">
      {toasts.map((toast) => {
        const Icon = TOAST_ICONS[toast.type] || FiInfo;
        return (
          <div key={toast.id} className={`toast-item toast-${toast.type}`} role="status">
            <span className="toast-icon" aria-hidden="true">
              <Icon />
            </span>
            <div className="toast-content">
              {toast.title && <div className="toast-title">{toast.title}</div>}
              <div className="toast-message">{toast.message}</div>
            </div>
            <button
              type="button"
              className="btn-ghost btn-sm"
              onClick={() => dismissToast(toast.id)}
              aria-label="Dismiss notification"
            >
              <FiX />
            </button>
          </div>
        );
      })}
    </div>
  );
}
