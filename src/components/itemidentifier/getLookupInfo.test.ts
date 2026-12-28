import type { BaseItemKind } from '@jellyfin/sdk/lib/generated-client/models/base-item-kind';
import { describe, expect, it } from 'vitest';

import { getLookupInfo } from './getLookupInfo';

describe('getLookupInfo', () => {
    it.each([
        [ '/media/Alien (1979)/Alien (1979).mkv', 'Alien', 1979 ],
        [ '/media/Alien (1979)/Alien (1979) {edition-Director\'s Cut}.mkv', 'Alien', 1979 ],
        [ '/media/Alien {edition-Kinofassung} (1979) [1080p].mkv', 'Alien', 1979 ],
        [ '/media/Alien (1979) - Remastered.mkv', 'Alien', 1979 ],
        [ 'D:\\Filme\\Alien (1979).mkv', 'Alien', 1979 ],
        [ '/media/2012 (2009).mkv', '2012', 2009 ],
        [ '/media/Blade Runner 2049 (2017).mkv', 'Blade Runner 2049', 2017 ],
        [ '/media/Wonder.Woman.1984.2020.1080p.mkv', 'Wonder Woman 1984', 2020 ],
        [ '/media/Wonder Woman 1984.mkv', 'Wonder Woman 1984', undefined ],
        [ '/media/2001 A Space Odyssey.mkv', '2001 A Space Odyssey', undefined ],
        [ '/media/Dr. Seltsam (1964)', 'Dr. Seltsam', 1964 ],
        [ '/media/[REC] (2007).mkv', '[REC]', 2007 ],
        [ '/media/Ohne Jahr.mkv', 'Ohne Jahr', undefined ]
    ])('reads the movie %s', (path, name, year) => {
        expect(getLookupInfo({ Type: 'Movie', Path: path, Name: 'Falsch', ProductionYear: 1900 })).toEqual({ name, year });
    });

    it('reads the folder of a series', () => {
        expect(getLookupInfo({ Type: 'Series', Path: '/media/S.W.A.T. (2017)/', Name: 'Falsch' })).toEqual({ name: 'S.W.A.T.', year: 2017 });
    });

    it.each<BaseItemKind>([ 'BoxSet', 'Person', 'MusicAlbum', 'MusicArtist' ])('uses the current name of a %s', type => {
        expect(getLookupInfo({ Type: type, Path: '/config/data/Name [boxset]', Name: 'Name' })).toEqual({ name: 'Name', year: undefined });
    });

    it('uses the current name without a path', () => {
        expect(getLookupInfo({ Type: 'Movie', Name: 'Alien', ProductionYear: 1979 })).toEqual({ name: 'Alien', year: 1979 });
    });
});
