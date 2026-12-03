import AddNoteButton from "./AddNoteButton/AddNoteButton";
import LocationLabel from "./LocationLabel/LocationLabel";
import Logo from "./Logo/Logo";
import styles from './Sidebar.module.scss';

const Sidebar = () => {
  return (
    <div className={styles.sidebar}>
      <Logo/>
      <div className="sidebarMain">
        <LocationLabel label="Your workspace"/>
        <AddNoteButton/>
      </div>
    </div>
  )
}

export default Sidebar