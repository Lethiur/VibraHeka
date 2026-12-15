import { useContext, useEffect, useRef } from "react";
import { useInfiniteQuery, useQueries, useQueryClient } from "@tanstack/react-query";
import AdminUsersContext from "@users/Presentation/Context/AdminUsersContext";
import AdminUserSubscriptionContext from "@users/Presentation/Context/AdminUserSubscriptionContext";
import { AdminUser } from "@users/Domain/Entities/AdminUser";
import { AdminUserRowViewModel } from "@users/Presentation/ViewModels/AdminUserRowViewModel";

export const ADMIN_USERS_PAGE_SIZE = 50;
export const ADMIN_USERS_QUERY_KEY = ["admin-users", "list"] as const;
export const ADMIN_USER_SUBSCRIPTION_QUERY_KEY = ["admin-users", "subscription"] as const;
export const INVALID_ADMIN_USERS_CURSOR_ERROR = "US-020";
export const SUBSCRIPTION_MAX_CONCURRENCY = 4;
export const SUBSCRIPTION_MIN_INTERVAL_MS = 125;
export const RATE_LIMIT_ERROR_CODE = "E-997";
export const MAX_RATE_LIMIT_RETRIES = 2;
export const RATE_LIMIT_RETRY_BASE_MS = 300;

export interface RateLimiterOptions {
    maxConcurrent?: number;
    minIntervalMs?: number;
}

export function createRateLimitedQueue({
    maxConcurrent = SUBSCRIPTION_MAX_CONCURRENCY,
    minIntervalMs = SUBSCRIPTION_MIN_INTERVAL_MS,
}: RateLimiterOptions = {}) {
    let activeCount = 0;
    let lastStartedAt = 0;
    let timerId: ReturnType<typeof setTimeout> | null = null;
    let disposed = false;
    const queue: Array<{
        task: () => Promise<unknown>;
        resolve: (value: unknown) => void;
        reject: (reason?: unknown) => void;
        signal?: AbortSignal;
    }> = [];

    const drain = (): void => {
        if (disposed || activeCount >= maxConcurrent || queue.length === 0) {
            return;
        }

        const now = Date.now();
        const elapsed = now - lastStartedAt;
        const waitMs = lastStartedAt === 0 ? 0 : Math.max(0, minIntervalMs - elapsed);

        if (waitMs > 0) {
            if (timerId === null) {
                timerId = setTimeout(() => {
                    timerId = null;
                    drain();
                }, waitMs);
            }
            return;
        }

        const next = queue.shift();
        if (!next) return;

        if (next.signal?.aborted) {
            next.reject(new DOMException("Aborted", "AbortError"));
            drain();
            return;
        }

        activeCount += 1;
        lastStartedAt = Date.now();

        Promise.resolve()
            .then(() => next.task())
            .then(next.resolve, next.reject)
            .finally(() => {
                activeCount -= 1;
                drain();
            });

        if (activeCount < maxConcurrent && queue.length > 0) {
            drain();
        }
    };

    const enqueue = <T>(task: () => Promise<T>, signal?: AbortSignal): Promise<T> => {
        if (disposed || signal?.aborted) {
            return Promise.reject(new DOMException("Aborted", "AbortError"));
        }

        return new Promise<T>((resolve, reject) => {
            queue.push({
                task,
                resolve: resolve as (value: unknown) => void,
                reject,
                signal,
            });
            drain();
        });
    };

    const dispose = (): void => {
        disposed = true;
        if (timerId !== null) {
            clearTimeout(timerId);
            timerId = null;
        }
        while (queue.length > 0) {
            const item = queue.shift();
            item?.reject(new DOMException("Aborted", "AbortError"));
        }
    };

    return { enqueue, dispose };
}

function waitWithSignal(ms: number, signal?: AbortSignal): Promise<void> {
    if (signal?.aborted) {
        return Promise.reject(new DOMException("Aborted", "AbortError"));
    }

    return new Promise((resolve, reject) => {
        const onAbort = (): void => {
            clearTimeout(timeoutId);
            reject(new DOMException("Aborted", "AbortError"));
        };
        const timeoutId = setTimeout(() => {
            signal?.removeEventListener("abort", onAbort);
            resolve();
        }, ms);
        signal?.addEventListener("abort", onAbort, { once: true });
    });
}

