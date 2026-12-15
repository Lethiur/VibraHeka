import React from "react";
import { err, ok } from "neverthrow";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { renderHook, waitFor } from "@testing-library/react";

jest.mock("@users/Domain/Composition/AdminUsersComposition", () => ({
    getAdminUsersPageUseCase: {},
    getAdminUserSubscriptionUseCase: {},
    adminUpdateUserSubscriptionUseCase: {},
}));

import AdminUserSubscriptionContext from "@users/Presentation/Context/AdminUserSubscriptionContext";
import IGetAdminUserSubscriptionUseCase from "@users/Application/UseCases/GetAdminUserSubscription/IGetAdminUserSubscriptionUseCase";
import UseGetAdminUserSubscription from "@users/Presentation/Hooks/UseGetAdminUserSubscription";
import { AdminUserSubscription } from "@users/Domain/Entities/AdminUserSubscription";

describe("UseGetAdminUserSubscription", () => {
    it("does not fetch when userId is null and fetches on demand when userId is provided", async () => {
        const subscription: AdminUserSubscription = {
            StartDate: "2026-01-01T00:00:00.000Z",
            EndDate: "2026-12-31T00:00:00.000Z",
            SubscriptionStatus: "active",
            OrderStatus: "Paid",
        };
        const getSubscriptionUseCase: IGetAdminUserSubscriptionUseCase = {
            Execute: jest.fn().mockResolvedValue(ok(subscription)),
        };
        const queryClient = new QueryClient();

        const wrapper = ({ children }: { children: React.ReactNode }) =>
            React.createElement(
                QueryClientProvider,
                { client: queryClient },
                React.createElement(
                    AdminUserSubscriptionContext.Provider,
                    { value: getSubscriptionUseCase },
                    children,
                ),
            );

        const { result, rerender } = renderHook(
            ({ userId }: { userId: string | null }) => UseGetAdminUserSubscription(userId),
            {
                initialProps: { userId: null as string | null },
                wrapper,
            },
        );

        expect(result.current).toEqual({
            subscription: null,
            loading: false,
            error: null,
        });
        expect(getSubscriptionUseCase.Execute).not.toHaveBeenCalled();

        rerender({ userId: "u-1" });

        await waitFor(() => expect(result.current.loading).toBe(false));
        expect(getSubscriptionUseCase.Execute).toHaveBeenCalledTimes(1);
        expect(getSubscriptionUseCase.Execute).toHaveBeenCalledWith("u-1");
        expect(result.current.subscription).toEqual(subscription);
        expect(result.current.error).toBeNull();
    });

    it("exposes error when fetching fails", async () => {
        const getSubscriptionUseCase: IGetAdminUserSubscriptionUseCase = {
            Execute: jest.fn().mockResolvedValue(err("US-013")),
        };
        const queryClient = new QueryClient();

        const wrapper = ({ children }: { children: React.ReactNode }) =>
            React.createElement(
                QueryClientProvider,
                { client: queryClient },
                React.createElement(
                    AdminUserSubscriptionContext.Provider,
                    { value: getSubscriptionUseCase },
                    children,
                ),
            );

        const { result } = renderHook(() => UseGetAdminUserSubscription("u-err"), { wrapper });

        await waitFor(() => expect(result.current.loading).toBe(false));
        expect(result.current.subscription).toBeNull();
        expect(result.current.error).toBe("US-013");
    });
});
