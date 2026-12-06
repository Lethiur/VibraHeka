import { useContext } from "react";
import { ForgotPasswordUseCaseContext } from "@auth/Presentation/Context/ForgotPasswordUseCaseContext";
import { ForgotPasswordCommand } from "@auth/Domain/Commands/ForgotPasswordCommand.ts";
import { AuthErrorCodes } from "@auth/Domain/Errors/AuthErrorCodes.ts";
import GenericUseMutation from "@core/Presentation/Hooks/GenericUseMutation";

/**
 * A hook that provides functionality to handle the "forgot password" use case.
 */
export default function useForgotPassword() {
    const useCase = useContext(ForgotPasswordUseCaseContext);

    const mutation = GenericUseMutation<void, AuthErrorCodes, ForgotPasswordCommand>(
        ["forgot-password"],
        (data: ForgotPasswordCommand) => useCase.execute(data),
    );

    return {
        loading: mutation.loading,
        error: mutation.error,
        success: mutation.success,
        formErrors: mutation.validationErrors ?? {},
        clearFieldError: mutation.clearFieldError,
        forgotPassword: mutation.execute,
    };
}
