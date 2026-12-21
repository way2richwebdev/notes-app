import styles from './NotesTags.module.scss';

const NotesTags = () => {
  return (
    <div className={styles.notesTags}>
        <div className={styles.notesTagsLabel}>TAGS</div>
        <ul className="notesTagsList">
            <li className={styles.notesTagsListItem}>
                Work
            </li>
            <li className={styles.notesTagsListItem}>
                Personal
            </li>
            <li className={styles.notesTagsListItem}>
                Learning
            </li>
        </ul>
    </div>
  )
}

export default NotesTags