jest.mock("@users/Domain/Composition/AdminUsersComposition", () => ({
    getAdminUsersPageUseCase: {},
    getAdminUserSubscriptionUseCase: {},
    adminUpdateUserSubscriptionUseCase: {},
}));

import {
    createRateLimitedQueue,
    executeWithRateLimitRetry,
    RATE_LIMIT_ERROR_CODE,
} from "@users/Presentation/Hooks/UseGetAdminUsers";

describe("UseGetAdminUsers rate limiting", () => {
    it("caps concurrent requests and disposes cleanly", async () => {
        const queue = createRateLimitedQueue({ maxConcurrent: 4, minIntervalMs: 5 });
        let active = 0;
        let maxObservedActive = 0;

        const tasks = Array.from({ length: 10 }, (_, index) =>
            queue.enqueue(async () => {
                active += 1;
                maxObservedActive = Math.max(maxObservedActive, active);
                await new Promise((resolve) => setTimeout(resolve, 15));
                active -= 1;
                return index;
            }),
        );

        const results = await Promise.all(tasks);
        queue.dispose();

        expect(results).toEqual([0, 1, 2, 3, 4, 5, 6, 7, 8, 9]);
        expect(maxObservedActive).toBeLessThanOrEqual(4);
    });

    it("retries E-997 up to bounded limit and succeeds when a retry passes", async () => {
        const queue = createRateLimitedQueue({ maxConcurrent: 4, minIntervalMs: 0 });
        let attempts = 0;

        const result = await executeWithRateLimitRetry(
            async () => {
                attempts += 1;
                if (attempts < 3) {
                    throw RATE_LIMIT_ERROR_CODE;
                }
                return "ok";
            },
            queue.enqueue,
            { maxRetries: 2, baseDelayMs: 1 },
        );

        queue.dispose();
        expect(result).toBe("ok");
        expect(attempts).toBe(3);
    });

    it("does not retry non-rate-limit errors and stops after maxRetries on persistent E-997", async () => {
        const queue = createRateLimitedQueue({ maxConcurrent: 4, minIntervalMs: 0 });
        let networkAttempts = 0;
        let rateLimitAttempts = 0;

        await expect(
            executeWithRateLimitRetry(
                async () => {
                    networkAttempts += 1;
                    throw "NETWORK_ERROR";
                },
                queue.enqueue,
                { maxRetries: 2, baseDelayMs: 1 },
            ),
        ).rejects.toBe("NETWORK_ERROR");

        await expect(
            executeWithRateLimitRetry(
                async () => {
                    rateLimitAttempts += 1;
                    throw RATE_LIMIT_ERROR_CODE;
                },
                queue.enqueue,
                { maxRetries: 2, baseDelayMs: 1 },
            ),
        ).rejects.toBe(RATE_LIMIT_ERROR_CODE);

        queue.dispose();
        expect(networkAttempts).toBe(1);
        expect(rateLimitAttempts).toBe(3);
    });
});
