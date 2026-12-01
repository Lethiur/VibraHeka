import React from "react";
import { Link, useSearchParams } from "react-router-dom";
import { KeyRound } from "lucide-react";
import { useTranslation } from "react-i18next";
import AuthLayout from "@auth/Presentation/layouts/AuthLayout/AuthLayout";
import ErrorBox from "@core/Presentation/Components/atoms/ErrorBox/ErrorBox";
import PrimaryButton from "@core/Presentation/Components/atoms/PrimaryButton/PrimaryButton";
import useResetPassword from "@auth/Presentation/Hooks/useResetPassword";
import { AuthApplicationErrors } from "@auth/Application/Errors/AuthApplicationErrors";
import PasswordConfirmationFields
    from "@auth/Presentation/Components/Molecules/PasswordConfirmationFields/PasswordConfirmationFields";
import { useState } from "react";
import {ResetPasswordCommand} from "@auth/Domain/Commands/ResetPasswordCommand.ts";

/**
 * Component for handling the reset password functionality.
 *
 * This component provides a form for users to reset their password by providing
 * a new password and its confirmation. It utilizes a token from the URL query
 * parameters to validate the reset request.
 *
 * @return {JSX.Element} The rendered ResetPassword component.
 */
export default function ResetPassword(): JSX.Element {

    // Query params
    const [searchParams] = useSearchParams();
    const resetPasswordToken: string = searchParams.get("token") || "";
    const hasToken: boolean = resetPasswordToken.trim().length > 0;

    // State variables
    const [newPassword, setNewPassword] = useState("");
    const [newPasswordConfirmation, setNewPasswordConfirmation] = useState("");

    // Hooks
    const { t } = useTranslation();
    const { ResetPassword, formErrors, error, loading, success } = useResetPassword();


    /**
     * Handles the form submission for resetting a password.
     *
     * @param {React.FormEvent<HTMLFormElement>} event - The form submission event.
     * @return {Promise<void>} A promise that resolves when the form handling is complete.
     */
    async function handleSubmit(event: React.FormEvent<HTMLFormElement>): Promise<void> {
        event.preventDefault();

        const formData = new FormData(event.currentTarget);
        const data: ResetPasswordCommand = {
            encryptedToken: resetPasswordToken,
            newPassword: (formData.get("newPassword") as string) || "",
            newPasswordConfirmation: (formData.get("newPasswordConfirmation") as string) || ""
        };

        ResetPassword(data);
    }

    return (
        <AuthLayout title={t("pages.reset_password.title")} subtitle={t("pages.reset_password.description")}>
            <div className="auth-form__status-icon" aria-hidden="true">
                <KeyRound size={24} />
            </div>
            <ErrorBox
                message={!hasToken ? t(`errors.auth.${AuthApplicationErrors.RESET_PASSWORD_TOKEN_NOT_PRESENT}`) : null}
                variant="danger"
            />
            <ErrorBox message={error ? t(`errors.auth.${error}`) : null} variant="danger" />
            <ErrorBox message={success ? t("pages.reset_password.form.success_message") : null} variant="success" />

            <form onSubmit={handleSubmit} noValidate>
                <PasswordConfirmationFields
                    passwordName="newPassword"
                    passwordLabel={t("pages.reset_password.form.password_label")}
                    passwordValue={newPassword}
                    onPasswordChange={(event) => setNewPassword(event.target.value)}
                    passwordHelpText={t("pages.reset_password.form.password_help")}
                    passwordError={formErrors.newPassword ? t(`errors.auth.${formErrors.newPassword}`) : undefined}
                    confirmationName="newPasswordConfirmation"
                    confirmationLabel={t("pages.reset_password.form.password_confirmation_label")}
                    confirmationValue={newPasswordConfirmation}
                    onConfirmationChange={(event) => setNewPasswordConfirmation(event.target.value)}
                    confirmationHelpText={t("pages.reset_password.form.password_confirmation_help")}
                    confirmationError={formErrors.newPasswordConfirmation ? t(`errors.auth.${formErrors.newPasswordConfirmation}`) : undefined}
                    disabled={loading || !hasToken}
                />

                <div className="auth-form__submit">
                    <PrimaryButton
                        label={loading ? t("pages.reset_password.form.submitting_button") : t("pages.reset_password.form.submit_button")}
                        type="submit"
                        variant="primary"
                        trackId="submit_reset_password_form"
                        disabled={loading || !hasToken}
                        fullWidth={true}
                    />
                </div>
            </form>

            <div className="auth-form__footer">
                <Link to="/login" className="auth-form__link">
                    {t("pages.reset_password.form.back_to_login")}
                </Link>
            </div>
        </AuthLayout>
    );
}