export async function executeWithRateLimitRetry<T>(
    run: () => Promise<T>,
    enqueue: <R>(task: () => Promise<R>, signal?: AbortSignal) => Promise<R>,
    options: { maxRetries?: number; baseDelayMs?: number; signal?: AbortSignal } = {},
): Promise<T> {
    const {
        maxRetries = MAX_RATE_LIMIT_RETRIES,
        baseDelayMs = RATE_LIMIT_RETRY_BASE_MS,
        signal,
    } = options;

    let attempt = 0;
    while (true) {
        try {
            return await enqueue(run, signal);
        } catch (error) {
            if (error !== RATE_LIMIT_ERROR_CODE || attempt >= maxRetries || signal?.aborted) {
                throw error;
            }
            attempt += 1;
            await waitWithSignal(baseDelayMs * attempt, signal);
        }
    }
}

export function getNextAdminUsersCursor(
    page: { ContinuationToken: string | null },
): string | undefined {
    return page.ContinuationToken ?? undefined;
}

export default function UseGetAdminUsers() {
    const getUsersPage = useContext(AdminUsersContext);
    const getSubscription = useContext(AdminUserSubscriptionContext);
    const queryClient = useQueryClient();
    const subscriptionQueueRef = useRef<ReturnType<typeof createRateLimitedQueue> | null>(null);

    const getSubscriptionQueue = () => {
        if (!subscriptionQueueRef.current) {
            subscriptionQueueRef.current = createRateLimitedQueue();
        }
        return subscriptionQueueRef.current;
    };

    useEffect(() => {
        return () => {
            subscriptionQueueRef.current?.dispose();
            subscriptionQueueRef.current = null;
        };
    }, []);

    const usersQuery = useInfiniteQuery({
        queryKey: [...ADMIN_USERS_QUERY_KEY, { limit: ADMIN_USERS_PAGE_SIZE }],
        initialPageParam: undefined as string | undefined,
        queryFn: async ({ pageParam }) => {
            const result = await getUsersPage.Execute(ADMIN_USERS_PAGE_SIZE, pageParam);
            return result.match(
                (page) => page,
                (error) => { throw error; },
            );
        },
        getNextPageParam: getNextAdminUsersCursor,
        retry: false,
    });

    const users: AdminUser[] = usersQuery.data?.pages.flatMap((page) => page.Items) ?? [];
    const subscriptions = useQueries({
        queries: users.map((user) => ({
            queryKey: [...ADMIN_USER_SUBSCRIPTION_QUERY_KEY, user.Id] as const,
            queryFn: ({ signal }) =>
                executeWithRateLimitRetry(
                    async () => {
                        const result = await getSubscription.Execute(user.Id);
                        return result.match(
                            (subscription) => subscription,
                            (error) => { throw error; },
                        );
                    },
                    (task, taskSignal) => getSubscriptionQueue().enqueue(task, taskSignal),
                    { signal },
                ),
            retry: false,
        })),
    });

    const rows: AdminUserRowViewModel[] = users.map((user, index) => {
        const subscriptionQuery = subscriptions[index];
        const subscription = subscriptionQuery?.data ?? null;
        return {
            id: user.Id,
            name: user.FirstName,
            lastName: user.LastName,
            email: user.Email,
            subscription: subscription
                ? {
                    startDate: subscription.StartDate,
                    endDate: subscription.EndDate,
                    subscriptionStatus: subscription.SubscriptionStatus,
                    orderStatus: subscription.OrderStatus,
                }
                : null,
            subscriptionLoading: subscriptionQuery?.isPending ?? true,
            subscriptionError: subscriptionQuery?.isError
                ? String(subscriptionQuery.error)
                : null,
        };
    });

    const restartFromFirstPage = async (): Promise<void> => {
        await queryClient.resetQueries({
            queryKey: [...ADMIN_USERS_QUERY_KEY, { limit: ADMIN_USERS_PAGE_SIZE }],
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
