import { Result } from "neverthrow";
import { AdminUsersPage } from "@users/Domain/Entities/AdminUser";

export default interface IGetAdminUsersPageUseCase {
    Execute(limit: number, continuationToken?: string, search?: string): Promise<Result<AdminUsersPage, string>>;
}
