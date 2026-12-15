import { Validator } from "fluentvalidation-ts";
import { UpdateBundleEntity } from "@catalog/Domain/Entities/UpdateBundleEntity";
import { BundleApplicationErrors } from "@catalog/Admin/Application/Errors/BundleApplicationErrors";
import {
  hasUniqueBundleComponents,
  hasValidBundleComponents,
} from "@catalog/Admin/Application/Validators/BundleComponentRules";

export default class UpdateBundleValidator extends Validator<UpdateBundleEntity> {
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
    this.ruleFor("Components")
      .must((components) => components.length > 0)
      .withMessage(BundleApplicationErrors.COMPONENTS_REQUIRED)
      .must(hasValidBundleComponents)
      .withMessage(BundleApplicationErrors.COMPONENT_INVALID)
      .must(hasUniqueBundleComponents)
      .withMessage(BundleApplicationErrors.COMPONENT_INVALID);
  }
}
