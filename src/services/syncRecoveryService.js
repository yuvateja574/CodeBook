
export const AUTOMATIC_RETRY_ENABLED = false;

export const MAX_RETRY_ATTEMPTS = 5;

export const BASE_RETRY_DELAY = 2000;

export const MAX_RETRY_DELAY = 60000;

export const RECOVERY_ACTIONS = Object.freeze({

    RETRY: "retry",

    WAIT_ONLINE: "wait-online",

    SIGN_IN: "sign-in",

    REFRESH: "refresh",

    REVIEW: "manual-review",

    VERIFY: "verify-cloud-state",

    STOP: "stop"
});

const UUID_PATTERN =
    /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

// Calculate exponential retry delay

export function calculateRetryDelay(
    attempt,
    retryAfterMs = 0
) {

    if (
        !Number.isInteger(attempt) ||
        attempt < 1 ||
        attempt > MAX_RETRY_ATTEMPTS
    ) {
        throw new Error("Invalid retry attempt.");
    }

    if (
        !Number.isFinite(retryAfterMs) ||
        retryAfterMs < 0 ||
        retryAfterMs > 86400000
    ) {
        throw new Error("Invalid retry delay.");
    }

    const delay = Math.min(

        BASE_RETRY_DELAY *
            Math.pow(2, attempt - 1),

        MAX_RETRY_DELAY
    );

    return Math.max(delay, retryAfterMs);
}

// Classify synchronization failures

export function classifySyncFailure({

    status = null,

    code = "",

    online = true,

    operationType = "read",

    writeOutcomeUnknown = false

} = {}) {

    if (
        operationType !== "read" &&
        operationType !== "write"
    ) {
        throw new Error("Invalid operation type.");
    }

    if (
        operationType === "write" &&
        (
            writeOutcomeUnknown ||
            !online ||
            status === null ||
            status === 408 ||
            status >= 500 ||
            code === "TIMEOUT" ||
            code === "NETWORK_ERROR"
        )
    ) {

        return {

            action: RECOVERY_ACTIONS.VERIFY,

            retryable: false,

            reason: "Write outcome must be verified."
        };
    }

    if (status === 401) {

        return {

            action: RECOVERY_ACTIONS.SIGN_IN,

            retryable: false,

            reason: "Authentication required."
        };
    }

    if (status === 403) {

        return {

            action: RECOVERY_ACTIONS.STOP,

            retryable: false,

            reason: "Permission denied."
        };
    }

    if (
        status === 409 ||
        code === "REVISION_CONFLICT" ||
        code === "23505"
    ) {

        return {

            action: RECOVERY_ACTIONS.REFRESH,

            retryable: false,

            reason: "Synchronization conflict."
        };
    }

    if (!online) {

        return {

            action: RECOVERY_ACTIONS.WAIT_ONLINE,

            retryable: false,

            reason: "Internet connection unavailable."
        };
    }

    if (
        operationType === "read" &&
        (
            status === 408 ||
            status === 429 ||
            status === 500 ||
            status === 502 ||
            status === 503 ||
            status === 504 ||
            code === "TIMEOUT" ||
            code === "NETWORK_ERROR"
        )
    ) {

        return {

            action: RECOVERY_ACTIONS.RETRY,

            retryable: true,

            reason: "Temporary synchronization failure."
        };
    }

    return {

        action: RECOVERY_ACTIONS.REVIEW,

        retryable: false,

        reason: "Manual review required."
    };
}

// Create a recovery queue entry

export function createRecoveryEntry({

    operationId,

    category,

    key,

    attempts = 0,

    failure,

    retryAfterMs = 0,

    now = Date.now()

}) {

    if (
        typeof operationId !== "string" ||
        !UUID_PATTERN.test(operationId)
    ) {
        throw new Error("Invalid operation ID.");
    }

    if (
        !["notes", "bookmarks", "progress"]
            .includes(category)
    ) {
        throw new Error("Invalid category.");
    }

    if (
        typeof key !== "string" ||
        key.length < 1 ||
        key.length > 2048
    ) {
        throw new Error("Invalid record key.");
    }

    if (
        !Number.isInteger(attempts) ||
        attempts < 0 ||
        attempts > MAX_RETRY_ATTEMPTS
    ) {
        throw new Error("Invalid attempt count.");
    }

    if (
        !Number.isSafeInteger(now) ||
        now < 0 ||
        now > 8640000000000000 - 86400000
    ) {
        throw new Error("Invalid timestamp.");
    }

    const result = classifySyncFailure(failure);

    const exhausted =
        attempts >= MAX_RETRY_ATTEMPTS;

    const canRetry =
        result.retryable && !exhausted;

    const delay = canRetry

        ? calculateRetryDelay(
            attempts + 1,
            retryAfterMs
        )

        : null;

    return {

        operationId,

        category,

        key,

        attempts,

        action: result.retryable && exhausted

            ? RECOVERY_ACTIONS.REVIEW

            : result.action,

        reason: result.retryable && exhausted

            ? "Retry limit reached."

            : result.reason,

        retryable: canRetry,

        nextRetryAt:
            delay === null ? null : now + delay,

        createdAt:
            new Date(now).toISOString(),

        mode: "preview"
    };
}

