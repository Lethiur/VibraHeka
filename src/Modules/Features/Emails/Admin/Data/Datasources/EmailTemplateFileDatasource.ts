import axios from "axios";
import { err, ok, Result } from "neverthrow";

/**
 * Datasource responsible for downloading raw template content from a pre-signed storage URL (e.g. S3).
 * Does not attach Authorization headers so pre-signed S3 URLs remain valid.
 */
export default class EmailTemplateFileDatasource {
    public async DownloadContent(url: string): Promise<Result<string, string>> {
        try {
            const response = await axios.get<string>(url, {
                responseType: "text",
                transformResponse: [(data) => data],
            });
            const content = typeof response.data === "string"
                ? response.data
                : JSON.stringify(response.data ?? "");
            return ok(content);
        } catch (error: unknown) {
            if (axios.isAxiosError(error)) {
                if (error.response?.status === 404) {
                    return err("NOT_FOUND");
                }
                if (!error.response) {
                    return err("NETWORK_ERROR");
                }
            }
            return err("U-000");
        }
    }
}
