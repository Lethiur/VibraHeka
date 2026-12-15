import { createContext } from "react";
import { adminUpdateUserSubscriptionUseCase } from "@users/Domain/Composition/AdminUsersComposition";
import IAdminUpdateUserSubscriptionUseCase from "@users/Application/UseCases/AdminUpdateUserSubscription/IAdminUpdateUserSubscriptionUseCase";

const AdminUpdateUserSubscriptionContext = createContext<IAdminUpdateUserSubscriptionUseCase>(
    adminUpdateUserSubscriptionUseCase,
);

export default AdminUpdateUserSubscriptionContext;
