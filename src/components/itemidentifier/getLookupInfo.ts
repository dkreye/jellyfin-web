import type { BaseItemDto } from '@jellyfin/sdk/lib/generated-client/models/base-item-dto';

export interface LookupInfo {
    name: string;
    year?: number;
}

/** Items named after a file or folder of the user; the others have a path made by the server, if any. */
const TYPES_WITH_OWN_PATH = [ 'Movie', 'Trailer', 'Series', 'Book', 'MusicVideo' ];

const FILE_EXTENSION = /\.[a-z0-9]{2,5}$/i;
/** Additions like {edition-Director's Cut} or [1080p]. */
const ADDITION = /\{[^{}]*\}|\[[^[\]]*\]/g;
/** Title (2001) ... */
const YEAR_IN_PARENTHESES = /^(.*\S)\s*\(((?:18|19|20)\d{2})\)/;
/** Title 2001 1080p ..., but not Title 2001, where the number may be a part of the title. */
const YEAR_WITH_MORE = /^(.*\S)\s+((?:19|20)\d{2})\s+\S/;

function parsePath(path: string): LookupInfo {
    let name = (path.split(/[\\/]/).filter(Boolean).pop() ?? '').replace(FILE_EXTENSION, '');

    // A name that starts with a bracket, like [REC], keeps it
    name = name.replace(ADDITION, (match, offset) => (offset ? ' ' : match)).replace(/\s+/g, ' ').trim();

    if (!name.includes(' ')) {
        name = name.replace(/[._]+/g, ' ').trim();
    }

    const match = YEAR_IN_PARENTHESES.exec(name) ?? YEAR_WITH_MORE.exec(name);
    return match ? { name: match[1], year: parseInt(match[2], 10) } : { name };
}

/**
 * Gets the terms to start the search with: those of the file or folder, since the current title is wrong if the
 * item was identified wrongly, or else the current ones.
 */
export function getLookupInfo(item: BaseItemDto): LookupInfo {
    if (item.Path && item.Type && TYPES_WITH_OWN_PATH.includes(item.Type)) {
        const info = parsePath(item.Path);
        if (info.name) {
            return info;
        }
    }

    return { name: item.Name ?? '', year: item.ProductionYear ?? undefined };
}
