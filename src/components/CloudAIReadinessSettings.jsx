import { useEffect, useRef, useState } from "react";
import { useAuth } from "../context/AuthContext.jsx";

import {
    isCloudConfigured,
    checkCloudHealth,
    verifyCloudUser,
    checkCloudDatabase
} from "../services/cloudService.js";

const initialChecks = () => ({
    server: "Not checked",
    account: "Not checked",
    database: "Not checked"
});

export default function CloudAIReadinessSettings() {

    const {
        user,
        isAuthenticated,
        passwordRecovery
    } = useAuth();

    const [checks, setChecks] = useState(initialChecks);
    const [aiEnabled, setAiEnabled] = useState(null);
    const [busy, setBusy] = useState(false);
    const [error, setError] = useState("");

    const generation = useRef(0);
    const running = useRef(false);

    const available = Boolean(
        isAuthenticated &&
        user?.id &&
        !passwordRecovery &&
        isCloudConfigured()
    );

    useEffect(() => {
        generation.current++;
        running.current = false;

        setChecks(initialChecks());
        setAiEnabled(null);
        setBusy(false);
        setError("");

        return () => {
            generation.current++;
        };
    }, [user?.id, available]);

    async function check() {

        if (!available || running.current) return;

        const token = ++generation.current;
        const current = () => token === generation.current;
        const expectedUserId = user.id;

        let stage = "server";

        running.current = true;
        setBusy(true);
        setError("");
        setAiEnabled(null);

        setChecks({
            ...initialChecks(),
            server: "Checking..."
        });

        try {
            const health = await checkCloudHealth();

            if (!current()) return;

            if (
                health.status !== "online" ||
                health.streaming !== true ||
                health.authentication_required !== true ||
                health.persistent_quotas !== true
            ) {
                throw new Error(
                    "Cloud health response is not ready."
                );
            }

            setAiEnabled(health.ai_enabled === true);

            setChecks(old => ({
                ...old,
                server: "Online",
                account: "Checking..."
            }));

            stage = "account";

            const account = await verifyCloudUser();

            if (!current()) return;

            if (
                account.success !== true ||
                account.authenticated !== true ||
                account.user_id !== expectedUserId
            ) {
                throw new Error(
                    "Cloud account verification failed."
                );
            }

            setChecks(old => ({
                ...old,
                account: "Verified",
                database: "Checking..."
            }));

            stage = "database";

            const database = await checkCloudDatabase();

            if (!current()) return;

            if (
                database.success !== true ||
                database.database_connected !== true ||
                database.quota_permission !== true
            ) {
                throw new Error(
                    "Quota database is not ready."
                );
            }

            setChecks(old => ({
                ...old,
                database: "Connected; quota permission verified"
            }));

        } catch (err) {

            if (current()) {
                setChecks(old => ({
                    ...old,
                    [stage]: "Failed"
                }));

                setError(
                    err.message || "Cloud connection check failed."
                );
            }

        } finally {

            if (current()) {
                running.current = false;
                setBusy(false);
            }
        }
    }

    if (
        window.codebookDesktop?.isDesktop ||
        !isCloudConfigured()
    ) return null;

    return (
        <div className="cbsync-notice">
            <div>
                <h3>Cloud AI Readiness</h3>

                <p>
                    Check the cloud connection, signed-in account
                    and quota database. This does not generate
                    an AI response.
                </p>

                <p>Server: {checks.server}</p>
                <p>Account: {checks.account}</p>
                <p>Quota database: {checks.database}</p>

                <p>
                    AI generation: {aiEnabled === null
                        ? "Not checked"
                        : aiEnabled
                            ? "Enabled"
                            : "Disabled"}
                </p>

                {error && <p role="alert">{error}</p>}

                {!available && (
                    <p>Sign in to check cloud readiness.</p>
                )}

                <div className="cbsync-actions">
                    <button
                        className="cbsync-primary"
                        disabled={!available || busy}
                        onClick={() => void check()}
                    >
                        {busy
                            ? "Checking..."
                            : "Check Cloud AI Readiness"}
                    </button>
                </div>
            </div>
        </div>
    );
}
