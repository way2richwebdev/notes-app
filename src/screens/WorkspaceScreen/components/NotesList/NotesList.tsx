import NoteCard from '../../../../entities/NoteCard/NoteCard';
import styles from './NotesList.module.scss';

const NotesList = () => {
  return (
    <ul className={styles.notesList}>
        <NoteCard/>
        <NoteCard/>
        <NoteCard/>
        <NoteCard/>
        <NoteCard/>
        <NoteCard/>
    </ul>
  )
}

export default NotesList