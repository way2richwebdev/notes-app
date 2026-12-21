import AddNoteButton from "./AddNoteButton/AddNoteButton";
import LocationLabel from "./LocationLabel/LocationLabel";
import NotesNavigation from "./NotesNavigation/NotesNavigation";
import Logo from "./Logo/Logo";
import styles from './Sidebar.module.scss';

const Sidebar = () => {
  return (
    <div className={styles.sidebar}>
      <Logo/>
      <div className="sidebarMain">
        <LocationLabel label="Your workspace"/>
        <AddNoteButton/>
        <NotesNavigation/>
      </div>
    </div>
  )
}

export default Sidebar