import globalize from 'lib/globalize';

/**
 * Gets the text to show for a failed request: the reason the server gives for a conflict, otherwise a general one.
 * @param error What the request was rejected with.
 * @returns The text.
 */
export async function getErrorMessage(error: unknown): Promise<string> {
    if (error instanceof Response && error.status === 409) {
        try {
            const text = await error.clone().text();
            const message = text.startsWith('"') ? JSON.parse(text) : text;
            if (message) return message;
        } catch (err) {
            console.error('[errorMessage] failed to read the response', err);
        }
    }

    return globalize.translate('ErrorDefault');
}
