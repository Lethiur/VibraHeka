import { Validator } from "fluentvalidation-ts";
import TemplateSkeleton from "@emails/Admin/Application/Entities/TemplateSkeleton";
import { EmailTemplateApplicationErrors } from "@emails/Admin/Application/Errors/EmailTemplateApplicationErrors";


export default class CreateTemplateSkeletonValidator extends Validator<TemplateSkeleton> {

    constructor() {
        super();
        this.ruleFor("Name").notNull().notEmpty().withMessage(EmailTemplateApplicationErrors.INVALID_TEMPLATE_NAME);
    }
}