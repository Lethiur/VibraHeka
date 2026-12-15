import AdminUsersDatasource from "@users/Data/Datasources/AdminUsersDatasource";
import AdminUsersRepositoryImpl from "@users/Data/Repositories/AdminUsersRepositoryImpl";
import GetAdminUsersPageUseCaseImpl from "@users/Application/UseCases/GetAdminUsersPage/GetAdminUsersPageUseCaseImpl";
import SubscriptionDatasource from "@users/Data/Datasources/SubscriptionDatasource";
import SubscriptionRepositoryImpl from "@users/Data/Repositories/SubscriptionRepositoryImpl";
import GetAdminUserSubscriptionUseCaseImpl from "@users/Application/UseCases/GetAdminUserSubscription/GetAdminUserSubscriptionUseCaseImpl";
import AdminUpdateUserSubscriptionUseCaseImpl from "@users/Application/UseCases/AdminUpdateUserSubscription/AdminUpdateUserSubscriptionUseCaseImpl";
import AdminUpdateUserSubscriptionValidator from "@users/Application/Validators/AdminUpdateUserSubscriptionValidator";
import IAdminUpdateUserSubscriptionUseCase from "@users/Application/UseCases/AdminUpdateUserSubscription/IAdminUpdateUserSubscriptionUseCase";

const subscriptionRepository = new SubscriptionRepositoryImpl(new SubscriptionDatasource());

export const getAdminUsersPageUseCase = new GetAdminUsersPageUseCaseImpl(
    new AdminUsersRepositoryImpl(new AdminUsersDatasource()),
);

export const getAdminUserSubscriptionUseCase = new GetAdminUserSubscriptionUseCaseImpl(subscriptionRepository);

export const adminUpdateUserSubscriptionUseCase: IAdminUpdateUserSubscriptionUseCase =
    new AdminUpdateUserSubscriptionUseCaseImpl(
        subscriptionRepository,
        new AdminUpdateUserSubscriptionValidator(),
    );
