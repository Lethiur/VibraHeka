import { Result } from "neverthrow";
import { AdminUsersPage } from "@users/Domain/Entities/AdminUser";
import IAdminUsersRepository from "@users/Domain/Repositories/IAdminUsersRepository";
import AdminUsersDatasource from "@users/Data/Datasources/AdminUsersDatasource";
import AdminUsersMapper from "@users/Data/Mappers/AdminUsersMapper";

export default class AdminUsersRepositoryImpl implements IAdminUsersRepository {
    constructor(
        private readonly datasource: AdminUsersDatasource,
        private readonly mapper: AdminUsersMapper = new AdminUsersMapper(),
    ) {}

    public async GetUsersPage(
        limit: number,
        continuationToken?: string,
        search?: string,
    ): Promise<Result<AdminUsersPage, string>> {
        const result = await this.datasource.GetUsersPage(limit, continuationToken, search);
        return result.map((page) => this.mapper.ToDomain(page));
    }
}
