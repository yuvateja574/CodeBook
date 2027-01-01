import { useEffect, useMemo, useRef, useState } from "react";
import { useAuth } from "../context/AuthContext.jsx";
import { useAccountStorage } from "../context/StorageContext.jsx";
import { useWorkspaceLock } from "../context/WorkspaceLock.jsx";
import { supabase } from "../services/supabaseClient.js";
import { createSyncService } from "../services/syncService.js";
import { createNoteRevisionService } from "../services/noteRevisionService.js";

export default function ManualNoteRevisionSync({ disabled = false }) {
    const storage = useAccountStorage();
    const { configured, isAuthenticated, passwordRecovery } = useAuth();
    const locked = useWorkspaceLock();
    const service = useMemo(() => supabase ? createNoteRevisionService({
        storage, supabase, syncService: createSyncService({ storage, supabase })
    }) : null, [storage]);
    const [review, setReview] = useState(null);
    const [status, setStatus] = useState("");
    const [busy, setBusy] = useState(false);
    const [online, setOnline] = useState(navigator.onLine);
    const epoch = useRef(0);
    const running = useRef(false);
    const available = Boolean(service && configured && isAuthenticated && !passwordRecovery &&
        !disabled && locked && online);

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
        if (!available || running.current || !navigator.onLine) return;
        if (document.querySelector(".note-editor-overlay")) {
            setStatus("Save and close the note editor first.");
            return;
        }
        if (item && !window.confirm(direction === "upload"
            ? "Replace this cloud note with the reviewed local version? The previous cloud version will be backed up on this device."
            : "Replace this local note with the reviewed cloud version? The previous local version will be backed up.")) return;
        running.current = true;
        const token = ++epoch.current;
        const guard = () => epoch.current === token && navigator.onLine &&
            !document.querySelector(".note-editor-overlay");
        setBusy(true);
        setReview(null);
        setStatus("");
        try {
            await navigator.locks.request("codebook-auto-upload:" + storage.scope,
                { ifAvailable: true }, async lock => {
                    if (!lock) throw new Error("Another transfer is running. Try again.");
                    if (!guard()) return;
                    if (item) {
                        const result = direction === "upload"
                            ? await service.applyLocalVersion(review, item.noteId, guard)
                            : await service.applyCloudVersion(review, item.noteId, guard);
                        if (guard()) setStatus(result.metadataSaved
                            ? (direction === "upload" ? "Cloud note updated. Review on the other device." :
                                "Local note updated. Open My Notes.")
                            : "Update confirmed, but the local baseline was not saved. Review again.");

                    } else {
                        const result = await service.preview(guard);
                        if (guard()) setReview(result);
                    }
                });
        } catch (error) {
            if (epoch.current === token) setStatus(error.message || "Revision review failed.");
        } finally {
            running.current = false;
            setBusy(false);
        }
    }

    function exportBackups() {
        try {
            const backups = service.getBackups();
            if (!backups.length) { setStatus("No revision backups yet."); return; }
            const url = URL.createObjectURL(new Blob([JSON.stringify({
                application: "CodeBook", type: "note-revision-backups", backups
            }, null, 2)], { type: "application/json" }));
            const link = document.createElement("a");
            link.href = url;
            link.download = "codebook-note-revision-backups.json";
            document.body.appendChild(link);
            link.click();
            link.remove();
            setTimeout(() => URL.revokeObjectURL(url), 1000);
        } catch { setStatus("Unable to export revision backups."); }
    }

    const preStyle = { whiteSpace: "pre-wrap", overflowWrap: "anywhere",
        maxHeight: 240, overflow: "auto", padding: 12, border: "1px solid #475569",
        borderRadius: 8 };
    return <div className="sync-category" style={{ display: "block", marginTop: 16 }}>
        <h3>Note Version Review</h3>
        <p>Compare different versions of the same note. Choose which version to keep. The version being replaced is backed up here first. Deletions are not synchronized.</p>
        {!locked && <p>Exclusive workspace access is required.</p>}
        <button type="button" className="sync-primary" disabled={!available || busy}
            onClick={() => void run()}>{busy ? "Checking..." : "Review Note Versions"}</button>
        <button type="button" className="sync-primary" disabled={!service || !isAuthenticated || passwordRecovery || busy}
            onClick={exportBackups}>Export Revision Backups</button>
        {status && <p role="status">{status}</p>}
        {review && available && <div>
            <p>{review.total} differing note(s). Showing {review.items.length}. Review again after each replacement.</p>
            {review.items.map(item => <div key={item.noteId} style={{ marginTop: 16 }}>
                <h4>{item.local.title || "Untitled Note"}</h4>
                <strong>Local version</strong>
                <pre style={preStyle}>{JSON.stringify(item.local, null, 2)}</pre>
                <strong>Cloud version — revision {item.remote.revision}</strong>
                <pre style={preStyle}>{JSON.stringify(item.remote.note, null, 2)}</pre>
                <button type="button" className="sync-primary" disabled={busy}
                    onClick={() => void run(item, "download")}>Use Cloud Version Locally</button>
                <button type="button" className="sync-primary" disabled={busy}
                    onClick={() => void run(item, "upload")}>Upload Local Version</button>
            </div>)}
        </div>}
    </div>;
}