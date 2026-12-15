import { AdminSubscriptionStatus } from "@users/Domain/Entities/AdminUserSubscription";

export interface AdminUserRowViewModel {
  id: string;
  name: string;
  lastName: string;
  email: string;
  subscriptionStatus: AdminSubscriptionStatus | null;
}
