import { getAccessToken } from "./authService.js";

const CLOUD_API = (
    import.meta.env.VITE_CODEBOOK_CLOUD_API_URL || ""
).replace(/\/+$/, "");

// Check whether cloud API is configured
export function isCloudConfigured() {
    return Boolean(CLOUD_API);
}

// Validate the cloud API address
function getCloudAPI() {

    if (!CLOUD_API) {
        throw new Error(
            "Cloud backend is not configured."
        );
    }

    if (!CLOUD_API.startsWith("https://")) {
        throw new Error(
            "Cloud backend requires HTTPS."
        );
    }

    return CLOUD_API;
}

// Handle HTTP errors
function checkResponse(response) {

    if (response.status === 401) {
        throw new Error(
            "Please log in to your CodeBook account."
        );
    }

    if (response.status === 403) {
        throw new Error(
            "Please verify your email address."
        );
    }

    if (response.status === 429) {
        throw new Error(
            "Usage limit reached. Try again later."
        );
    }

    if (response.status === 503) {
        throw new Error(
            "Cloud service is temporarily unavailable."
        );
    }

    if (!response.ok) {
        throw new Error(
            "Unable to connect to CodeBook Cloud."
        );
    }
}

// Check cloud backend health
export async function checkCloudHealth() {

    const response = await fetch(
        `${getCloudAPI()}/health`,
        {
            method: "GET",
            credentials: "omit",
            cache: "no-store",
            signal: AbortSignal.timeout(8000)
        }
    );

    checkResponse(response);

    return response.json();
}

// Create authenticated request headers
export async function getCloudHeaders() {

    const token = await getAccessToken();

    if (!token) {
        throw new Error(
            "Please log in to access cloud features."
        );
    }

    return {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${token}`
    };
}

// Verify authenticated user
export async function verifyCloudUser() {

    const headers = await getCloudHeaders();

    const response = await fetch(
        `${getCloudAPI()}/auth/me`,
        {
            method: "GET",
            headers,
            credentials: "omit",
            cache: "no-store",
            signal: AbortSignal.timeout(60000)
        }
    );

    checkResponse(response);

    return response.json();
}

// Authenticated cloud AI streaming
export async function openCloudAIStream(payload, signal) {

    signal?.throwIfAborted();

    const headers = await getCloudHeaders();

    signal?.throwIfAborted();

    const response = await fetch(
        `${getCloudAPI()}/chat/stream`,
        {
            method: "POST",
            headers,
            credentials: "omit",
            cache: "no-store",
            redirect: "error",
            body: JSON.stringify(payload),
            signal
        }
    );

    checkResponse(response);

    if (
        !response.body ||
        !response.headers.get("content-type")
            ?.toLowerCase()
            .includes("application/x-ndjson")
    ) {
        try {
            await response.body?.cancel();
        } catch {}

        throw new Error(
            "Invalid cloud streaming response."
        );
    }

    return response;
}


// Check authenticated quota database connectivity
export async function checkCloudDatabase() {

    const headers = await getCloudHeaders();

    const response = await fetch(
        `${getCloudAPI()}/health/database`,
        {
            method: "GET",
            headers,
            credentials: "omit",
            cache: "no-store",
            redirect: "error",
            signal: AbortSignal.timeout(60000)
        }
    );

    checkResponse(response);

    return response.json();
}
