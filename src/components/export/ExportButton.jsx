import { useState } from "react";

import {
    Download,
    Check,
    AlertCircle
} from "lucide-react";

export default function ExportButton({
    onExport,
    label = "Export PDF",
    disabled = false
}) {

    const [status, setStatus] = useState("idle");
    const [error, setError] = useState("");

    async function handleExport() {

        if (status === "loading") return;

        setStatus("loading");
        setError("");

        try {

            await onExport();

            setStatus("success");

        } catch (err) {

            setStatus("error");

            setError(
                err.message || "PDF export failed."
            );
        }
    }

    return (

        <div className="cb-export-wrapper">

            <button
                type="button"
                className="cb-export-button"
                onClick={handleExport}
                disabled={disabled || status === "loading"}
            >

                {status === "success" ? (

                    <Check size={17} />

                ) : status === "error" ? (

                    <AlertCircle size={17} />

                ) : (

                    <Download size={17} />

                )}

                {status === "loading"
                    ? "Generating PDF..."
                    : status === "success"
                        ? "Export Again"
                        : label
                }

            </button>

            {error && (
                <p className="cb-export-error" role="alert">
                    {error}
                </p>
            )}

        </div>
    );
}
import "../../styles/export.css";
