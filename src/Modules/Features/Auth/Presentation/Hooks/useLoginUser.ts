import { useContext } from "react";
import { NavigateFunction, useNavigate } from "react-router-dom";
import { useSetAtom } from "jotai";
import { LoginUserUseCaseContext } from "../Context/LoginUserUseCaseContext";
import { LoginCommand } from "@auth/Domain/Commands/LoginCommand.ts";
import { AuthenticationResult } from "@auth/Domain/ValueObjects/AuthenticationResult.ts";
import { AuthErrorCodes } from "@auth/Domain/Errors/AuthErrorCodes.ts";
import GenericUseMutation from "@core/Presentation/Hooks/GenericUseMutation.ts";
import useLocalStorage from "@core/Presentation/Hooks/UseLocalStorage.ts";
import { STORAGE_KEYS } from "@core/Infrastructure/Storage/StorageKeys.ts";
import { isAuthenticatedAtom } from "@core/Presentation/Storage/AuthAtom.ts";

/**
 * A custom hook for managing the login user process, including state for loading, error, success, and form validation errors.
 */
export default function useLoginUser() {
    const useCase = useContext(LoginUserUseCaseContext);
    const localStorage = useLocalStorage();
    const navigate: NavigateFunction = useNavigate();
    const setIsAuthenticated = useSetAtom(isAuthenticatedAtom);

    const mutation = GenericUseMutation<AuthenticationResult, AuthErrorCodes, LoginCommand>(
        ["authenticate-user"],
        (data: LoginCommand) => useCase.execute(data),
        {
            onSuccess: () => {
                localStorage.remove(STORAGE_KEYS.PASSWORD);
                setIsAuthenticated(true);
                navigate('/actividades');
            },
        },
    );

    return {
        loading: mutation.loading,
        error: mutation.error,
        success: mutation.success,
        formErrors: mutation.validationErrors ?? {},
        clearFieldError: mutation.clearFieldError,
        loginUser: mutation.execute,
    };
}
