const DEFAULT_DEV_PROXY_TARGET = 'http://localhost:5000'

export function resolveDevProxyTarget(
    explicitTarget?: string,
    apiBaseUrl?: string,
): string {
    const configuredTarget = explicitTarget?.trim()
    if (configuredTarget) return configuredTarget

    const configuredApiUrl = apiBaseUrl?.trim()
    if (configuredApiUrl && /^https?:\/\//i.test(configuredApiUrl)) {
        return new URL(configuredApiUrl).origin
    }

    return DEFAULT_DEV_PROXY_TARGET
}
