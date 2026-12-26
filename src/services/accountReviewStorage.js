
const STORAGE_KEY = "codebook-ai-reviews-v1";

const MAX_REVIEWS = 30;


// ==========================================
// REVIEW VALIDATION
// ==========================================

function isValidReview(review) {

    return review !== null &&

        typeof review === "object" &&

        !Array.isArray(review) &&

        typeof review.id === "string" &&

        review.id.length > 0 &&

        typeof review.code === "string" &&

        typeof review.response === "string";
}


// ==========================================
// ACCOUNT REVIEW STORAGE SERVICE
// ==========================================

export function createReviewStorageService(storage) {

    if (
        !storage ||
        typeof storage.getItem !== "function" ||
        typeof storage.setJSON !== "function" ||
        typeof storage.removeItem !== "function"
    ) {

        throw new Error(
            "Account storage is required."
        );
    }


    // ======================================
    // GET SAVED REVIEWS
    // ======================================

    function getReviews() {

        const raw = storage.getItem(STORAGE_KEY);

        if (raw === null) {

            return [];
        }

        const reviews = JSON.parse(raw);

        if (
            !Array.isArray(reviews) ||
            !reviews.every(isValidReview)
        ) {

            throw new Error(
                "Invalid account review data."
            );
        }

        return reviews;
    }


    // ======================================
    // SAVE ALL REVIEWS
    // ======================================

    function saveReviews(reviews) {

        if (
            !Array.isArray(reviews) ||
            !reviews.every(isValidReview)
        ) {

            throw new Error(
                "Invalid review records."
            );
        }

        const updated = reviews.slice(
            0,
            MAX_REVIEWS
        );

        storage.setJSON(

            STORAGE_KEY,

            updated
        );

        return updated;
    }


    // ======================================
    // SAVE INDIVIDUAL REVIEW
    // ======================================

    function saveReview(review) {

        if (
            !review ||
            typeof review !== "object" ||
            Array.isArray(review) ||
            typeof review.code !== "string" ||
            typeof review.response !== "string"
        ) {

            throw new Error(
                "Invalid code review."
            );
        }

        const updated = {

            ...review,

            id: review.id || crypto.randomUUID(),

            createdAt:
                review.createdAt ||
                new Date().toISOString(),

            updatedAt:
                new Date().toISOString()
        };

        const reviews = [

            updated,

            ...getReviews().filter(

                item => item.id !== updated.id
            )
        ];

        return saveReviews(reviews);
    }


    // ======================================
    // GET REVIEW BY ID
    // ======================================

    function getReviewById(id) {

        return getReviews().find(

            item => item.id === id

        ) || null;
    }


    // ======================================
    // DELETE INDIVIDUAL REVIEW
    // ======================================

    function deleteReview(id) {

        const reviews = getReviews().filter(

            item => item.id !== id
        );

        return saveReviews(reviews);
    }


    // ======================================
    // CLEAR ACCOUNT REVIEW HISTORY
    // ======================================

    function clearReviews() {

        storage.removeItem(STORAGE_KEY);

        return [];
    }


    // ======================================
    // SEARCH SAVED REVIEWS
    // ======================================

    function searchReviews(query = "") {

        const text = String(query)
            .trim()
            .toLowerCase();

        return getReviews().filter(review =>

            [

                review.title,

                review.language,

                review.subject,

                review.mode,

                review.code,

                review.response

            ].some(value =>

                String(value || "")
                    .toLowerCase()
                    .includes(text)
            )
        );
    }


    // ======================================
    // FILTER REVIEWS BY LANGUAGE
    // ======================================

    function getReviewsByLanguage(language) {

        const selected = String(language)
            .trim()
            .toLowerCase();

        return getReviews().filter(review =>

            String(review.language || "")
                .toLowerCase() === selected
        );
    }


    // ======================================
    // REVIEW STATISTICS
    // ======================================

    function getReviewStatistics() {

        const reviews = getReviews();

        const languages = new Set();

        const languageCounts = new Map();

        let totalCodeLines = 0;

        for (const review of reviews) {

            const language = String(

                review.language || "Unknown"
            );

            if (language !== "Unknown") {

                languages.add(language);
            }

            languageCounts.set(

                language,

                (languageCounts.get(language) || 0) + 1
            );

            totalCodeLines += review.code.trim()

                ? review.code.split(/\r?\n/).length

                : 0;
        }

        return {

            totalReviews: reviews.length,

            languagesReviewed: languages.size,

            totalCodeLines,

            languageBreakdown: Array.from(

                languageCounts,

                ([language, count]) => ({
                    language,
                    count
                })
            ),

            recentReviews: reviews.slice(0, 5)
        };
    }


    // ======================================
    // PUBLIC SERVICE METHODS
    // ======================================

    return Object.freeze({

        getReviews,

        saveReviews,

        saveReview,

        getReviewById,

        deleteReview,

        clearReviews,

        searchReviews,

        getReviewsByLanguage,

        getReviewStatistics
    });
}
