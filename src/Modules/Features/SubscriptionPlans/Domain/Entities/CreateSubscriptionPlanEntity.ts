import { CurrencyIsoCode } from "@events/Domain/Enums/CurrencyIsoCode";
import { BillingInterval } from "@catalog/Domain/Enums/BillingInterval";

export interface CreateSubscriptionPlanEntity {
    Name: string;
    Description: string;
    Price: number;
    CurrencyCode: CurrencyIsoCode;
    BillingInterval: BillingInterval;
    IncludesFullCatalog: boolean;
}
