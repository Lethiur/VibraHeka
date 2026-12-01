import {
    AuthenticateUserRequest,
    AuthenticateUserResponse,
    AuthenticateUserResponseRoleEnum,
    ChangePasswordRequest,
    ConfirmResetPasswordRequest,
    RegisterUserRequest,
    RegisterUserResponse,
    VerifyUserRequest,
} from "@/Generated/api/authentication";
import { RegistrationCommand } from "@auth/Domain/Commands/RegistrationCommand.ts";
import { VerificationCommand } from "@auth/Domain/Commands/VerificationCommand.ts";
import { LoginCommand } from "@auth/Domain/Commands/LoginCommand.ts";
import { ResetPasswordCommand } from "@auth/Domain/Commands/ResetPasswordCommand.ts";
import ChangePasswordCommand from "@auth/Domain/Commands/ChangePasswordCommand.ts";
import { UserRoles } from "@auth/Domain/Enums/UserRoles.ts";
import { RegistrationResult } from "@auth/Domain/ValueObjects/RegistrationResult.ts";
import { AuthenticationResult } from "@auth/Domain/ValueObjects/AuthenticationResult.ts";

export default class AuthMapper {
    public ToRegistrationRequest(command: RegistrationCommand): RegisterUserRequest {
        return {
            email: command.email,
            password: command.password,
            firstName: command.firstName,
            lastName: "",
            timezoneID: command.timezone,
            middleName: "",
        };
    }

    public ToVerificationRequest(command: VerificationCommand): VerifyUserRequest {
        return {
            encryptedCode: command.encryptedCode,
        };
    }

    public ToLoginRequest(command: LoginCommand): AuthenticateUserRequest {
        return {
            email: command.email,
            password: command.password,
        };
    }

    public ToConfirmPasswordRequest(command: ResetPasswordCommand): ConfirmResetPasswordRequest {
        return {
            newPasswordConfirmation: command.newPasswordConfirmation,
            newPassword: command.newPassword,
            encryptedToken: command.encryptedToken,
        };
    }

    public ToChangePasswordRequest(command: ChangePasswordCommand): ChangePasswordRequest {
        return {
            newPasswordConfirmation: command.newPasswordConfirmation,
            newPassword: command.newPassword,
            currentPassword: command.currentPassword,
        };
    }

    public ToRegistrationResult(response: RegisterUserResponse): RegistrationResult {
        return {
            userId: response.userId,
            needsConfirmation: response.needsConfirmation,
        };
    }

    public ToLoginResult(response: AuthenticateUserResponse): AuthenticationResult {
        return {
            role: this.ToDomainRole(response.role),
            accessToken: response.accessToken,
            refreshToken: response.refreshToken,
        };
    }

    public ToDomainRole(role: AuthenticateUserResponseRoleEnum): UserRoles {
        switch (role) {
            case AuthenticateUserResponseRoleEnum.Admin:
                return UserRoles.Admin;
            case AuthenticateUserResponseRoleEnum.User:
                return UserRoles.User;
            case AuthenticateUserResponseRoleEnum.Therapist:
                return UserRoles.Therapist;
            default:
                throw new Error(`Unknown role: ${role}`);
        }
    }
}
