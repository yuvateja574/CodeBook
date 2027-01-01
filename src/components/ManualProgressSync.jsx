import {
    useEffect,
    useMemo,
    useRef,
    useState
} from "react";

import {
    Download,
    Upload,
    RefreshCw
} from "lucide-react";

import {
    useAccountStorage
} from "../context/StorageContext.jsx";

import {
    supabase
} from "../services/supabaseClient.js";

import {
    createManualProgressSyncService
} from "../services/manualProgressSyncService.js";

export default function ManualProgressSync({
    syncService,
    available,
    online,
    disabled,
    onChanged
}) {

    const storage = useAccountStorage();

    const service = useMemo(() =>
        createManualProgressSyncService({
            syncService,
            storage,
            supabase
        }),
        [syncService, storage]
    );

    const [review, setReview] = useState(null);
    const [busy, setBusy] = useState(false);
    const [message, setMessage] = useState("");
    const [error, setError] = useState("");

    const active = useRef(false);
    const epoch = useRef(0);
    const running = useRef(false);

    const allowed =
        available &&
        online &&
        !disabled;

    useEffect(() => {

        active.current = true;

        function invalidate() {

            epoch.current++;

            setReview(null);
        }

        invalidate();

        setMessage("");
        setError("");

        window.addEventListener(
            "storage",
            invalidate
        );

        window.addEventListener(
            "offline",
            invalidate
        );

        return () => {

            active.current = false;

            epoch.current++;

            window.removeEventListener(
                "storage",
                invalidate
            );

            window.removeEventListener(
                "offline",
                invalidate
            );
        };

    }, [service, allowed]);

    async function run(direction = null) {

        if (
            !allowed ||
            !navigator.onLine ||
            running.current ||
            (direction && !review)
        ) return;

        running.current = true;

        setBusy(true);
        setMessage("");
        setError("");

        const request = ++epoch.current;

        const guard = () =>
            active.current &&
            epoch.current === request &&
            navigator.onLine;

        try {

            if (direction === null) {

                setReview(null);

                const result =
                    await service.preview(guard);

                if (guard()) {
                    setReview(result);
                }

            } else {

                const result =
                    await service.execute(
                        review,
                        direction,
                        guard
                    );

                if (guard()) {

                    setReview(null);

                    setMessage(
                        direction === "upload"

                            ? `${result.count} completed lesson(s) uploaded. Review again to sync more.`

                            : `${result.count} completed lesson(s) downloaded. Reopen Dashboard or a lesson to view progress.`
                    );
                }
            }

        } catch (err) {

            if (guard()) {

                setReview(null);

                setError(
                    err?.message ||
                    "Transfer failed. Review progress again."
                );
            }

        } finally {

            running.current = false;

            if (active.current) {

                setBusy(false);

                if (direction) {
                    onChanged?.();
                }
            }
        }
    }

    return (

        <div className="cb-settings-notice">

            <h3>Manual Learning Progress Sync</h3>

            <p>
                Transfer missing completed lessons only.
                Existing cloud-incomplete lessons are skipped.
                No completion is removed or cloud row overwritten.
            </p>

            <p>
                Close other CodeBook tabs/windows on this device
                before transferring. Downloading a completion may
                mark a previously uncompleted local lesson complete again.
            </p>

            {error && (

                <div
                    className="cb-settings-error"
                    role="alert"
                >
                    {error}
                </div>
            )}

            {message && (

                <div
                    className="cb-settings-success"
                    role="status"
                >
                    {message}
                </div>
            )}

            <button
                type="button"
                className="cb-settings-secondary"
                disabled={!allowed || busy}
                onClick={() => run()}
            >

                <RefreshCw size={16} />

                {busy
                    ? "Working..."
                    : "Review Progress Transfers"}

            </button>

            {review && allowed && (

                <>

                    <p>
                        {review.matching} matching ·{" "}
                        {review.incomplete} completed locally
                        but incomplete in cloud (skipped).
                    </p>

                    {review.uploads.length > 0 && (

                        <div>

                            <h4>
                                Upload completions (
                                {review.uploads.length} of{" "}
                                {review.uploadTotal})
                            </h4>

                            <ul>

                                {review.uploads.map(lessonId => (

                                    <li key={lessonId}>
                                        {lessonId}
                                    </li>
                                ))}

                            </ul>

                            <button
                                type="button"
                                className="cb-settings-primary"
                                disabled={busy}
                                onClick={() => run("upload")}
                            >

                                <Upload size={16} />

                                Upload {review.uploads.length}
                                {" "}Completions to Cloud

                            </button>

                        </div>
                    )}

                    {review.downloads.length > 0 && (

                        <div>

                            <h4>
                                Download completions (
                                {review.downloads.length} of{" "}
                                {review.downloadTotal})
                            </h4>

                            <ul>

                                {review.downloads.map(lessonId => (

                                    <li key={lessonId}>
                                        {lessonId}
                                    </li>
                                ))}

                            </ul>

                            <button
                                type="button"
                                className="cb-settings-primary"
                                disabled={busy}
                                onClick={() => run("download")}
                            >

                                <Download size={16} />

                                Download {review.downloads.length}
                                {" "}Completions to This Device

                            </button>

                        </div>
                    )}

                    {!review.uploads.length &&
                     !review.downloads.length && (

                        <p>
                            No new or missing completed lessons
                            to transfer.
                        </p>
                    )}

                </>
            )}

        </div>
    );
}