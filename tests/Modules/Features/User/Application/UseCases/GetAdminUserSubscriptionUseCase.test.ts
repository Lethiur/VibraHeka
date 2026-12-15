import { err, ok } from "neverthrow";
import { AdminUserSubscription } from "@users/Domain/Entities/AdminUserSubscription";
import IAdminUserSubscriptionRepository from "@users/Domain/Repositories/IAdminUserSubscriptionRepository";
import GetAdminUserSubscriptionUseCaseImpl from "@users/Application/UseCases/GetAdminUserSubscription/GetAdminUserSubscriptionUseCaseImpl";

describe("GetAdminUserSubscriptionUseCase", () => {
    const subscription: AdminUserSubscription = {
        StartDate: "2026-01-01T00:00:00.000Z",
        EndDate: "2026-12-31T00:00:00.000Z",
        SubscriptionStatus: "active",
        OrderStatus: "Paid",
    };

    it("treats only NOT_FOUND as an absent subscription", async () => {
        const repository: IAdminUserSubscriptionRepository = {
            GetUserSubscription: jest.fn().mockResolvedValue(err("NOT_FOUND")),
        };
        const result = await new GetAdminUserSubscriptionUseCaseImpl(repository).Execute("u-1");

        expect(result).toEqual(ok(null));
    });

    it("keeps other backend errors as errors", async () => {
        const repository: IAdminUserSubscriptionRepository = {
            GetUserSubscription: jest.fn().mockResolvedValue(err("NETWORK_ERROR")),
        };
        const result = await new GetAdminUserSubscriptionUseCaseImpl(repository).Execute("u-1");

        expect(result).toEqual(err("NETWORK_ERROR"));
    });

    it("returns an existing subscription unchanged", async () => {
        const repository: IAdminUserSubscriptionRepository = {
            GetUserSubscription: jest.fn().mockResolvedValue(ok(subscription)),
        };
        const result = await new GetAdminUserSubscriptionUseCaseImpl(repository).Execute("u-1");

        expect(result).toEqual(ok(subscription));
    });
});
