import { resolveDevProxyTarget } from "../viteProxy";

describe("resolveDevProxyTarget", () => {
    it("prefers an explicit development proxy target", () => {
        expect(
            resolveDevProxyTarget(
                "http://localhost:7000",
                "https://vh-43-backend.vibraheka.com/api/v1"
            )
        ).toBe("http://localhost:7000");
    });

    it("uses the configured API origin when no explicit target is set", () => {
        expect(
            resolveDevProxyTarget(
                undefined,
                "https://vh-43-backend.vibraheka.com/api/v1"
            )
        ).toBe("https://vh-43-backend.vibraheka.com");
    });

    it("falls back to the local backend for a relative API base URL", () => {
        expect(resolveDevProxyTarget(undefined, "/api/v1")).toBe(
            "http://localhost:5000"
        );
    });
});
