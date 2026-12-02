import { Validator } from "fluentvalidation-ts";
import { RegistrationCommand } from "@auth/Domain/Commands/RegistrationCommand";
import { AuthApplicationErrors } from "@auth/Application/Errors/AuthApplicationErrors";
import {
    hasNumber,
    hasSymbol,
    hasUppercase,
    PASSWORD_MIN_LENGTH
} from "@core/Application/Validation/PasswordPolicy";

export default class RegistrationDataValidator extends Validator<RegistrationCommand> {
    constructor() {
        super();
        this.ruleFor('firstName')
            .notEmpty()
            .withMessage(AuthApplicationErrors.FIRST_NAME_NOT_PRESENT)
            .minLength(2)
            .withMessage(AuthApplicationErrors.FIRST_NAME_TOO_SHORT);

        this.ruleFor('email')
            .notEmpty()
            .withMessage(AuthApplicationErrors.EMAIL_NOT_PRESENT)
            .emailAddress()
            .withMessage(AuthApplicationErrors.EMAIL_INVALID);

        this.ruleFor('password')
            .notEmpty()
            .withMessage(AuthApplicationErrors.PASSWORD_NOT_PRESENT)
            .minLength(PASSWORD_MIN_LENGTH)
            .withMessage(AuthApplicationErrors.PASSWORD_TOO_SHORT)
            .must((password) => hasUppercase(password))
            .withMessage(AuthApplicationErrors.PASSWORD_REQUIRES_UPPERCASE)
            .must((password) => hasNumber(password))
            .withMessage(AuthApplicationErrors.PASSWORD_REQUIRES_NUMBER)
            .must((password) => hasSymbol(password))
            .withMessage(AuthApplicationErrors.PASSWORD_REQUIRES_SYMBOL);
    }
}
