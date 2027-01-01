export function isOnline() {
    return navigator.onLine;
}

export function getConnectionStatus() {
    return {
        online: navigator.onLine,
        status: navigator.onLine ? "Online" : "Offline",
        checkedAt: new Date().toISOString()
    };
}

export function subscribeToConnection(callback) {

    function update() {
        callback(getConnectionStatus());
    }

    window.addEventListener("online", update);
    window.addEventListener("offline", update);

    update();

    return () => {
        window.removeEventListener("online", update);
        window.removeEventListener("offline", update);
    };
}

export const offlineFeatures = [
    { name: "Programming Library", available: true },
    { name: "Code Examples", available: true },
    { name: "Personal Notes", available: true },
    { name: "Bookmarks", available: true },
    { name: "Global Search", available: true },
    { name: "Quiz and Practice", available: true },
    { name: "Learning Analytics", available: true },
    { name: "PDF Export", available: true },
    { name: "Study Assistant", available: false }
];
