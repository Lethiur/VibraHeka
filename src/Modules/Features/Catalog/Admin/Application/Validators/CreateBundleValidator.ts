import { Validator } from "fluentvalidation-ts";
import { CreateBundleEntity } from "@catalog/Domain/Entities/CreateBundleEntity";
import { BundleApplicationErrors } from "@catalog/Admin/Application/Errors/BundleApplicationErrors";

const VALID_CURRENCIES = ["EUR", "USD", "ARS"];
const VALID_PRODUCT_TYPES = ["digitalRecording", "subscriptionPlan", "event"];

export default class CreateBundleValidator extends Validator<CreateBundleEntity> {
  constructor() {
    super();
    this.ruleFor("Name").notNull().notEmpty().withMessage(BundleApplicationErrors.NAME_REQUIRED);
    this.ruleFor("Price")
      .must((value) => Number.isFinite(value) && value > 0)
      .withMessage(BundleApplicationErrors.PRICE_REQUIRED);
    this.ruleFor("Currency")
      .must((value) => VALID_CURRENCIES.includes(value))
      .withMessage(BundleApplicationErrors.CURRENCY_REQUIRED);
    this.ruleFor("Components")
      .must((components) => components.length > 0)
      .withMessage(BundleApplicationErrors.COMPONENTS_REQUIRED)
      .must((components) => components.every((component) =>
        Boolean(component.ReferenceID)
        && VALID_PRODUCT_TYPES.includes(component.ProductType)
        && Number.isInteger(component.Quantity)
        && component.Quantity > 0
      ))
      .withMessage(BundleApplicationErrors.COMPONENT_INVALID)
      .must((components) => {
        const seen = new Set(components.map((component) => `${component.ReferenceID}\0${component.ProductType}`));
        return seen.size === components.length;
      })
      .withMessage(BundleApplicationErrors.COMPONENT_INVALID);
  }
}
