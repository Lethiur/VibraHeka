import UpdateRecordingValidator from "@recordings/Admin/Application/Validators/UpdateRecordingValidator";
import { RecordingsApplicationErrors } from "@recordings/Admin/Application/Errors/RecordingsApplicationErrors";
import { UpdateRecordingEntity } from "@recordings/Domain/Entities/UpdateRecordingEntity";
import { RecordingTier } from "@recordings/Domain/Enums/RecordingTier";
import { RecordingType } from "@recordings/Domain/Enums/RecordingType";

describe("UpdateRecordingValidator", () => {
    const validator = new UpdateRecordingValidator();

    const buildValidEntity = (
        overrides: Partial<UpdateRecordingEntity> = {}
    ): UpdateRecordingEntity => ({
        Id: "11111111-1111-1111-1111-111111111111",
        Name: "Meditación Guiada",
        Description: "Descripción válida para la grabación",
        Type: RecordingType.MEDITACION,
        Tier: RecordingTier.FREE,
        ...overrides,
    });

    it("passes validation for a valid recording update entity", () => {
        const errors = validator.validate(buildValidEntity());
        expect(errors).toEqual({});
    });

    it("passes validation at boundary lengths (3 and 200 for Name, 3 and 2000 for Description)", () => {
        const minBoundary = validator.validate(
            buildValidEntity({ Name: "abc", Description: "xyz" })
        );
        const maxBoundary = validator.validate(
            buildValidEntity({
                Name: "a".repeat(200),
                Description: "b".repeat(2000),
            })
        );

        expect(minBoundary).toEqual({});
        expect(maxBoundary).toEqual({});
    });

    it("fails when Id is empty", () => {
        const errors = validator.validate(buildValidEntity({ Id: "" }));
        expect(errors.Id).toBeDefined();
    });

    it("fails when Name is empty, too short, or too long", () => {
        expect(validator.validate(buildValidEntity({ Name: "" })).Name).toBe(
            RecordingsApplicationErrors.NAME_REQUIRED
        );
        expect(validator.validate(buildValidEntity({ Name: "ab" })).Name).toBe(
            RecordingsApplicationErrors.NAME_TOO_SHORT
        );
        expect(
            validator.validate(buildValidEntity({ Name: "a".repeat(201) })).Name
        ).toBe(RecordingsApplicationErrors.NAME_TOO_LONG);
    });

    it("fails when Description is empty, too short, or too long", () => {
        expect(
            validator.validate(buildValidEntity({ Description: "" })).Description
        ).toBe(RecordingsApplicationErrors.DESCRIPTION_REQUIRED);
        expect(
            validator.validate(buildValidEntity({ Description: "ab" }))
                .Description
        ).toBe(RecordingsApplicationErrors.DESCRIPTION_TOO_SHORT);
        expect(
            validator.validate(
                buildValidEntity({ Description: "d".repeat(2001) })
            ).Description
        ).toBe(RecordingsApplicationErrors.DESCRIPTION_TOO_LONG);
    });

    it("fails when Type or Tier is outside valid enum values", () => {
        const errors = validator.validate(
            buildValidEntity({
                Type: 999 as RecordingType,
                Tier: 999 as RecordingTier,
            })
        );

        expect(errors.Type).toBe(RecordingsApplicationErrors.TYPE_REQUIRED);
        expect(errors.Tier).toBe(RecordingsApplicationErrors.TIER_REQUIRED);
    });
});
