import { useEffect, useMemo, useRef, useState } from "react";
import { useAuth } from "../context/AuthContext.jsx";
import { useAccountStorage } from "../context/StorageContext.jsx";
import { useWorkspaceLock } from "../context/WorkspaceLock.jsx";
import { supabase } from "../services/supabaseClient.js";
import { createSyncService } from "../services/syncService.js";
import { createManualDeletionService } from "../services/manualDeletionService.js";

const DELETE_ENABLED = true;

export default function ManualDeletionSync({
    disabled = false
}) {
    const storage = useAccountStorage();

    const {
        configured,
        isAuthenticated,
        passwordRecovery
    } = useAuth();

    const locked = useWorkspaceLock();

    const service = useMemo(
        () => supabase
            ? createManualDeletionService({
                storage,
                supabase,
                syncService: createSyncService({
                    storage,
                    supabase
                }),
                allowDeletion: DELETE_ENABLED
            })
            : null,
        [storage]
    );

    const [review, setReview] = useState(null);
    const [status, setStatus] = useState("");
    const [busy, setBusy] = useState(false);

    const [online, setOnline] =
        useState(navigator.onLine);

    const epoch = useRef(0);
    const running = useRef(false);

    const available = Boolean(
        service &&
        configured &&
        isAuthenticated &&
        !passwordRecovery &&
        !disabled &&
        locked &&
        online
    );

    useEffect(() => {
        function invalidate() {
            epoch.current++;
            setOnline(navigator.onLine);
            setReview(null);
            setStatus("");
        }

        invalidate();

        for (const event of [
            "online",
            "offline",
            "storage"
        ]) {
            window.addEventListener(event, invalidate);
        }

        return () => {
            epoch.current++;

            for (const event of [
                "online",
                "offline",
                "storage"
            ]) {
                window.removeEventListener(event, invalidate);
            }
        };
    }, [service, available]);

    async function run(action, item = null) {
        if (
            !available ||
            running.current ||
            !navigator.onLine
        ) return;

        if (document.querySelector(".note-editor-overlay")) {
            setStatus("Save and close the note editor first.");
            return;
        }

        if (
            action === "apply" &&
            (
                !DELETE_ENABLED ||
                !window.confirm(
                    "Remove " + item.title + " from " +
                    (
                        item.direction === "cloud"
                            ? "the cloud"
                            : "this device"
                    ) +
                    "? A backup will be saved on this device."
                )
            )
        ) return;

        running.current = true;

        const token = ++epoch.current;

        const guard = () =>
            token === epoch.current &&
            navigator.onLine &&
            !document.querySelector(".note-editor-overlay");

        setBusy(true);
        setReview(null);
        setStatus("");

        try {
            await navigator.locks.request(
                "codebook-auto-upload:" + storage.scope,
                { ifAvailable: true },

                async lock => {
                    if (!lock) {
                        throw Error("Another transfer is running. Try again.");
                    }

                    if (!guard()) return;

                    if (action === "apply") {
                        const message = await service.apply(
                            review,
                            item.category,
                            item.key,
                            guard
                        );

                        if (guard()) setStatus(message);

                    } else {
                        const result =
                            action === "record"
                                ? await service.recordMatching(guard)
                                : await service.preview(guard);

                        if (guard()) {
                            setReview(result);

                            if (action === "record") {
                                setStatus("Matching baselines saved on this device.");
                            }
                        }
                    }
                }
            );

        } catch (e) {
            if (epoch.current === token) {
                setStatus(
                    e.message || "Deletion review failed."
                );
            }

        } finally {
            running.current = false;
            setBusy(false);
        }
    }

    function exportBackups() {
        try {
            const backups = service.getBackups();

            if (!backups.length) {
                setStatus("No deletion backups yet.");
                return;
            }

            const url = URL.createObjectURL(
                new Blob(
                    [JSON.stringify({
                        application: "CodeBook",
                        type: "deletion-backups",
                        backups
                    }, null, 2)],
                    { type: "application/json" }
                )
            );

            const link = document.createElement("a");

            link.href = url;
            link.download = "codebook-deletion-backups.json";

            document.body.appendChild(link);
            link.click();
            link.remove();

            setTimeout(
                () => URL.revokeObjectURL(url),
                1000
            );

        } catch {
            setStatus("Unable to export deletion backups.");
        }
    }

    return (
        <div
            className="sync-category"
            style={{ display: "block", marginTop: 16 }}
        >
            <h3>Safe Deletion Review</h3>

            <p>
                Record matching versions on each device
                before deleting a note or bookmark.
                Missing or edited versions without a
                matching baseline are blocked.
                Test with automatic uploads and
                downloads disabled.
            </p>

            {!DELETE_ENABLED && (
                <p>Preview only. Deletion is disabled.</p>
            )}

            {!locked && (
                <p>Exclusive workspace access is required.</p>
            )}

            <button
                type="button"
                className="sync-primary"
                disabled={!available || busy}
                onClick={() => void run("record")}
            >
                Record Matching Baselines
            </button>

            <button
                type="button"
                className="sync-primary"
                disabled={!available || busy}
                onClick={() => void run("preview")}
            >
                {busy ? "Checking..." : "Review Deletions"}
            </button>

            <button
                type="button"
                className="sync-primary"
                disabled={
                    !service ||
                    !isAuthenticated ||
                    passwordRecovery ||
                    busy
                }
                onClick={exportBackups}
            >
                Export Deletion Backups
            </button>

            {status && (
                <p role="status">{status}</p>
            )}

            {review && available && (
                <div>
                    <p>
                        Matching: {review.matched}
                        {" | "}
                        Candidates: {review.total}
                        {" | "}
                        Blocked: {review.blocked}
                    </p>

                    {review.items.map(item => (
                        <div
                            key={JSON.stringify([
                                item.category,
                                item.key
                            ])}
                            style={{
                                marginTop: 16,
                                overflowWrap: "anywhere"
                            }}
                        >
                            <h4>{item.title}</h4>

                            <p>
                                {item.category} - cloud revision
                                {" "}{item.remote.revision}
                            </p>

                            <button
                                type="button"
                                className="sync-primary"
                                disabled={busy || !DELETE_ENABLED}
                                onClick={() =>
                                    void run("apply", item)
                                }
                            >
                                {item.direction === "cloud"
                                    ? "Mark Cloud Copy Deleted"
                                    : "Remove This Device Copy"}
                            </button>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}
