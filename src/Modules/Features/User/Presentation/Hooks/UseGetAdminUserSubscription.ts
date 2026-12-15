import { useContext } from "react";
import { useQuery } from "@tanstack/react-query";
import AdminUserSubscriptionContext from "@users/Presentation/Context/AdminUserSubscriptionContext";
import { ADMIN_USER_SUBSCRIPTION_QUERY_KEY } from "@users/Presentation/Hooks/UseGetAdminUsers";

export const ADMIN_USER_SUBSCRIPTION_STALE_TIME_MS = 60 * 1000;

export default function UseGetAdminUserSubscription(userId: string | null) {
    const getSubscription = useContext(AdminUserSubscriptionContext);

    const query = useQuery({
        queryKey: [...ADMIN_USER_SUBSCRIPTION_QUERY_KEY, userId],
        enabled: Boolean(userId),
        staleTime: ADMIN_USER_SUBSCRIPTION_STALE_TIME_MS,
        refetchOnWindowFocus: false,
        refetchOnReconnect: false,
        retry: false,
        queryFn: async () => {
            const result = await getSubscription.Execute(userId!);
            return result.match(
                (subscription) => subscription,
                (error) => { throw error; },
            );
        },
    });

    return {
        subscription: query.data ?? null,
        loading: Boolean(userId) && query.isPending,
        error: query.isError ? String(query.error) : null,
    };
}
