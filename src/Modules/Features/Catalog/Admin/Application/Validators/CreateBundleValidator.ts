import { Validator } from "fluentvalidation-ts";
import { CreateBundleEntity } from "@catalog/Domain/Entities/CreateBundleEntity";
import { BundleApplicationErrors } from "@catalog/Admin/Application/Errors/BundleApplicationErrors";
import {
  hasUniqueBundleComponents,
  hasValidBundleComponents,
} from "@catalog/Admin/Application/Validators/BundleComponentRules";

const VALID_CURRENCIES = ["EUR", "USD", "ARS"];

export default class CreateBundleValidator extends Validator<CreateBundleEntity> {
  constructor() {
    super();
    this.ruleFor("Name").notNull().notEmpty().withMessage(BundleApplicationErrors.NAME_REQUIRED);
    this.ruleFor("Description")
      .notNull()
      .notEmpty()
      .withMessage(BundleApplicationErrors.DESCRIPTION_REQUIRED)
      .must((value) => typeof value === "string" && value.trim().length >= 3)
      .withMessage(BundleApplicationErrors.DESCRIPTION_TOO_SHORT)
      .maxLength(2000)
      .withMessage(BundleApplicationErrors.DESCRIPTION_TOO_LONG);
    this.ruleFor("Price")
      .must((value) => Number.isFinite(value) && value > 0)
      .withMessage(BundleApplicationErrors.PRICE_REQUIRED);
    this.ruleFor("Currency")
      .must((value) => VALID_CURRENCIES.includes(value))
      .withMessage(BundleApplicationErrors.CURRENCY_REQUIRED);
    this.ruleFor("Components")
      .must((components) => components.length > 0)
      .withMessage(BundleApplicationErrors.COMPONENTS_REQUIRED)
      .must(hasValidBundleComponents)
      .withMessage(BundleApplicationErrors.COMPONENT_INVALID)
      .must(hasUniqueBundleComponents)
      .withMessage(BundleApplicationErrors.COMPONENT_INVALID);
  }
}
