import React from 'react';
import { useStore } from '../../context/StoreContext';

export const ToastContainer: React.FC = () => {
  const { toasts, removeToast, setActiveView, setTrackingOrderId } = useStore();

  if (toasts.length === 0) return null;

  return (
    <div className="fixed top-20 right-4 z-50 flex flex-col gap-2 max-w-sm w-full pointer-events-none px-2">
      {toasts.map((toast) => {
        const getBorderAndBg = () => {
          switch (toast.type) {
            case 'success':
              return 'bg-surface-container-high border-primary-container text-on-surface';
            case 'warning':
              return 'bg-surface-container-high border-secondary-container text-on-surface';
            case 'error':
              return 'bg-surface-container-high border-error text-on-surface';
            default:
              return 'bg-surface-container-high border-outline-variant text-on-surface';
          }
        };

        const getIcon = () => {
          switch (toast.type) {
            case 'success':
              return <span className="material-symbols-outlined text-primary-container">check_circle</span>;
            case 'warning':
              return <span className="material-symbols-outlined text-secondary-container">local_fire_department</span>;
            case 'error':
              return <span className="material-symbols-outlined text-error">error</span>;
            default:
              return <span className="material-symbols-outlined text-primary">notifications</span>;
          }
        };

        return (
          <div
            key={toast.id}
            onClick={() => {
              if (toast.orderId) {
                setTrackingOrderId(toast.orderId);
                setActiveView('track');
              }
              removeToast(toast.id);
            }}
            className={`pointer-events-auto p-4 rounded-xl border shadow-2xl backdrop-blur-md flex items-start gap-3 transition-all duration-300 transform translate-y-0 opacity-100 cursor-pointer hover:scale-[1.02] ${getBorderAndBg()}`}
          >
            <div className="shrink-0 mt-0.5">{getIcon()}</div>
            <div className="flex-1">
              <h4 className="font-button-text text-sm font-bold leading-tight">{toast.title}</h4>
              <p className="font-body-md text-xs text-on-surface-variant mt-1 leading-relaxed">{toast.message}</p>
            </div>
            <button
              onClick={(e) => {
                e.stopPropagation();
                removeToast(toast.id);
              }}
              className="text-on-surface-variant hover:text-on-surface p-1"
            >
              <span className="material-symbols-outlined text-sm">close</span>
            </button>
          </div>
        );
      })}
    </div>
  );
};
