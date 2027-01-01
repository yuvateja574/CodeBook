import { useEffect, useRef, useState } from "react";
import { useAccountStorage } from "../context/StorageContext.jsx";
import { useWorkspaceLock } from "../context/WorkspaceLock.jsx";
import { renameLocalBookmark } from "../services/bookmarkTitleService.js";

export default function BookmarkTitleEditor({ bookmark, onSaved }) {

    const storage = useAccountStorage();
    const locked = useWorkspaceLock();

    const [expected, setExpected] = useState(null);
    const [draft, setDraft] = useState("");
    const [error, setError] = useState("");
    const [busy, setBusy] = useState(false);

    const active = useRef(false);

    useEffect(() => {
        active.current = true;

        return () => {
            active.current = false;
        };
    }, []);

    async function save(event) {

        event.preventDefault();

        if (!locked || busy || !expected) return;

        setBusy(true);
        setError("");

        try {

            await navigator.locks.request(
                "codebook-auto-upload:" + storage.scope,
                { ifAvailable: true },
                lock => {

                    if (!lock) {
                        throw Error(
                            "Another transfer is running. Try again."
                        );
                    }

                    if (!active.current) return;

                    const next = renameLocalBookmark(
                        storage,
                        expected,
                        draft
                    );

                    onSaved(next);
                    setExpected(null);

                    window.dispatchEvent(
                        new Event("codebook:bookmarks-updated")
                    );
                }
            );

        } catch (e) {

            if (active.current) {
                setError(e.message || "Unable to rename bookmark.");
            }

        } finally {

            if (active.current) {
                setBusy(false);
            }
        }
    }

    if (!expected) {

        return (
            <button
                type="button"
                className="bm-primary-btn"
                style={{ marginTop: 8, padding: "8px 12px" }}
                disabled={!locked}
                onClick={() => {

                    setExpected(structuredClone(bookmark));
                    setDraft(bookmark.title);
                    setError("");
                }}
            >
                Rename Bookmark
            </button>
        );
    }

    return (
        <form
            className="bookmark-rename-editor"
            onSubmit={save}
            style={{
                marginTop: 8,
                display: "grid",
                gap: 8
            }}
        >

            <label>
                Bookmark title

                <input
                    value={draft}
                    maxLength={200}
                    required
                    disabled={busy}
                    autoFocus
                    onChange={e => setDraft(e.target.value)}
                    style={{
                        display: "block",
                        width: "100%",
                        padding: 8,
                        color: "inherit",
                        background: "transparent",
                        border: "1px solid #64748b",
                        borderRadius: 6,
                        boxSizing: "border-box"
                    }}
                />

            </label>

            {error && (
                <p role="alert" className="bm-error">
                    {error}
                </p>
            )}

            <div style={{
                display: "flex",
                flexWrap: "wrap",
                gap: 8
            }}>

                <button
                    className="bm-primary-btn"
                    type="submit"
                    disabled={busy || !locked || !draft.trim()}
                >
                    Save Title
                </button>

                <button
                    className="bm-primary-btn"
                    type="button"
                    disabled={busy}
                    onClick={() => {
                        setExpected(null);
                        setError("");
                    }}
                >
                    Cancel
                </button>

            </div>

        </form>
    );
}