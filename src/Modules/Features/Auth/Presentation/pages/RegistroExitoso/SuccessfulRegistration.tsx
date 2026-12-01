import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";
import { MailCheck } from "lucide-react";
import AuthLayout from "@auth/Presentation/layouts/AuthLayout/AuthLayout";

/**
 * Renders the successful registration confirmation page.
 *
 * @return {JSX.Element} The component structure including a title, subtitle, and a link to navigate back to the login page.
 */
export default function SuccessfulRegistration(): JSX.Element {
    const { t } = useTranslation();

    return (
        <AuthLayout
            title={t("pages.registro_exitoso.title")}
            subtitle={t("pages.registro_exitoso.description")}
        >
            <div className="auth-form__status-icon auth-form__status-icon--success" aria-hidden="true">
                <MailCheck size={26} />
            </div>
            <div className="auth-form__footer">
                <Link to="/login" className="auth-form__link">
                    {t("pages.registro_exitoso.back_to_login")}
                </Link>
            </div>
        </AuthLayout>
    );
}
