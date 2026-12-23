import styles from './NotesNavigation.module.scss'
import type { NotesNavigationType } from '../../../types/NotesNavigationType'
import { NotesNavigationData } from '../../../data/NotesNavigationData/NotesNavigationData'

type NotesNavigation = {
  notesActiveNavigationTab: NotesNavigationType;
  setNotesActiveNavigationTab: (tab: NotesNavigationType) => void;
}

const NotesNavigation = ({ notesActiveNavigationTab, setNotesActiveNavigationTab }: NotesNavigation) => {
  return (
    <div className={styles.notesNavigation}>
        <ul className="notesNavigationList">
            {NotesNavigationData.map((el) => (
                <li key={el.tabValue} onClick={() => setNotesActiveNavigationTab(el.tabValue)} className={notesActiveNavigationTab === el.tabValue ? styles.notesNavigationListItemActive : styles.notesNavigationListItem}>
                    <div className="notesNavigationListItemLabel">{el.label}</div>
                    {el.withQuantity && <div className={styles.notesNavigationListItemQuantity}>6</div>}
                </li>
            ))}
        </ul>
    </div>
  )
}

export default NotesNavigation