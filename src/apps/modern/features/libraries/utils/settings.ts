
import { ImageType } from '@jellyfin/sdk/lib/generated-client/models/image-type';
import { ItemSortBy } from '@jellyfin/sdk/lib/generated-client/models/item-sort-by';
import { SortOrder } from '@jellyfin/sdk/lib/generated-client/models/sort-order';

import { type ParentId, ViewMode, type LibraryViewSettings } from 'types/library';
import { LibraryTab } from 'types/libraryTab';

export const getDefaultSortBy = (viewType: LibraryTab): ItemSortBy[] => {
    if (viewType === LibraryTab.Episodes) {
        return [ItemSortBy.SeriesSortName];
    }

    // XpertPlay: newest first, movies by date added and shows by their latest episode
    if (viewType === LibraryTab.Movies) {
        return [ItemSortBy.DateCreated, ItemSortBy.SortName];
    }

    if (viewType === LibraryTab.Series) {
        return [ItemSortBy.DateLastContentAdded, ItemSortBy.SortName];
    }

    return [ItemSortBy.SortName];
};

const getDefaultSortOrder = (viewType: LibraryTab): SortOrder =>
    viewType === LibraryTab.Movies || viewType === LibraryTab.Series ? SortOrder.Descending : SortOrder.Ascending;

export const getDefaultLibraryViewSettings = (viewType: LibraryTab): LibraryViewSettings => {
    return {
        ShowTitle: true,
        ShowYear: true,
        ViewMode: viewType === LibraryTab.Songs ? ViewMode.ListView : ViewMode.GridView,
        ImageType: viewType === LibraryTab.Studios ? ImageType.Thumb : ImageType.Primary,
        CardLayout: false,
        SortBy: getDefaultSortBy(viewType),
        SortOrder: getDefaultSortOrder(viewType),
        StartIndex: 0
    };
};

export const getSettingsKey = (viewType: LibraryTab, parentId: ParentId) => {
    return `${viewType} - ${parentId}`;
};
