import { err, ok } from "neverthrow";
import { AdminUpdateUserSubscriptionEntity } from "@users/Application/Entities/AdminUpdateUserSubscriptionEntity";
import { AdminUpdateUserSubscriptionErrors } from "@users/Application/Errors/AdminUpdateUserSubscriptionErrors";
import IAdminUpdateUserSubscriptionRepository from "@users/Application/UseCases/AdminUpdateUserSubscription/IAdminUpdateUserSubscriptionRepository";
import AdminUpdateUserSubscriptionUseCaseImpl from "@users/Application/UseCases/AdminUpdateUserSubscription/AdminUpdateUserSubscriptionUseCaseImpl";
import AdminUpdateUserSubscriptionValidator from "@users/Application/Validators/AdminUpdateUserSubscriptionValidator";

describe("AdminUpdateUserSubscriptionUseCase", () => {
    const validData: AdminUpdateUserSubscriptionEntity = {
        UserID: "user-123",
        OrderStatus: "Paid",
    };

    it("delegates the validated partial update to the repository", async () => {
        const repository: IAdminUpdateUserSubscriptionRepository = {
            UpdateUserSubscription: jest.fn().mockResolvedValue(ok(undefined)),
        };
        const useCase = new AdminUpdateUserSubscriptionUseCaseImpl(
            repository,
            new AdminUpdateUserSubscriptionValidator()
        );

        const result = await useCase.Execute(validData);

        expect(repository.UpdateUserSubscription).toHaveBeenCalledWith(validData);
        expect(result.isOk()).toBe(true);
    });

    it.each([
        ["NOT_FOUND", AdminUpdateUserSubscriptionErrors.NOT_FOUND],
        ["S-000", AdminUpdateUserSubscriptionErrors.NOT_FOUND],
        ["US-013", AdminUpdateUserSubscriptionErrors.NOT_AUTHORIZED],
        ["UNAUTHORIZED", AdminUpdateUserSubscriptionErrors.UNAUTHORIZED],
        ["S-004", AdminUpdateUserSubscriptionErrors.INVALID_UPDATE],
        ["NETWORK_ERROR", AdminUpdateUserSubscriptionErrors.NETWORK_ERROR],
    ])("maps %s to %s while preserving the backend code", async (code, expectedType) => {
        const repository: IAdminUpdateUserSubscriptionRepository = {
            UpdateUserSubscription: jest.fn().mockResolvedValue(err(code)),
        };
        const useCase = new AdminUpdateUserSubscriptionUseCaseImpl(
            repository,
            new AdminUpdateUserSubscriptionValidator()
        );

        const result = await useCase.Execute(validData);

        expect(result.isErr()).toBe(true);
        if (result.isErr()) {
            expect(result.error).toEqual({
                type: expectedType,
                code,
            });
        }
    });

    it("preserves unrecognized backend error codes", async () => {
        const repository: IAdminUpdateUserSubscriptionRepository = {
            UpdateUserSubscription: jest.fn().mockResolvedValue(err("SUBSCRIPTION_UPDATE_FAILED")),
        };
        const useCase = new AdminUpdateUserSubscriptionUseCaseImpl(
            repository,
            new AdminUpdateUserSubscriptionValidator()
        );

        const result = await useCase.Execute(validData);

        expect(result.isErr()).toBe(true);
        if (result.isErr()) {
            expect(result.error).toEqual({
                type: AdminUpdateUserSubscriptionErrors.BACKEND_ERROR,
                code: "SUBSCRIPTION_UPDATE_FAILED",
            });
        }
    });
});
