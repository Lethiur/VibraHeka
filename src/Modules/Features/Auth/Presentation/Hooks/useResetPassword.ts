import { useContext } from "react";
import { ResetPasswordUseCaseContext } from "@auth/Presentation/Context/ResetPasswordUseCaseContext";
import { AuthErrorCodes } from "@auth/Domain/Errors/AuthErrorCodes";
import GenericUseMutation from "@core/Presentation/Hooks/GenericUseMutation.ts";
import { ResetPasswordCommand } from "@auth/Domain/Commands/ResetPasswordCommand.ts";

/**
 * Provides functionality to manage the reset password process, including handling form errors and executing the reset password command.
 */
export default function useResetPassword() {
    const useCase = useContext(ResetPasswordUseCaseContext);

    const mutation = GenericUseMutation<void, AuthErrorCodes, ResetPasswordCommand>(
        ["reset-password"],
        (data: ResetPasswordCommand) => useCase.execute(data),
    );

    return {
        loading: mutation.loading,
        error: mutation.error,
        ResetPassword: mutation.execute,
        success: mutation.success,
        formErrors: mutation.validationErrors ?? {},
        clearFieldError: mutation.clearFieldError,
    };
}
