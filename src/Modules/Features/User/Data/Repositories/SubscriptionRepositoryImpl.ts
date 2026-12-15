import ISubscriptionRepository from "@users/Domain/Repositories/ISubscriptionRepository";
import { err, ok, Result } from "neverthrow";
import ISubscriptionCreation from "@users/Domain/Entities/ISubscriptionCreation";
import { SubscriptionErrors } from "@users/Domain/Errors/SubscriptionErrors";
import SubscriptionDatasource from "@users/Data/Datasources/SubscriptionDatasource";
import SubscriptionMapper from "@users/Data/Mappers/SubscriptionMapper";
import Subscription from "@users/Domain/Entities/Subscription";
import IAdminUserSubscriptionRepository from "@users/Domain/Repositories/IAdminUserSubscriptionRepository";
import { AdminUserSubscription } from "@users/Domain/Entities/AdminUserSubscription";
import { AdminUpdateUserSubscriptionEntity } from "@users/Application/Entities/AdminUpdateUserSubscriptionEntity";
import { parseErrorCode } from "@core/Domain/Errors/ParseErrorCode";
import {
    SubscriptionDetailsResponse,
    SubscriptionPortalResponse,
    SubscriptionResponse,
} from "@/Generated/api/subscriptions";

/**
 * SubscriptionRepositoryImpl
 * @description Implementation of ISubscriptionRepository
 */
export default class SubscriptionRepositoryImpl implements ISubscriptionRepository, IAdminUserSubscriptionRepository {

    constructor(
        private readonly subscriptionDatasource: SubscriptionDatasource,
        private readonly mapper: SubscriptionMapper = new SubscriptionMapper()
    ) {}

    private toSubscriptionError(code: string): SubscriptionErrors {
        return parseErrorCode(SubscriptionErrors, code, SubscriptionErrors.UNKNOWN_ERROR);
    }

    /**
     * GetSubscriptionDetails
     * @description Get subscription details
     * @returns {Promise<Result<ISubscription, SubscriptionErrors>>}
     */
    public async GetSubscriptionDetails(): Promise<Result<Subscription, SubscriptionErrors>> {
        const result: Result<SubscriptionDetailsResponse, string> = await this.subscriptionDatasource.GetSubscriptionDetails();
        return result.map((dto) => this.mapper.ToDomain(dto)).mapErr((error) => this.toSubscriptionError(error));
    }

    public async GetUserSubscription(userId: string): Promise<Result<AdminUserSubscription | null, string>> {
        const result = await this.subscriptionDatasource.GetAdminUserSubscription(userId);
        return result.map((dto) => this.mapper.ToAdminUserSubscription(dto));
    }

    /**
     * CancelSubscription
     * @description Cancel subscription
     * @returns {Promise<Result<void, SubscriptionErrors>>}
     */
    public async CancelSubscription(): Promise<Result<void, SubscriptionErrors>> {
        const result: Result<void, string> = await this.subscriptionDatasource.CancelSubscription();
        return result.mapErr((error) => this.toSubscriptionError(error));
    }

    /**
     * Subscribe
     * @description Subscribe to a plan
     * @returns {Promise<Result<ISubscriptionCreation, SubscriptionErrors>>}
     */
    public async Subscribe(): Promise<Result<ISubscriptionCreation, SubscriptionErrors>> {
        const result: Result<SubscriptionResponse, string> = await this.subscriptionDatasource.Subscribe();

        if (result.isErr()) {
            return err(this.toSubscriptionError(result.error));
        }

        const dto = result.value;
        if (!dto.url || dto.url.length === 0) {
            return err(SubscriptionErrors.ERROR_WHILE_SUBSCRIBING);
        }

        return ok(this.mapper.ToCreationDomain(dto));
    }

    public async GetSubscriptionPortal(): Promise<Result<string, SubscriptionErrors>> {
        const result: Result<SubscriptionPortalResponse, string> = await this.subscriptionDatasource.GetSubscriptionPortal();
        return result.map(entity => entity.url).mapErr((error) => this.toSubscriptionError(error));
    }

    /**
     * ReactivateSubscription
     * @description Reactivate subscription
     * @returns {Promise<Result<void, SubscriptionErrors>>}
     */
    public async ReactivateSubscription(): Promise<Result<void, SubscriptionErrors>> {
        const result: Result<void, string> = await this.subscriptionDatasource.ReactivateSubscription();
        return result.mapErr((error) => this.toSubscriptionError(error));
    }

    public async UpdateUserSubscription(
        data: AdminUpdateUserSubscriptionEntity
    ): Promise<Result<void, string>> {
        return this.subscriptionDatasource.AdminUpdateUserSubscription(
            data.UserID,
            this.mapper.ToAdminUpdateUserSubscriptionRequest(data)
        );
    }
}
