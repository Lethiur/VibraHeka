import { useContext } from "react";
import { InfiniteData, useMutation, useQueryClient } from "@tanstack/react-query";
import InvalidEntityError from "@core/Application/Errors/InvalidEntityError";
import { ExtractFirstValidationError } from "@core/Utils/Utils";
import { AdminUpdateUserSubscriptionErrors } from "@users/Application/Errors/AdminUpdateUserSubscriptionErrors";
import { AdminUpdateUserSubscriptionEntity } from "@users/Application/Entities/AdminUpdateUserSubscriptionEntity";
import { AdminUsersPage } from "@users/Domain/Entities/AdminUser";
import { AdminUserSubscription } from "@users/Domain/Entities/AdminUserSubscription";
import AdminUpdateUserSubscriptionContext from "@users/Presentation/Context/AdminUpdateUserSubscriptionContext";
import { ADMIN_USERS_QUERY_KEY, ADMIN_USER_SUBSCRIPTION_QUERY_KEY } from "@users/Presentation/Hooks/UseGetAdminUsers";

export default function UseAdminUpdateUserSubscription() {
    const useCase = useContext(AdminUpdateUserSubscriptionContext);
    const queryClient = useQueryClient();
    const mutation = useMutation<void, string, AdminUpdateUserSubscriptionEntity>({
        mutationFn: async (entity) => {
            try {
                const result = await useCase.Execute(entity);
                return result.match(
                    () => undefined,
                    (error) => { throw error.type; },
                );
            } catch (caught) {
                if (caught instanceof InvalidEntityError) {
                    throw ExtractFirstValidationError(caught.fieldErrors)
                        ?? AdminUpdateUserSubscriptionErrors.INVALID_UPDATE;
                }
                throw caught;
            }
        },
        onSuccess: (_data, entity) => {
            if (entity.SubscriptionStatus !== undefined && entity.SubscriptionStatus !== null) {
                const updatedStatus = entity.SubscriptionStatus;
                queryClient.setQueriesData<InfiniteData<AdminUsersPage>>(
                    { queryKey: ADMIN_USERS_QUERY_KEY },
                    (previous) => {
                        if (!previous) return previous;
                        return {
                            ...previous,
                            pages: previous.pages.map((page) => ({
                                ...page,
                                Items: page.Items.map((user) =>
                                    user.Id === entity.UserID
                                        ? { ...user, SubscriptionStatus: updatedStatus }
                                        : user,
                                ),
                            })),
                        };
                    },
                );
            }

            queryClient.setQueryData<AdminUserSubscription | null>(
                [...ADMIN_USER_SUBSCRIPTION_QUERY_KEY, entity.UserID],
                (previous) => {
                    if (!previous) return previous;
                    return {
                        ...previous,
                        ...(entity.EndDate !== undefined && entity.EndDate !== null
                            ? { EndDate: entity.EndDate }
                            : {}),
                        ...(entity.SubscriptionStatus !== undefined && entity.SubscriptionStatus !== null
                            ? { SubscriptionStatus: entity.SubscriptionStatus }
                            : {}),
                        ...(entity.OrderStatus !== undefined && entity.OrderStatus !== null
                            ? { OrderStatus: entity.OrderStatus }
                            : {}),
                    };
                },
            );
        },
    });

    return {
        update: mutation.mutateAsync,
        loading: mutation.isPending,
        error: mutation.error,
        reset: mutation.reset,
    };
}
