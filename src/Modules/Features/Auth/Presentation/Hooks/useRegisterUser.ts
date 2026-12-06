import { useContext } from "react";
import { RegisterUseCaseContext } from "../Context/RegisterUseCaseContext";
import RegisterUserUseCase from "@auth/Application/UseCases/RegisterUser/RegisterUserUseCase.ts";
import { RegistrationResult } from "@auth/Domain/ValueObjects/RegistrationResult.ts";
import { AuthErrorCodes } from "@auth/Domain/Errors/AuthErrorCodes.ts";
import { RegistrationCommand } from "@auth/Domain/Commands/RegistrationCommand.ts";
import GenericUseMutation from "@core/Presentation/Hooks/GenericUseMutation.ts";

/**
 * A custom React hook that provides functionality for registering a new user.
 */
export function useRegisterUser() {
    const useCase: RegisterUserUseCase = useContext(RegisterUseCaseContext);

    const mutation = GenericUseMutation<RegistrationResult, AuthErrorCodes, RegistrationCommand>(
        ["register-user"],
        (data: RegistrationCommand) => useCase.execute(data),
    );

    return {
        data: mutation.data,
        error: mutation.error,
        fromErrors: mutation.validationErrors ?? {},
        clearFieldError: mutation.clearFieldError,
        loading: mutation.loading,
        success: mutation.success,
        registerUser: mutation.execute,
    };
}
