import { describe, expect, it, vi } from 'vitest';

import { DynamicRange, type LibraryViewSettings, MatchFilter } from 'types/library';

import { getJellyfinPlusQuery } from './items';

vi.mock('scripts/settings/userSettings', () => ({}));
vi.mock('components/layoutManager', () => ({ default: {} }));

describe('getJellyfinPlusQuery', () => {
    it.each([
        [ undefined, undefined ],
        [ MatchFilter.Matched, true ],
        [ MatchFilter.NotMatched, false ]
    ])('turns %s into %s', (match, isMatched) => {
        expect(getJellyfinPlusQuery({ Filters: { Match: match } } as LibraryViewSettings)).toEqual({ isMatched });
    });

    it('joins the dynamic ranges', () => {
        expect(getJellyfinPlusQuery({ Filters: { DynamicRanges: [ DynamicRange.HDR10Plus, DynamicRange.DolbyVision ] } } as LibraryViewSettings))
            .toEqual({ dynamicRanges: 'HDR10Plus,DolbyVision' });
    });

    it('asks for editions', () => {
        expect(getJellyfinPlusQuery({ Filters: { Edition: 'cut', HasEdition: true } } as LibraryViewSettings))
            .toEqual({ hasEdition: true, editionContains: 'cut' });
    });

    it('asks for items without an edition or studio', () => {
        expect(getJellyfinPlusQuery({ Filters: { HasEdition: false, HasStudio: false } } as LibraryViewSettings))
            .toEqual({ hasEdition: false, hasStudio: false });
    });

    it('asks for parts of tags, studios and the overview', () => {
        expect(getJellyfinPlusQuery({ Filters: { Overview: 'insel mord', Studio: 'warner', Tag: 'noir' } } as LibraryViewSettings))
            .toEqual({ overviewContains: 'insel mord', studioContains: 'warner', tagContains: 'noir' });
    });

    it('joins the resolutions', () => {
        expect(getJellyfinPlusQuery({ Filters: { Resolutions: [ 576, 1080 ] } } as LibraryViewSettings)).toEqual({ resolutions: '576,1080' });
    });

    it('asks for items with several versions', () => {
        expect(getJellyfinPlusQuery({ Filters: { HasMultipleVersions: true } } as LibraryViewSettings)).toEqual({ hasMultipleVersions: true });
    });
});
