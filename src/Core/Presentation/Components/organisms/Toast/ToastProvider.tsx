import { NotificationVariant } from '@core/Domain/Notifications/INotificationProvider';
import ToastContext from '@core/Presentation/Context/ToastContext';
import { useState, ReactNode, useCallback } from 'react';
import { Toast, ToastContainer } from 'react-bootstrap';
import { AlertCircle, AlertTriangle, CheckCircle2, Info, X } from 'lucide-react';
import './ToastProvider.scss';

interface ToastMessage {
    id: number;
    title: string;
    message: string;
    variant: NotificationVariant;
}

function getVariantMeta(variant: NotificationVariant): { className: string; icon: ReactNode } {
    switch (variant) {
        case NotificationVariant.Success:
            return { className: 'vh-toast--success', icon: <CheckCircle2 size={18} /> };
        case NotificationVariant.Error:
            return { className: 'vh-toast--error', icon: <AlertCircle size={18} /> };
        case NotificationVariant.Warning:
            return { className: 'vh-toast--warning', icon: <AlertTriangle size={18} /> };
        case NotificationVariant.Info:
        default:
            return { className: 'vh-toast--info', icon: <Info size={18} /> };
    }
}

export default function ToastProvider({ children }: { children: ReactNode }) {
    const [toasts, setToasts] = useState<ToastMessage[]>([]);

    const ShowNotification = useCallback(
        (title: string, message: string, variant: NotificationVariant = NotificationVariant.Info) => {
            const id = Date.now() + Math.random();
            setToasts((prev) => [...prev, { id, title, message, variant }]);
        },
        []
    );

    const removeToast = useCallback((id: number) => {
        setToasts((prev) => prev.filter((t) => t.id !== id));
    }, []);

    return (
        <ToastContext.Provider value={{ ShowNotification }}>
            {children}
            <ToastContainer className="vh-toast-container p-3" position="top-end">
                {toasts.map((toast) => {
                    const meta = getVariantMeta(toast.variant);
                    return (
                        <Toast
                            key={toast.id}
                            onClose={() => removeToast(toast.id)}
                            show={true}
                            delay={5000}
                            autohide
                            className={`vh-toast ${meta.className}`}
                        >
                            <div className="vh-toast__inner">
                                <span className="vh-toast__icon" aria-hidden="true">
                                    {meta.icon}
                                </span>
                                <div className="vh-toast__content">
                                    <strong className="vh-toast__title">{toast.title}</strong>
                                    <p className="vh-toast__message">{toast.message}</p>
                                </div>
                                <button
                                    type="button"
                                    className="vh-toast__close"
                                    aria-label="Cerrar notificación"
                                    onClick={() => removeToast(toast.id)}
                                >
                                    <X size={15} />
                                </button>
                            </div>
                        </Toast>
                    );
                })}
            </ToastContainer>
        </ToastContext.Provider>
    );
}
