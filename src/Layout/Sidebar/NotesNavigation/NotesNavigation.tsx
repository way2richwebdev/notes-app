import styles from './NotesNavigation.module.scss'
import type { NotesNavigationType } from '../../../types/NotesNavigationType'

type NotesNavigation = {
  notesActiveNavigationTab: NotesNavigationType;
  setNotesActiveNavigationTab: React.Dispatch<React.SetStateAction<NotesNavigationType>>;
}

type NotesNavigationDataItem = {label: string, withQuantity: boolean, tabValue: NotesNavigationType}

const NotesNavigationData: NotesNavigationDataItem[] = [
    {label: 'All notes', withQuantity: true, tabValue: 'all'},
    {label: 'Favorites', withQuantity: true, tabValue: 'favorites'},
    {label: 'Archive', withQuantity: false, tabValue: 'archive'},
    {label: 'Trash', withQuantity: false, tabValue: 'trash'},
]

const NotesNavigation = ({ notesActiveNavigationTab, setNotesActiveNavigationTab }: NotesNavigation) => {

    const onChangeNavigationTabHandler = (tab: NotesNavigationType) => {
        return setNotesActiveNavigationTab(tab)
    };

  return (
    <div className={styles.notesNavigation}>
        <ul className="notesNavigationList">
            {NotesNavigationData.map((el) => (
                <li onClick={() => onChangeNavigationTabHandler(el.tabValue)} className={notesActiveNavigationTab === el.tabValue ? styles.notesNavigationListItemActive : styles.notesNavigationListItem}>
                    <div className="notesNavigationListItemLabel">{el.label}</div>
                    {el.withQuantity && <div className={styles.notesNavigationListItemQuantity}>6</div>}
                </li>
            ))}
        </ul>
    </div>
  )
}

export default NotesNavigation