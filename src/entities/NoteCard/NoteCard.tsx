import styles from './NoteCard.module.scss'

const NoteCard = () => {
  return (
    <li className={styles.noteCard}>
        <a href="#">
            <div className={styles.noteCardTitle}>Project ideas</div>
            <div className={styles.noteCardContent}>Explore a few simple ideas for my React portfolio. Start with a notes app.</div>
            <div className={styles.noteCardInfo}>
                <div className={styles.noteCardInfoItem}>WORK</div>
                <div className={styles.noteCardInfoItem}>Dec 2</div>
            </div>
        </a>
    </li>
  )
}

export default NoteCard