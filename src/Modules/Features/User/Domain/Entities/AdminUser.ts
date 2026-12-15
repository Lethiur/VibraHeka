import { AdminSubscriptionStatus } from "@users/Domain/Entities/AdminUserSubscription";

export interface AdminUser {
    Id: string;
    Email: string;
    FirstName: string;
    LastName: string;
    SubscriptionStatus: AdminSubscriptionStatus | null;
}

export interface AdminUsersPage {
    Items: AdminUser[];
    ContinuationToken: string | null;
}
