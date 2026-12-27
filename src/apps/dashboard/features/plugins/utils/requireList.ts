/**
 * Makes sure that a response really is a list.
 * An empty or HTML body with status 200 arrives as a string. It must fail (and be retried) here, otherwise it is
 * stored in the persisted query cache and crashes the dashboard on every visit until the cache expires.
 */
export const requireList = <T>(data: T[]): T[] => {
    if (!Array.isArray(data)) {
        throw new TypeError(`Expected a list from the server, but got ${typeof data}`);
    }

    return data;
};
