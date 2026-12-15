import AdminUsersMapper from "@users/Data/Mappers/AdminUsersMapper";
import { AdminUserPageResponse } from "@/Generated/api/users";

describe("AdminUsersMapper", () => {
    const mapper = new AdminUsersMapper();

    it("maps user data and preserves the backend continuation cursor", () => {
        const dto: AdminUserPageResponse = {
            items: [{ id: "u-1", email: "ana@example.com", firstName: "Ana", lastName: "Pérez" }],
            continuationToken: "opaque-cursor",
        };

        expect(mapper.ToDomain(dto)).toEqual({
            Items: [{ Id: "u-1", Email: "ana@example.com", FirstName: "Ana", LastName: "Pérez" }],
            ContinuationToken: "opaque-cursor",
        });
    });

    it("preserves a terminal null cursor from the API response", () => {
        const dto = {
            items: [],
            continuationToken: null,
        } as unknown as AdminUserPageResponse;

        expect(mapper.ToDomain(dto).ContinuationToken).toBeNull();
    });
});
