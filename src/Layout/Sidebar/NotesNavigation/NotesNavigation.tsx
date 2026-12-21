import styles from './NotesNavigation.module.scss'

const NotesNavigation = () => {
  return (
    <div className={styles.notesNavigation}>
        <ul className="notesNavigationList">
            <li className={styles.notesNavigationListItemActive}>
                <div className="notesNavigationListItemLabel">All notes</div>
                <div className={styles.notesNavigationListItemQuantity}>6</div>
            </li>
            <li className={styles.notesNavigationListItem}>
                <div className="notesNavigationListItemLabel">Favorites</div>
                <div className={styles.notesNavigationListItemQuantity}>2</div>
            </li>
            <li className={styles.notesNavigationListItem}>
                <div className="notesNavigationListItemLabel">Archive</div>
            </li>
            <li className={styles.notesNavigationListItem}>
                <div className="notesNavigationListItemLabel">Trash</div>
            </li>
        </ul>
    </div>
  )
}

export default NotesNavigation