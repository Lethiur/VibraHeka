import { AdminOrderStatus, AdminSubscriptionStatus } from "@users/Domain/Entities/AdminUserSubscription";

export interface AdminUserSubscriptionViewModel {
  startDate: string;
  endDate: string | null;
  subscriptionStatus: AdminSubscriptionStatus;
  orderStatus: AdminOrderStatus;
}

export interface AdminUserRowViewModel {
  id: string;
  name: string;
  lastName: string;
  email: string;
  subscription: AdminUserSubscriptionViewModel | null;
  subscriptionLoading: boolean;
  subscriptionError: string | null;
}
