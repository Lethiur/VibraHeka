import { AdminUserPageResponse } from "@/Generated/api/users";
import { AdminUsersPage } from "@users/Domain/Entities/AdminUser";

export default class AdminUsersMapper {
    public ToDomain(dto: AdminUserPageResponse): AdminUsersPage {
        return {
            Items: dto.items.map((user) => ({
                Id: user.id,
                Email: user.email,
                FirstName: user.firstName,
                LastName: user.lastName,
            })),
            ContinuationToken: dto.continuationToken ?? null,
        };
    }
}
