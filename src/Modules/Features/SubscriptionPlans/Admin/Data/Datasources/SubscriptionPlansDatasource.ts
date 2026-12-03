import BackendDatasource from "@core/Data/Datasources/BackendDatasource";
import { Result } from "neverthrow";
import {
    AdminSubscriptionPlansApi,
    Configuration,
    CreateSubscriptionPlanRequest,
    CreateSubscriptionPlanResponse,
    GetSubscriptionPlanResponse,
    ModifySubscriptionPlanVisibilityRequest,
    UpdateSubscriptionPlanRequest,
} from "@/Generated/api/subscriptionplans";
import { BASE_PATH } from "@/Generated/api/subscriptionplans/base.ts";
import { STORAGE_KEYS } from "@core/Infrastructure/Storage/StorageKeys.ts";

export default class SubscriptionPlansDatasource extends BackendDatasource {
    private readonly Api: AdminSubscriptionPlansApi;

    constructor() {
        super();
        const config = new Configuration({
            accessToken: () => this.StorageService.getString(STORAGE_KEYS.AUTH_TOKEN) || "",
        });
        this.Api = new AdminSubscriptionPlansApi(config, BASE_PATH, this.AxiosInstance);
    }

    public async GetSubscriptionPlans(): Promise<Result<GetSubscriptionPlanResponse, string>> {
        return this.PerformAndUnwrap(() => this.Api.getSubscriptionPlans());
    }

    public async CreateSubscriptionPlan(data: CreateSubscriptionPlanRequest): Promise<Result<CreateSubscriptionPlanResponse, string>> {
        return this.PerformAndUnwrap(() => this.Api.createSubscriptionPlan(data));
    }

    public async ChangeSubscriptionPlanVisibility(request: ModifySubscriptionPlanVisibilityRequest): Promise<Result<void, string>> {
        return this.PerformAndUnwrap(() => this.Api.changeSubscriptionPlanVisibility(request));
    }

    public async UpdateSubscriptionPlan(id: string, request: UpdateSubscriptionPlanRequest): Promise<Result<void, string>> {
        return this.PerformAndUnwrap(() => this.Api.updateSubscriptionPlan(id, request));
    }
}
