export function reportClientError(name) {
    try {
        window.gtag?.('event', name, { event_category: 'Error' });
    } catch {
        // An unavailable tracker should leave the game running.
    }
}

export function installClientErrorTracking() {
    window.addEventListener('error', () => reportClientError('JS Error'));
    window.addEventListener('unhandledrejection', () => reportClientError('Unhandled Rejection'));
}
