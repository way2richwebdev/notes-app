import type { NotesNavigationType } from "../../types/NotesNavigationType";

type NotesNavigationDataItem = {label: string, withQuantity: boolean, tabValue: NotesNavigationType}

export const NotesNavigationData: NotesNavigationDataItem[] = [
    {label: 'All notes', withQuantity: true, tabValue: 'all'},
    {label: 'Favorites', withQuantity: true, tabValue: 'favorites'},
    {label: 'Archive', withQuantity: false, tabValue: 'archive'},
    {label: 'Trash', withQuantity: false, tabValue: 'trash'},
]