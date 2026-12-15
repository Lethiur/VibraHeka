import { useContext } from "react";
import { useInfiniteQuery, useQueryClient } from "@tanstack/react-query";
import AdminUsersContext from "@users/Presentation/Context/AdminUsersContext";
import { AdminUser } from "@users/Domain/Entities/AdminUser";
import { AdminUserRowViewModel } from "@users/Presentation/ViewModels/AdminUserRowViewModel";

export const ADMIN_USERS_PAGE_SIZE = 20;
export const ADMIN_USERS_STALE_TIME_MS = 5 * 60 * 1000;
export const ADMIN_USERS_QUERY_KEY = ["admin-users", "list"] as const;
export const ADMIN_USER_SUBSCRIPTION_QUERY_KEY = ["admin-users", "subscription"] as const;
export const INVALID_ADMIN_USERS_CURSOR_ERROR = "US-020";

export function getNextAdminUsersCursor(
    page: { ContinuationToken: string | null },
): string | undefined {
    return page.ContinuationToken ?? undefined;
}

export default function UseGetAdminUsers(search?: string) {
    const getUsersPage = useContext(AdminUsersContext);
    const queryClient = useQueryClient();
    const normalizedSearch = search?.trim() || undefined;
    const queryKey = [
        ...ADMIN_USERS_QUERY_KEY,
        { limit: ADMIN_USERS_PAGE_SIZE, search: normalizedSearch ?? "" },
    ] as const;

    const usersQuery = useInfiniteQuery({
        queryKey,
        initialPageParam: undefined as string | undefined,
        queryFn: async ({ pageParam }) => {
            const result = normalizedSearch
                ? await getUsersPage.Execute(ADMIN_USERS_PAGE_SIZE, pageParam, normalizedSearch)
                : await getUsersPage.Execute(ADMIN_USERS_PAGE_SIZE, pageParam);
            return result.match(
                (page) => page,
                (error) => { throw error; },
            );
        },
        getNextPageParam: getNextAdminUsersCursor,
        staleTime: ADMIN_USERS_STALE_TIME_MS,
        refetchOnWindowFocus: false,
        refetchOnReconnect: false,
        retry: false,
    });

    const users: AdminUser[] = usersQuery.data?.pages.flatMap((page) => page.Items) ?? [];
    const rows: AdminUserRowViewModel[] = users.map((user) => ({
        id: user.Id,
        name: user.FirstName,
        lastName: user.LastName,
        email: user.Email,
        subscriptionStatus: user.SubscriptionStatus,
    }));

    const restartFromFirstPage = async (): Promise<void> => {
        await queryClient.resetQueries({
            queryKey,
            exact: true,
        });
    };

    return {
        users: rows,
        loading: usersQuery.isLoading,
        loadingMore: usersQuery.isFetchingNextPage,
        hasMore: usersQuery.hasNextPage,
        error: usersQuery.isError ? String(usersQuery.error) : null,
        invalidCursor: String(usersQuery.error) === INVALID_ADMIN_USERS_CURSOR_ERROR,
        loadMore: () => usersQuery.fetchNextPage(),
        restartFromFirstPage,
    };
}
