import { useEffect, useMemo, useRef, useState } from "react";
import { useAuth } from "../context/AuthContext.jsx";
import { useAccountStorage } from "../context/StorageContext.jsx";
import { useWorkspaceLock } from "../context/WorkspaceLock.jsx";
import { supabase } from "../services/supabaseClient.js";
import { createSyncService } from "../services/syncService.js";
import { createProgressRevisionService } from "../services/progressRevisionService.js";

const label = completed =>
    completed ? "Completed" : "Incomplete";

export default function ManualProgressRevisionSync({
    disabled = false
}) {
    const storage = useAccountStorage();

    const {
        configured,
        isAuthenticated,
        passwordRecovery
    } = useAuth();

    const locked = useWorkspaceLock();

    const service = useMemo(() => supabase
        ? createProgressRevisionService({
            storage,
            supabase,
            syncService: createSyncService({
                storage,
                supabase
            })
        })
        : null,
        [storage]
    );

    const [review, setReview] = useState(null);
    const [status, setStatus] = useState("");
    const [busy, setBusy] = useState(false);
    const [online, setOnline] = useState(navigator.onLine);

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

        window.addEventListener("online", invalidate);
        window.addEventListener("offline", invalidate);
        window.addEventListener("storage", invalidate);

        return () => {
            epoch.current++;
            window.removeEventListener("online", invalidate);
            window.removeEventListener("offline", invalidate);
            window.removeEventListener("storage", invalidate);
        };
    }, [service, available]);

    async function run(item = null, direction = "download") {
        if (!available || running.current || !navigator.onLine)
            return;

        if (document.querySelector(".note-editor-overlay")) {
            setStatus("Save and close the editor first.");
            return;
        }

        if (item) {
            const value = direction === "upload"
                ? item.localCompleted
                : item.remote.completed;

            const target = direction === "upload"
                ? "cloud"
                : "this device";

            if (!window.confirm(
                "Set lesson " + item.lessonId +
                " to " + label(value) +
                " on " + target +
                "? The previous status will be backed up here."
            )) return;
        }

        running.current = true;

        const token = ++epoch.current;

        const guard = () =>
            epoch.current === token &&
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
                    if (!lock)
                        throw new Error("Another transfer is running. Try again.");

                    if (!guard()) return;

                    if (item) {
                        const result = await service.apply(
                            review,
                            item.lessonId,
                            direction,
                            guard
                        );

                        if (guard()) {
                            setStatus(
                                result.metadataSaved
                                    ? "Progress updated. Reopen the lesson or review on the other device."
                                    : "Update confirmed, but local history was not saved. Review again."
                            );
                        }
                    } else {
                        const result = await service.preview(guard);

                        if (guard()) setReview(result);
                    }
                }
            );

        } catch (error) {
            if (epoch.current === token)
                setStatus(error.message || "Progress review failed.");

        } finally {
            running.current = false;
            setBusy(false);
        }
    }

    function exportBackups() {
        try {
            const backups = service.getBackups();

            if (!backups.length) {
                setStatus("No progress backups yet.");
                return;
            }

            const url = URL.createObjectURL(
                new Blob([
                    JSON.stringify({
                        application: "CodeBook",
                        type: "progress-revision-backups",
                        backups
                    }, null, 2)
                ], { type: "application/json" })
            );

            const link = document.createElement("a");

            link.href = url;
            link.download = "codebook-progress-revision-backups.json";

            document.body.appendChild(link);
            link.click();
            link.remove();

            setTimeout(() => URL.revokeObjectURL(url), 1000);

        } catch {
            setStatus("Unable to export progress backups.");
        }
    }

    return (
        <div
            className="sync-category"
            style={{ display: "block", marginTop: 16 }}
        >
            <h3>Learning Progress Review</h3>

            <p>
                Review completed and incomplete lessons that
                already exist in the cloud. No database rows
                are deleted. Cloud resets require a recorded
                local completion removal.
            </p>

            {!locked && (
                <p>Exclusive workspace access is required.</p>
            )}

            <button
                type="button"
                className="sync-primary"
                disabled={!available || busy}
                onClick={() => void run()}
            >
                {busy ? "Checking..." : "Review Learning Progress"}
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
                Export Progress Backups
            </button>

            {status && <p role="status">{status}</p>}

            {review && available && (
                <div>
                    <p>
                        {review.total} differing lesson(s).
                        Showing {review.items.length}.
                        Review again after each change.
                    </p>

                    {review.items.map(item => (
                        <div
                            key={item.lessonId}
                            style={{
                                marginTop: 16,
                                overflowWrap: "anywhere"
                            }}
                        >
                            <h4>{item.lessonId}</h4>

                            <p>
                                Local: {label(item.localCompleted)}
                            </p>

                            <p>
                                Cloud: {label(item.remote.completed)}
                                {" — revision "}{item.remote.revision}
                            </p>

                            {!item.canUpload && (
                                <p>
                                    No local removal recorded.
                                    Uploading an incomplete status
                                    is blocked.
                                </p>
                            )}

                            <button
                                type="button"
                                className="sync-primary"
                                disabled={busy}
                                onClick={() =>
                                    void run(item, "download")
                                }
                            >
                                Set This Device to {label(item.remote.completed)}
                            </button>

                            <button
                                type="button"
                                className="sync-primary"
                                disabled={busy || !item.canUpload}
                                onClick={() =>
                                    void run(item, "upload")
                                }
                            >
                                Set Cloud to {label(item.localCompleted)}
                            </button>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}
