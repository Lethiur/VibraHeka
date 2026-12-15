import { createContext } from "react";
import { getAdminUserSubscriptionUseCase } from "@users/Domain/Composition/AdminUsersComposition";
import IGetAdminUserSubscriptionUseCase from "@users/Application/UseCases/GetAdminUserSubscription/IGetAdminUserSubscriptionUseCase";

const AdminUserSubscriptionContext = createContext<IGetAdminUserSubscriptionUseCase>(
    getAdminUserSubscriptionUseCase,
);

export default AdminUserSubscriptionContext;
