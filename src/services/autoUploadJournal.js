export const AUTO_UPLOAD_CONSENT =
    "codebook-auto-upload-consent-v1";

export const AUTO_UPLOAD_BASELINE =
    "codebook-auto-upload-baseline-v1";

const categories = {
    "codebook-personal-notes-v1": "notes",
    "codebook-bookmarks-v1": "bookmarks",
    "codebook-progress": "progress"
};

export function learningId(category, record) {

    if (category === "notes") {
        return record.id;
    }

    if (category === "bookmarks") {
        return JSON.stringify([
            record.subjectId,
            record.lessonId
        ]);
    }

    if (category === "progress") {
        return record;
    }

    throw new Error("Unknown learning category.");
}

export function markerKey(category, id) {

    if (
        !["notes", "bookmarks", "progress"]
            .includes(category) ||
        typeof id !== "string" ||
        !id.length ||
        id.length > 2000
    ) {
        throw new Error("Invalid sync journal key.");
    }

    return "codebook-auto-upload-block-v1:" +
        JSON.stringify([category, id]);
}

export function downloadMarkerKey(category, id) {
    return markerKey(category, id).replace(
        "codebook-auto-upload-block-v1:",
        "codebook-auto-download-block-v1:"
    );
}

export function rememberRemovals(
    key,
    beforeRaw,
    afterRaw,
    writeMarker
) {

    const category = categories[key];

    if (!category) return;

    function ids(raw) {

        const records =
            raw === null ? [] : JSON.parse(raw);

        if (!Array.isArray(records)) {
            throw new Error("Invalid learning records.");
        }

        return new Set(
            records.map(record =>
                learningId(category, record)
            )
        );
    }

    const before = ids(beforeRaw);
    const after = ids(afterRaw);

    for (const id of before) {

        if (!after.has(id)) {
            if (category === "progress") {
                writeMarker(progressRemovalKey(id), crypto.randomUUID());
            }

            writeMarker(markerKey(category, id), "removed");
            writeMarker(downloadMarkerKey(category, id), "removed");
        }
    }
}

export function progressRemovalKey(id) {
    return markerKey("progress", id).replace(
        "codebook-auto-upload-block-v1:",
        "codebook-progress-removal-generation-v1:"
    );
}