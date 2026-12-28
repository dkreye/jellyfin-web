import type { ItemFilter } from '@jellyfin/sdk/lib/generated-client/models/item-filter';
import type { VideoType } from '@jellyfin/sdk/lib/generated-client/models/video-type';
import type { SortOrder } from '@jellyfin/sdk/lib/generated-client/models/sort-order';
import type { SeriesStatus } from '@jellyfin/sdk/lib/generated-client/models/series-status';
import type { ImageType } from '@jellyfin/sdk/lib/generated-client';
import { ItemSortBy } from '@jellyfin/sdk/lib/generated-client/models/item-sort-by';

export type ParentId = string | null | undefined;

export interface LibraryViewProps {
    parentId: ParentId;
}

export enum FeatureFilters {
    HasSubtitles = 'HasSubtitles',
    HasTrailer = 'HasTrailer',
    HasSpecialFeature = 'HasSpecialFeature',
    HasThemeSong = 'HasThemeSong',
    HasThemeVideo = 'HasThemeVideo'
}

export enum EpisodeFilter {
    ParentIndexNumber = 'ParentIndexNumber',
    IsMissing = 'IsMissing',
    IsUnaired = 'IsUnaired'
}

export enum VideoBasicFilter {
    Is3D = 'Is3D'
}

export enum DynamicRange {
    SDR = 'SDR',
    HDR10 = 'HDR10',
    HDR10Plus = 'HDR10Plus',
    HLG = 'HLG',
    DolbyVision = 'DolbyVision'
}

export enum MatchFilter {
    Matched = 'Matched',
    NotMatched = 'NotMatched'
}

/** Each one is a part of a name, or words for the overview. */
export interface TextFilters {
    Edition?: string;
    Overview?: string;
    Studio?: string;
    Tag?: string;
}

/** Whether the items have one, or none. */
export interface PresenceFilters {
    HasEdition?: boolean;
    HasStudio?: boolean;
}

export interface Filters extends PresenceFilters, TextFilters {
    Features?: FeatureFilters[];
    Genres?: string[];
    HasMultipleVersions?: boolean;
    Match?: MatchFilter;
    OfficialRatings?: string[];
    EpisodeFilter?: EpisodeFilter[];
    Status?: ItemFilter[];
    EpisodesStatus?: string[];
    /** Each one reaches up to the next, the lowest includes everything smaller. */
    Resolutions?: number[];
    SeriesStatus?: SeriesStatus[];
    /** Only for artists, everything else has the text. */
    StudioIds?: string[];
    /** Only for artists, everything else has the text. */
    Tags?: string[];
    DynamicRanges?: DynamicRange[];
    VideoBasicFilter?: VideoBasicFilter[];
    VideoTypes?: VideoType[];
    Years?: number[];
    AudioLanguages?: string[];
    SubtitleLanguages?: string[];
}

export enum ViewMode {
    GridView = 'grid',
    ListView = 'list'
}

export interface LibraryViewSettings {
    SortBy: ItemSortBy[];
    SortOrder: SortOrder;
    StartIndex: number;
    CardLayout: boolean;
    ImageType: ImageType;
    ViewMode: ViewMode;
    ShowTitle: boolean;
    ShowYear?: boolean;
    Filters?: Filters;
    Alphabet?: string | null;
}
