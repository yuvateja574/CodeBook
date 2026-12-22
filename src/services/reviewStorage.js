
const STORAGE_KEY = "codebook-ai-reviews-v1";

const MAX_REVIEWS = 30;

export function getReviews() {

    try {

        const reviews = JSON.parse(
            localStorage.getItem(STORAGE_KEY) || "[]"
        );

        return Array.isArray(reviews)
            ? reviews.filter(item =>
                item?.id &&
                typeof item.code === "string" &&
                typeof item.response === "string"
            )
            : [];

    } catch {

        return [];
    }
}

export function saveReview(review) {

    const updated = {

        ...review,

        id: review.id || crypto.randomUUID(),

        createdAt:
            review.createdAt ||
            new Date().toISOString()
    };

    const reviews = [

        updated,

        ...getReviews().filter(
            item => item.id !== updated.id
        )

    ].slice(0, MAX_REVIEWS);

    localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(reviews)
    );

    return reviews;
}

export function deleteReview(id) {

    const reviews = getReviews().filter(
        item => item.id !== id
    );

    localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(reviews)
    );

    return reviews;
}

export function clearReviews() {

    localStorage.removeItem(STORAGE_KEY);

    return [];
}
