import { RegistrationCommand } from "@auth/Domain/Commands/RegistrationCommand.ts";
import AuthDatasource from "../Datasources/AuthDatasource";
import { AuthErrorCodes } from "../../Domain/Errors/AuthErrorCodes";
import { Result } from "neverthrow";
import { IAuthRepository } from "../../Domain/Repositories/IAuthRepository";
import { VerificationCommand } from "@auth/Domain/Commands/VerificationCommand.ts";
import { LoginCommand } from "@auth/Domain/Commands/LoginCommand.ts";
import { ForgotPasswordCommand } from "@auth/Domain/Commands/ForgotPasswordCommand.ts";
import { ResetPasswordCommand } from "@auth/Domain/Commands/ResetPasswordCommand.ts";
import { AuthenticateUserResponse, RegisterUserResponse } from "@/Generated/api/authentication";
import AuthMapper from "@auth/Data/Mappers/AuthMapper.ts";
import { RegistrationResult } from "@auth/Domain/ValueObjects/RegistrationResult.ts";
import { AuthenticationResult } from "@auth/Domain/ValueObjects/AuthenticationResult.ts";
import { parseErrorCode } from "@core/Domain/Errors/ParseErrorCode";

export class AuthRepositoryImpl implements IAuthRepository {

    constructor(
        private readonly datasource: AuthDatasource,
        private readonly mapper: AuthMapper = new AuthMapper()
    ) {
    }

    private toAuthError(code: string): AuthErrorCodes {
        return parseErrorCode(AuthErrorCodes, code, AuthErrorCodes.UNKNOWN_ERROR);
    }

    /**
     * Authenticates a user based on the provided login data.
     *
     * @param {LoginCommand} command - The login credentials and associated information required for authentication.
     * @return {Promise<Result<AuthenticationResult, AuthErrorCodes>>} A promise that resolves to the result of the login operation,
     * containing either the authentication result data or authentication error codes.
     */
    public async Login(command: LoginCommand): Promise<Result<AuthenticationResult, AuthErrorCodes>> {
        const result: Result<AuthenticateUserResponse, string> = await this.datasource.Login(command);
        return result
            .map<AuthenticationResult>((response) => this.mapper.ToLoginResult(response))
            .mapErr((error) => this.toAuthError(error));
    }

    /**
     * Verifies the provided data to determine its authenticity or validity.
     *
     * @param {VerificationCommand} command - The data to be verified.
     * @return {Promise<Result<void, AuthErrorCodes>>} A promise that resolves with a result indicating success or failure, or an error code if verification fails.
     */
    public async Verify(command: VerificationCommand): Promise<Result<void, AuthErrorCodes>> {
        const result: Result<void, string> = await this.datasource.Verify(command);
        return result.mapErr((error) => this.toAuthError(error));
    }

    /**
     * Registers a new user with the provided registration data.
     *
     * @param {RegistrationCommand} command - The registration data containing the user's email, password, and full name.
     * @return {Promise<Result<RegistrationResult, AuthErrorCodes>>} A promise that resolves to a result containing either the registration result or an authentication error code.
     */
    public async Register(command: RegistrationCommand): Promise<Result<RegistrationResult, AuthErrorCodes>> {
        const result: Result<RegisterUserResponse, string> = await this.datasource.register(command);
        return result
            .map((response) => this.mapper.ToRegistrationResult(response))
            .mapErr((error) => this.toAuthError(error));
    }

    /**
     * Resends the verification code to the specified email address.
     *
     * @param {string} email - The email address to resend the verification code to.
     * @return {Promise<Result<void, AuthErrorCodes>>} A promise that resolves with a `Result` containing either a success or error message.
     */
    public async ResendVerificationCode(email: string): Promise<Result<void, AuthErrorCodes>> {
        const result: Result<void, string> = await this.datasource.ResendVerificationCode(email);
        return result.mapErr((error) => this.toAuthError(error));
    }

    /**
     * Starts the forgot-password flow for the given email.
     *
     * @param {ForgotPasswordCommand} command - The data needed to request password recovery.
     * @return {Promise<Result<void, AuthErrorCodes>>} A promise that resolves with success or an auth error code.
     */
    public async ForgotPassword(command: ForgotPasswordCommand): Promise<Result<void, AuthErrorCodes>> {
        const result: Result<void, string> = await this.datasource.ForgotPassword(command.Email);
        return result.mapErr((error) => this.toAuthError(error));
    }

    /**
     * Completes forgot-password confirmation with token and new password.
     *
     * @param {ResetPasswordCommand} command - The values required to set the new password.
     * @return {Promise<Result<void, AuthErrorCodes>>} A promise that resolves with success or an auth error code.
     */
    public async ResetPassword(command: ResetPasswordCommand): Promise<Result<void, AuthErrorCodes>> {
        const result: Result<void, string> = await this.datasource.ConfirmForgotPassword(command);
        return result.mapErr((error) => this.toAuthError(error));
    }
}
