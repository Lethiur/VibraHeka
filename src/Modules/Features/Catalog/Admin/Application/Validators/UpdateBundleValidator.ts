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
    this.ruleFor("Components")
      .must((components) => components.length > 0)
      .withMessage(BundleApplicationErrors.COMPONENTS_REQUIRED)
      .must(hasValidBundleComponents)
      .withMessage(BundleApplicationErrors.COMPONENT_INVALID)
      .must(hasUniqueBundleComponents)
      .withMessage(BundleApplicationErrors.COMPONENT_INVALID);
  }
}
