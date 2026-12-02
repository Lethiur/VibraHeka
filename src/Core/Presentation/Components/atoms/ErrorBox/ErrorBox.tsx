import './ErrorBox.scss';

interface FormAlertProps {
    message: string | Error | null | undefined;
    variant?: 'danger' | 'success' | 'warning';
}

export default function ErrorBox({ message, variant = 'danger' }: FormAlertProps = { variant: "danger", message: null }) {
    if (!message) return null;

    const text = typeof message === "string"
        ? message
        : message instanceof Error
            ? message.message
            : String(message);

    if (!text) return null;

    return (
        <div className={`error-box error-box--${variant}`} role="alert">
            <span className="error-box__message">{text}</span>
        </div>
    );
}