// Find retry entries that are ready

export function getDueRetries(

    queue,

    now = Date.now()

) {

    if (!Array.isArray(queue)) {
        throw new Error("Invalid recovery queue.");
    }

    return queue

        .filter(entry =>

            entry.retryable === true &&

            entry.action === RECOVERY_ACTIONS.RETRY &&

            Number.isInteger(entry.attempts) &&

            entry.attempts >= 0 &&

            entry.attempts < MAX_RETRY_ATTEMPTS &&

            Number.isSafeInteger(entry.nextRetryAt) &&

            entry.nextRetryAt <= now
        )

        .sort(
            (a, b) =>
                a.nextRetryAt - b.nextRetryAt
        )

        .map(entry => structuredClone(entry));
}

// Generate recovery statistics

export function summarizeRecoveryQueue(queue) {

    if (!Array.isArray(queue)) {
        throw new Error("Invalid recovery queue.");
    }

    const statistics = {

        total: queue.length,

        retry: 0,

        waitingOnline: 0,

        signInRequired: 0,

        refreshRequired: 0,

        verificationRequired: 0,

        manualReview: 0,

        stopped: 0
    };

    const fields = {

        "retry": "retry",

        "wait-online": "waitingOnline",

        "sign-in": "signInRequired",

        "refresh": "refreshRequired",

        "verify-cloud-state":
            "verificationRequired",

        "manual-review": "manualReview",

        "stop": "stopped"
    };

    for (const entry of queue) {

        if (!Object.hasOwn(fields, entry.action)) {
            throw new Error(
                "Invalid recovery action."
            );
        }

        statistics[fields[entry.action]]++;
    }

    return statistics;
}

// Create an account-specific recovery service

export function createSyncRecoveryService({

    syncService

} = {}) {

    if (
        !syncService ||
        typeof syncService.verifyAccount !== "function"
    ) {
        throw new Error(
            "Synchronization service required."
        );
    }

    const queue = new Map();

    let ownerId = null;

    let generation = 0;

    async function verifyOwner() {

        const currentGeneration = generation;

        const userId =
            await syncService.verifyAccount();

        if (currentGeneration !== generation) {
            throw new Error("Recovery queue reset.");
        }

        if (
            typeof userId !== "string" ||
            !UUID_PATTERN.test(userId)
        ) {
            throw new Error("Invalid account.");
        }

        if (ownerId && ownerId !== userId) {

            clearQueue();

            throw new Error(
                "Account changed. Recovery queue cleared."
            );
        }

        ownerId = userId;

        return userId;
    }

    async function addFailure(operation) {

        const input = structuredClone(operation);

        await verifyOwner();

        const entry =
            createRecoveryEntry(input);

        if (queue.has(entry.operationId)) {

            throw new Error(
                "Operation already exists in recovery queue."
            );
        }

        if (queue.size >= 1000) {

            throw new Error(
                "Recovery queue limit reached."
            );
        }

        queue.set(
            entry.operationId,
            structuredClone(entry)
        );

        return structuredClone(entry);
    }

    async function getQueue() {

        await verifyOwner();

        return structuredClone(
            [...queue.values()]
        );
    }

    async function getStatistics() {

        const entries = await getQueue();

        return summarizeRecoveryQueue(entries);
    }

    async function removeEntry(operationId) {

        await verifyOwner();

        return queue.delete(operationId);
    }

    function clearQueue() {

        generation++;

        queue.clear();

        ownerId = null;
    }

    async function retryOperation() {

        throw new Error(
            "Automatic synchronization retries are disabled."
        );
    }

    return Object.freeze({

        addFailure,

        getQueue,

        getStatistics,

        removeEntry,

        clearQueue,

        retryOperation
    });
}
