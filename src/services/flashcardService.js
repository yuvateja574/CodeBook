import { makeLearningEvent, tryRecordLearningActivities } from "./learningActivityLedger.js";
import { builtInFlashcards, flashcardSubjects } from "../data/programmingFlashcards.js";

export const FLASHCARD_KEY = "codebook-programming-flashcards-v1";
export const ratingChoices = ["Again", "Hard", "Good", "Easy"];
const MINUTE = 60_000;
const DAY = 24 * 60 * MINUTE;
const MAX_CUSTOM = 200;
const EMPTY = () => ({version:1, custom:[], progress:{}});
const builtinIds = new Set(builtInFlashcards.map(card => card.id));

function validateText(value, min, max, label) {
    if (typeof value !== "string" || value.trim().length < min || value.length > max) {
        throw new Error(label + " must contain " + min + "–" + max + " characters.");
    }
    return value.trim();
}
function validateFields(fields) {
    if (!fields || !flashcardSubjects.includes(fields.subject)) throw new Error("Choose a valid programming subject.");
    return {
        subject: fields.subject,
        question: validateText(fields.question, 1, 300, "Question"),
        answer: validateText(fields.answer, 1, 1000, "Answer"),
        example: validateText(fields.example ?? "", 0, 1500, "Example")
    };
}
function validProgress(value) {
    return value && Number.isSafeInteger(value.reviews) && value.reviews >= 1 &&
        Number.isFinite(value.dueAt) && value.dueAt >= 0 &&
        Number.isFinite(value.lastReviewedAt) && value.lastReviewedAt >= 0 &&
        value.dueAt >= value.lastReviewedAt &&
        Number.isInteger(value.intervalDays) && value.intervalDays >= 0 && value.intervalDays <= 180 &&
        ratingChoices.includes(value.lastRating);
}

export function readFlashcards(storage) {
    const state = storage.getJSON(FLASHCARD_KEY, EMPTY());
    if (!state || state.version !== 1 || !Array.isArray(state.custom) || state.custom.length > MAX_CUSTOM ||
        !state.progress || typeof state.progress !== "object" || Array.isArray(state.progress)) {
        throw new Error("Flashcard storage is invalid. Existing data has not been changed.");
    }
    const ids = new Set(builtinIds);
    for (const card of state.custom) {
        if (!card || typeof card.id !== "string" || !/^custom-[a-zA-Z0-9-]+$/.test(card.id) ||
            ids.has(card.id) || card.custom !== true || !Number.isSafeInteger(card.version) || card.version < 1) {
            throw new Error("Invalid custom flashcard. Existing data has not been changed.");
        }
        validateFields(card);
        ids.add(card.id);
    }
    for (const [id, progress] of Object.entries(state.progress)) {
        if (!ids.has(id) || !validProgress(progress)) throw new Error("Invalid flashcard progress. Existing data has not been changed.");
    }
    return state;
}

export function getCards(state, subject = "All subjects", customOnly = false) {
    const cards = customOnly ? state.custom : [...builtInFlashcards, ...state.custom];
    return cards.filter(card => subject === "All subjects" || card.subject === subject);
}

export function cardStatus(progress, now = Date.now()) {
    return !progress ? "New" : progress.dueAt <= now ? "Due" : "Scheduled";
}

export function flashcardStats(cards, progress, now = Date.now()) {
    const stats = {total: cards.length, new:0, due:0, scheduled:0, reviewed:0};
    for (const card of cards) {
        const p = progress[card.id];
        if (!p) stats.new++;
        else {
            stats.reviewed++;
            if (p.dueAt <= now) stats.due++;
            else stats.scheduled++;
        }
    }
    return stats;
}

