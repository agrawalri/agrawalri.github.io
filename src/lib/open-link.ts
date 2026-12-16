/**
 * Opens a link from a button.
 * Email links ("mailto:...") copy the address to the clipboard AND try to open the
 * visitor's email app, so it still works for people who only use Gmail in a browser.
 */
export function openLink(url: string) {
    if (url.startsWith("mailto:")) {
        const address = url.replace(/^mailto:/, "");
        try {
            navigator.clipboard?.writeText(address);
        } catch {
            /* clipboard not available; ignore */
        }
        window.location.href = url;
        return;
    }
    window.open(url, "_blank", "noopener,noreferrer");
}
