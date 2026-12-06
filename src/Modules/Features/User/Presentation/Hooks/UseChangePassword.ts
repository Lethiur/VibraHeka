import { useContext } from "react";
import GenericUseMutation from "@core/Presentation/Hooks/GenericUseMutation";
import { ChangePasswordContext } from "@users/Presentation/Context/ChangePasswordContext";
import { IChangePasswordData } from "@users/Domain/Entities/IChangePasswordData";
import { ProfileErrors } from "@users/Domain/Errors/ProfileErrors";

export default function UseChangePassword() {
    const useCase = useContext(ChangePasswordContext);

    const mutation = GenericUseMutation<void, ProfileErrors, IChangePasswordData>(
        ["change-password"],
        (data: IChangePasswordData) => useCase.Execute(data),
    );

    const ChangePassword = async (data: IChangePasswordData): Promise<void> => {
        await mutation.executeResult(data);
    };

    return {
        ChangePassword,
        loading: mutation.loading,
        error: mutation.error,
        success: mutation.success,
        formErrors: mutation.validationErrors ?? {},
        clearFieldError: mutation.clearFieldError,
    };
}