export function makeReviewQueue(cards, progress, mode = "due", now = Date.now()) {
    if (!["due","all"].includes(mode)) throw new Error("Invalid review mode.");
    // Due reviews first, then never-reviewed cards, then scheduled cards in practice-all mode.
    function order(card) {
        const p = progress[card.id];
        return p ? (p.dueAt <= now ? 0 : 2) : 1;
    }
    return cards.filter(card => mode === "all" || order(card) < 2)
        .sort((a,b) => order(a)-order(b) || (progress[a.id]?.dueAt ?? 0)-(progress[b.id]?.dueAt ?? 0))
        .map(card => card.id);
}

export function nextReview(previous, rating, now = Date.now()) {
    if (!ratingChoices.includes(rating)) throw new Error("Invalid flashcard rating.");
    const base = previous?.intervalDays || 0;
    const intervalDays = rating === "Again" ? 0
        : rating === "Hard" ? Math.max(1, Math.ceil(base * 1.2))
        : rating === "Good" ? Math.max(3, Math.ceil(base * 2))
        : Math.max(7, Math.ceil(base * 3));
    const days = Math.min(180, intervalDays);
    return {
        reviews: (previous?.reviews ?? 0) + 1,
        intervalDays: days,
        dueAt: now + (days ? days * DAY : 10 * MINUTE),
        lastReviewedAt: now,
        lastRating: rating
    };
}

export function intervalLabel(previous, rating) {
    const {intervalDays} = nextReview(previous, rating, 0);
    return intervalDays ? intervalDays + (intervalDays === 1 ? " day" : " days") : "10 min";
}

function persist(storage, state) {
    storage.setJSON(FLASHCARD_KEY, state);
    return state;
}

export function recordReview(storage, card, previous, rating, now = Date.now()) {
    const state = readFlashcards(storage);
    const current = getCards(state).find(item => item.id === card.id);
    if (!current || current.version !== card.version) throw new Error("This card was edited or deleted. Refresh and start a new review.");
    const stored = state.progress[card.id];
    if ((stored?.reviews ?? 0) !== (previous?.reviews ?? 0) ||
        (stored?.lastReviewedAt ?? 0) !== (previous?.lastReviewedAt ?? 0)) {
        throw new Error("This card was reviewed elsewhere. Refresh and start a new review.");
    }
    const next = nextReview(stored, rating, now);
    const saved=persist(storage, {...state, progress:{...state.progress,[card.id]:next}});
    tryRecordLearningActivities(storage,()=>[makeLearningEvent("flashcard",card.id,next.lastReviewedAt)]);
    return saved;
}

export function saveCustomFlashcard(storage, fields, existing = null) {
    const content = validateFields(fields);
    const state = readFlashcards(storage);
    if (existing) {
        const current = state.custom.find(card => card.id === existing.id);
        if (!current || current.version !== existing.version) throw new Error("This custom card changed. Reopen it before editing.");
        const card = {...current, ...content, version:current.version + 1};
        const progress = {...state.progress};
        // Changed study content should be learned again, not retain an irrelevant interval.
        if (["subject","question","answer","example"].some(key => current[key] !== card[key])) delete progress[card.id];
        return persist(storage, {...state, custom:state.custom.map(item => item.id === card.id ? card : item), progress});
    }
    if (state.custom.length >= MAX_CUSTOM) throw new Error("You can create up to 200 custom cards per workspace.");
    const uuid = globalThis.crypto?.randomUUID?.() ?? Array.from(globalThis.crypto.getRandomValues(new Uint32Array(4)), n=>n.toString(16)).join("-");
    const card = {...content,id:"custom-"+uuid,custom:true,version:1};
    return persist(storage, {...state, custom:[...state.custom,card]});
}

export function deleteCustomFlashcard(storage, existing) {
    const state = readFlashcards(storage);
    const current = state.custom.find(card => card.id === existing.id);
    if (!current || current.version !== existing.version) throw new Error("This custom card changed or was removed. Refresh the list.");
    const progress = {...state.progress};
    delete progress[current.id];
    return persist(storage, {...state, custom:state.custom.filter(card => card.id !== current.id),progress});
}
