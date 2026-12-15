import React from "react";
import { err, ok } from "neverthrow";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { act, renderHook, waitFor } from "@testing-library/react";

jest.mock("@users/Domain/Composition/AdminUsersComposition", () => ({
    getAdminUsersPageUseCase: {},
    getAdminUserSubscriptionUseCase: {},
    adminUpdateUserSubscriptionUseCase: {},
}));

import AdminUsersContext from "@users/Presentation/Context/AdminUsersContext";
import AdminUserSubscriptionContext from "@users/Presentation/Context/AdminUserSubscriptionContext";
import IGetAdminUsersPageUseCase from "@users/Application/UseCases/GetAdminUsersPage/IGetAdminUsersPageUseCase";
import IGetAdminUserSubscriptionUseCase from "@users/Application/UseCases/GetAdminUserSubscription/IGetAdminUserSubscriptionUseCase";
import UseGetAdminUsers, {
    ADMIN_USERS_PAGE_SIZE,
    ADMIN_USERS_QUERY_KEY,
    ADMIN_USERS_STALE_TIME_MS,
    INVALID_ADMIN_USERS_CURSOR_ERROR,
} from "@users/Presentation/Hooks/UseGetAdminUsers";

describe("UseGetAdminUsers", () => {
    const createWrapper = (
        queryClient: QueryClient,
        listUseCase: IGetAdminUsersPageUseCase,
        subscriptionUseCase: IGetAdminUserSubscriptionUseCase,
    ) =>
        function Wrapper({ children }: { children: React.ReactNode }) {
            return React.createElement(
                QueryClientProvider,
                { client: queryClient },
                React.createElement(
                    AdminUsersContext.Provider,
                    { value: listUseCase },
                    React.createElement(
                        AdminUserSubscriptionContext.Provider,
                        { value: subscriptionUseCase },
                        children,
                    ),
                ),
            );
        };

    it("loads users with page size 20 without per-user subscription requests and supports pagination", async () => {
        const queryClient = new QueryClient();
        const listUseCase: IGetAdminUsersPageUseCase = {
            Execute: jest
                .fn()
                .mockResolvedValueOnce(ok({
                    Items: [
                        {
                            Id: "u-1",
                            Email: "ana@example.com",
                            FirstName: "Ana",
                            LastName: "Pérez",
                            SubscriptionStatus: "active",
                        },
                        {
                            Id: "u-2",
                            Email: "luis@example.com",
                            FirstName: "Luis",
                            LastName: "García",
                            SubscriptionStatus: null,
                        },
                    ],
                    ContinuationToken: "cursor-1",
                }))
                .mockResolvedValueOnce(ok({
                    Items: [
                        {
                            Id: "u-3",
                            Email: "eva@example.com",
                            FirstName: "Eva",
                            LastName: "Soto",
                            SubscriptionStatus: "trailing",
                        },
                    ],
                    ContinuationToken: null,
                })),
        };
        const subscriptionUseCase: IGetAdminUserSubscriptionUseCase = {
            Execute: jest.fn(),
        };

        expect(ADMIN_USERS_PAGE_SIZE).toBe(20);

        const { result } = renderHook(() => UseGetAdminUsers(), {
            wrapper: createWrapper(queryClient, listUseCase, subscriptionUseCase),
        });

        await waitFor(() => expect(result.current.loading).toBe(false));

        expect(listUseCase.Execute).toHaveBeenCalledTimes(1);
        expect(listUseCase.Execute).toHaveBeenCalledWith(20, undefined);
        expect(subscriptionUseCase.Execute).not.toHaveBeenCalled();
        expect(result.current.users).toEqual([
            {
                id: "u-1",
                name: "Ana",
                lastName: "Pérez",
                email: "ana@example.com",
                subscriptionStatus: "active",
            },
            {
                id: "u-2",
                name: "Luis",
                lastName: "García",
                email: "luis@example.com",
                subscriptionStatus: null,
            },
        ]);
        expect(result.current.hasMore).toBe(true);

        await act(async () => {
            await result.current.loadMore();
        });

        await waitFor(() => expect(result.current.users).toHaveLength(3));
        expect(listUseCase.Execute).toHaveBeenNthCalledWith(2, 20, "cursor-1");
        expect(subscriptionUseCase.Execute).not.toHaveBeenCalled();
        expect(result.current.hasMore).toBe(false);
    });

    it("configures staleTime and disables refetchOnWindowFocus, refetchOnReconnect, and retry", async () => {
        const queryClient = new QueryClient();
        const listUseCase: IGetAdminUsersPageUseCase = {
            Execute: jest.fn().mockResolvedValue(ok({
                Items: [
                    {
                        Id: "u-1",
                        Email: "ana@example.com",
                        FirstName: "Ana",
                        LastName: "Pérez",
                        SubscriptionStatus: "active",
                    },
                ],
                ContinuationToken: null,
            })),
        };
        const subscriptionUseCase: IGetAdminUserSubscriptionUseCase = {
            Execute: jest.fn(),
        };

        const wrapper = createWrapper(queryClient, listUseCase, subscriptionUseCase);
        const { result, unmount } = renderHook(() => UseGetAdminUsers(), { wrapper });

        await waitFor(() => expect(result.current.loading).toBe(false));

        const cachedQuery = queryClient.getQueryCache().find({
            queryKey: [...ADMIN_USERS_QUERY_KEY, { limit: ADMIN_USERS_PAGE_SIZE, search: "" }],
        });
        expect(cachedQuery?.options).toMatchObject({
            staleTime: ADMIN_USERS_STALE_TIME_MS,
            refetchOnWindowFocus: false,
            refetchOnReconnect: false,
            retry: false,
        });

        act(() => {
            window.dispatchEvent(new Event("focus"));
        });
        unmount();

        const { result: remounted } = renderHook(() => UseGetAdminUsers(), { wrapper });
        expect(remounted.current.users).toHaveLength(1);
        expect(listUseCase.Execute).toHaveBeenCalledTimes(1);
    });

    it("flags invalid cursor errors and restarts from the first page", async () => {
        const queryClient = new QueryClient();
        const listUseCase: IGetAdminUsersPageUseCase = {
            Execute: jest
                .fn()
                .mockResolvedValueOnce(ok({
                    Items: [
                        {
                            Id: "u-1",
                            Email: "first@example.com",
                            FirstName: "First",
                            LastName: "User",
                            SubscriptionStatus: null,
                        },
                    ],
                    ContinuationToken: "expired-cursor",
                }))
                .mockResolvedValueOnce(err(INVALID_ADMIN_USERS_CURSOR_ERROR))
                .mockResolvedValueOnce(ok({
                    Items: [
                        {
                            Id: "u-2",
                            Email: "restarted@example.com",
                            FirstName: "Restarted",
                            LastName: "User",
                            SubscriptionStatus: "active",
                        },
                    ],
                    ContinuationToken: null,
                })),
        };
        const subscriptionUseCase: IGetAdminUserSubscriptionUseCase = {
            Execute: jest.fn(),
        };

        const { result } = renderHook(() => UseGetAdminUsers(), {
            wrapper: createWrapper(queryClient, listUseCase, subscriptionUseCase),
        });

        await waitFor(() => expect(result.current.loading).toBe(false));

        await act(async () => {
            await result.current.loadMore();
        });

        await waitFor(() => expect(result.current.invalidCursor).toBe(true));
        expect(result.current.error).toBe(INVALID_ADMIN_USERS_CURSOR_ERROR);

        await act(async () => {
            await result.current.restartFromFirstPage();
        });

        await waitFor(() => expect(result.current.invalidCursor).toBe(false));
        expect(listUseCase.Execute).toHaveBeenNthCalledWith(3, 20, undefined);
        await waitFor(() => expect(result.current.users[0]?.email).toBe("restarted@example.com"));
    });

    it("omits search argument for empty/blank queries and passes trimmed search query when non-blank", async () => {
        const queryClient = new QueryClient();
        const listUseCase: IGetAdminUsersPageUseCase = {
            Execute: jest
                .fn()
                .mockResolvedValueOnce(ok({
                    Items: [
                        {
                            Id: "u-1",
                            Email: "all@example.com",
                            FirstName: "All",
                            LastName: "Users",
                            SubscriptionStatus: null,
                        },
                    ],
                    ContinuationToken: null,
                }))
                .mockResolvedValueOnce(ok({
                    Items: [
                        {
                            Id: "u-2",
                            Email: "ana@example.com",
                            FirstName: "Ana",
                            LastName: "García",
                            SubscriptionStatus: "active",
                        },
                    ],
                    ContinuationToken: null,
                })),
        };
        const subscriptionUseCase: IGetAdminUserSubscriptionUseCase = {
            Execute: jest.fn(),
        };

        const { result, rerender } = renderHook(
            ({ search }: { search?: string }) => UseGetAdminUsers(search),
            {
                initialProps: { search: "   " },
                wrapper: createWrapper(queryClient, listUseCase, subscriptionUseCase),
            },
        );

        await waitFor(() => expect(result.current.loading).toBe(false));
        expect(listUseCase.Execute).toHaveBeenNthCalledWith(1, 20, undefined);
        expect(result.current.users[0]?.email).toBe("all@example.com");

        rerender({ search: "  ana  " });

        await waitFor(() => expect(result.current.users[0]?.email).toBe("ana@example.com"));
        expect(listUseCase.Execute).toHaveBeenNthCalledWith(2, 20, undefined, "ana");
    });
});
