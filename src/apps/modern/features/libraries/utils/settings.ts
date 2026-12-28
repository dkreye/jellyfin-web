
import { ImageType } from '@jellyfin/sdk/lib/generated-client/models/image-type';
import { ItemSortBy } from '@jellyfin/sdk/lib/generated-client/models/item-sort-by';
import { SortOrder } from '@jellyfin/sdk/lib/generated-client/models/sort-order';

import { type ParentId, VideoBasicFilter, ViewMode, type LibraryViewSettings } from 'types/library';
import { LibraryTab } from 'types/libraryTab';

export const getDefaultSortBy = (viewType: LibraryTab): ItemSortBy[] => {
    if (viewType === LibraryTab.Episodes) {
        return [ItemSortBy.SeriesSortName];
    }

    return [ItemSortBy.SortName];
};

export const getDefaultLibraryViewSettings = (viewType: LibraryTab): LibraryViewSettings => {
    return {
        ShowTitle: true,
        ShowYear: true,
        ViewMode: viewType === LibraryTab.Songs ? ViewMode.ListView : ViewMode.GridView,
        ImageType: viewType === LibraryTab.Studios ? ImageType.Thumb : ImageType.Primary,
        CardLayout: false,
        SortBy: getDefaultSortBy(viewType),
        SortOrder: SortOrder.Ascending,
        StartIndex: 0
    };
};

/** Reads stored settings without the filters that no longer exist, as nobody could uncheck them. */
export const parseLibraryViewSettings = (viewType: LibraryTab, value: string): LibraryViewSettings => {
    const settings: LibraryViewSettings = JSON.parse(value);
    if (!settings.Filters) return settings;

    const { StudioIds, Tags, VideoBasicFilter: basicFilters, ...filters } = settings.Filters;
    const validBasicFilters = basicFilters?.filter(filter => Object.values(VideoBasicFilter).includes(filter));
    const hasLists = viewType === LibraryTab.Artists || viewType === LibraryTab.AlbumArtists;

    return {
        ...settings,
        Filters: {
            ...filters,
            ...(hasLists && { StudioIds, Tags }),
            VideoBasicFilter: validBasicFilters?.length ? validBasicFilters : undefined
        }
    };
};

export const getSettingsKey = (viewType: LibraryTab, parentId: ParentId) => {
    return `${viewType} - ${parentId}`;
};
