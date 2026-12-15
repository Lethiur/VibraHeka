import { Result } from "neverthrow";
import { AdminUsersPage } from "@users/Domain/Entities/AdminUser";
import IAdminUsersRepository from "@users/Domain/Repositories/IAdminUsersRepository";
import IGetAdminUsersPageUseCase from "@users/Application/UseCases/GetAdminUsersPage/IGetAdminUsersPageUseCase";

export default class GetAdminUsersPageUseCaseImpl implements IGetAdminUsersPageUseCase {
    constructor(private readonly repository: IAdminUsersRepository) {}

    public Execute(
        limit: number,
        continuationToken?: string,
        search?: string,
    ): Promise<Result<AdminUsersPage, string>> {
        return this.repository.GetUsersPage(limit, continuationToken, search);
    }
}
