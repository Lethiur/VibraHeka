import { parseErrorCode } from "@core/Domain/Errors/ParseErrorCode";

enum SampleErrorCode {
    ITEM_NOT_FOUND = "SAM-001",
    INVALID_INPUT = "SAM-002",
    GENERAL_ERROR = "GENERAL_ERROR",
}

describe("parseErrorCode", () => {
    it("returns the matching enum value when the code exists in the enum", () => {
        expect(parseErrorCode(SampleErrorCode, "SAM-001", SampleErrorCode.GENERAL_ERROR)).toBe(
            SampleErrorCode.ITEM_NOT_FOUND
        );
        expect(parseErrorCode(SampleErrorCode, "SAM-002", SampleErrorCode.GENERAL_ERROR)).toBe(
            SampleErrorCode.INVALID_INPUT
        );
    });

    it("returns fallback when the code is unknown or empty", () => {
        expect(parseErrorCode(SampleErrorCode, "UNKNOWN-999", SampleErrorCode.GENERAL_ERROR)).toBe(
            SampleErrorCode.GENERAL_ERROR
        );
        expect(parseErrorCode(SampleErrorCode, "", SampleErrorCode.GENERAL_ERROR)).toBe(
            SampleErrorCode.GENERAL_ERROR
        );
    });
});
