import styles from './AddNoteButton.module.scss';

const AddNoteButton = () => {
  return (
    <div className={styles.addNoteButtonWrapper}>
      <button className='button'>+ New note</button>
    </div>
  )
}

export default AddNoteButton