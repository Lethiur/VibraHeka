import { Result, ResultAsync } from "neverthrow";
import SubscriptionPlansDatasource from "@subscriptionPlans/Admin/Data/Datasources/SubscriptionPlansDatasource";
import SubscriptionPlanMapper from "@subscriptionPlans/Admin/Data/Mappers/SubscriptionPlanMapper";
import { CreateSubscriptionPlanEntity } from "@subscriptionPlans/Domain/Entities/CreateSubscriptionPlanEntity";
import { SubscriptionPlanEntity } from "@subscriptionPlans/Domain/Entities/SubscriptionPlanEntity";
import { UpdateSubscriptionPlanEntity } from "@subscriptionPlans/Domain/Entities/UpdateSubscriptionPlanEntity";
import { SubscriptionPlansErrors } from "@subscriptionPlans/Domain/Errors/SubscriptionPlansErrors";
import { ISubscriptionPlansRepository } from "@subscriptionPlans/Domain/Repositories/ISubscriptionPlansRepository";

export default class SubscriptionPlansRepositoryImpl implements ISubscriptionPlansRepository {
    constructor(
        private readonly Datasource: SubscriptionPlansDatasource = new SubscriptionPlansDatasource(),
        private readonly Mapper: SubscriptionPlanMapper = new SubscriptionPlanMapper()
    ) {}

    public async GetSubscriptionPlans(): Promise<Result<SubscriptionPlanEntity[], SubscriptionPlansErrors>> {
        const result = await this.Datasource.GetSubscriptionPlans();
        return result
            .map((response): SubscriptionPlanEntity[] => response.plans.map((dto) => this.Mapper.ToDomain(dto)))
            .mapErr((error) => this.Mapper.ToError(error, SubscriptionPlansErrors.LIST_FAILED));
    }

    public async CreateSubscriptionPlan(data: CreateSubscriptionPlanEntity): Promise<Result<string, SubscriptionPlansErrors>> {
        const result = await this.Datasource.CreateSubscriptionPlan(this.Mapper.ToCreateRequest(data));
        return result
            .map((response) => response.id)
            .mapErr((error) => this.Mapper.ToError(error, SubscriptionPlansErrors.CREATE_FAILED));
    }

    public async UpdateSubscriptionPlan(data: UpdateSubscriptionPlanEntity): Promise<Result<void, SubscriptionPlansErrors>> {
        const result = await this.Datasource.UpdateSubscriptionPlan(
            data.SubscriptionPlanID,
            this.Mapper.ToUpdateRequest(data)
        );
        return result.mapErr((error) => this.Mapper.ToError(error, SubscriptionPlansErrors.UPDATE_FAILED));
    }

    public async ToggleSubscriptionPlanStatus(id: string, activate: boolean): Promise<Result<void, SubscriptionPlansErrors>> {
        return ResultAsync.fromPromise(
            this.Datasource.ChangeSubscriptionPlanVisibility(this.Mapper.ToModifyVisibilityRequest(id, activate)),
            () => SubscriptionPlansErrors.TOGGLE_STATUS_FAILED
        )
            .andThen((result) => result)
            .mapErr((error) => this.Mapper.ToError(error, SubscriptionPlansErrors.TOGGLE_STATUS_FAILED));
    }
}
