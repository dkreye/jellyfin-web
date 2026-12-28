import { describe, expect, it } from 'vitest';

import { LibraryTab } from 'types/libraryTab';

import { parseLibraryViewSettings } from './settings';

describe('parseLibraryViewSettings', () => {
    it.each([
        [ { StartIndex: 0 }, { StartIndex: 0 } ],
        [ { Filters: { VideoBasicFilter: [ 'IsHD' ], Years: [ 2000 ] } }, { Filters: { Years: [ 2000 ] } } ],
        [ { Filters: { VideoBasicFilter: [ 'Is4K', 'Is3D' ] } }, { Filters: { VideoBasicFilter: [ 'Is3D' ] } } ],
        [ { Filters: { StudioIds: [ '1' ], Tags: [ 'a' ], Tag: 'b' } }, { Filters: { Tag: 'b' } } ]
    ])('turns %j into %j', (stored, expected) => {
        expect(parseLibraryViewSettings(LibraryTab.Movies, JSON.stringify(stored))).toEqual(expected);
    });

    it('keeps the lists of artists', () => {
        const stored = { Filters: { StudioIds: [ '1' ], Tags: [ 'a' ] } };
        expect(parseLibraryViewSettings(LibraryTab.Artists, JSON.stringify(stored))).toEqual(stored);
    });
});
