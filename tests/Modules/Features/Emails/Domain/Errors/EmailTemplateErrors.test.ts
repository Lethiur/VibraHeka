import { EmailTemplateErrors } from "@emails/Domain/Errors/EmailTemplateErrors";
import { es } from "@core/i18n/locales/es";

describe("EmailTemplateErrors", () => {
    it("translates the stable storage failure code ET-011", () => {
        expect(EmailTemplateErrors.STORAGE_FAILED).toBe("ET-011");
        expect(es.translation.errors.emails[EmailTemplateErrors.STORAGE_FAILED]).toBe(
            "No se pudo guardar o recuperar el archivo de la plantilla."
        );
    });
});
