import CreateSubscriptionPlanUseCaseImpl from "@subscriptionPlans/Admin/Application/UseCases/CreateSubscriptionPlan/CreateSubscriptionPlanUseCaseImpl";
import { ICreateSubscriptionPlanUseCase } from "@subscriptionPlans/Admin/Application/UseCases/CreateSubscriptionPlan/ICreateSubscriptionPlanUseCase";
import GetSubscriptionPlansUseCaseImpl from "@subscriptionPlans/Admin/Application/UseCases/GetSubscriptionPlans/GetSubscriptionPlansUseCaseImpl";
import { IGetSubscriptionPlansUseCase } from "@subscriptionPlans/Admin/Application/UseCases/GetSubscriptionPlans/IGetSubscriptionPlansUseCase";
import { IToggleSubscriptionPlanStatusUseCase } from "@subscriptionPlans/Admin/Application/UseCases/ToggleSubscriptionPlanStatus/IToggleSubscriptionPlanStatusUseCase";
import ToggleSubscriptionPlanStatusUseCaseImpl from "@subscriptionPlans/Admin/Application/UseCases/ToggleSubscriptionPlanStatus/ToggleSubscriptionPlanStatusUseCaseImpl";
import { IUpdateSubscriptionPlanUseCase } from "@subscriptionPlans/Admin/Application/UseCases/UpdateSubscriptionPlan/IUpdateSubscriptionPlanUseCase";
import UpdateSubscriptionPlanUseCaseImpl from "@subscriptionPlans/Admin/Application/UseCases/UpdateSubscriptionPlan/UpdateSubscriptionPlanUseCaseImpl";
import CreateSubscriptionPlanValidator from "@subscriptionPlans/Admin/Application/Validators/CreateSubscriptionPlanValidator";
import UpdateSubscriptionPlanValidator from "@subscriptionPlans/Admin/Application/Validators/UpdateSubscriptionPlanValidator";
import SubscriptionPlansDatasource from "@subscriptionPlans/Admin/Data/Datasources/SubscriptionPlansDatasource";
import SubscriptionPlansRepositoryImpl from "@subscriptionPlans/Admin/Data/Repositories/SubscriptionPlansRepositoryImpl";
import { ISubscriptionPlansRepository } from "@subscriptionPlans/Domain/Repositories/ISubscriptionPlansRepository";

const datasource: SubscriptionPlansDatasource = new SubscriptionPlansDatasource();
const repository: ISubscriptionPlansRepository = new SubscriptionPlansRepositoryImpl(datasource);
const validator: CreateSubscriptionPlanValidator = new CreateSubscriptionPlanValidator();
const updateValidator: UpdateSubscriptionPlanValidator = new UpdateSubscriptionPlanValidator();

export const getSubscriptionPlansUseCase: IGetSubscriptionPlansUseCase = new GetSubscriptionPlansUseCaseImpl(repository);
export const createSubscriptionPlanUseCase: ICreateSubscriptionPlanUseCase = new CreateSubscriptionPlanUseCaseImpl(repository, validator);
export const updateSubscriptionPlanUseCase: IUpdateSubscriptionPlanUseCase = new UpdateSubscriptionPlanUseCaseImpl(repository, updateValidator);
export const toggleSubscriptionPlanStatusUseCase: IToggleSubscriptionPlanStatusUseCase = new ToggleSubscriptionPlanStatusUseCaseImpl(repository);
