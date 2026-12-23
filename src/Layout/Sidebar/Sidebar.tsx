import AddNoteButton from "./AddNoteButton/AddNoteButton";
import LocationLabel from "./LocationLabel/LocationLabel";
import NotesNavigation from "./NotesNavigation/NotesNavigation";
import Logo from "./Logo/Logo";
import styles from './Sidebar.module.scss';
import NotesTags from "./NotesTags/NotesTags";
import type { NotesNavigationType } from "../../types/NotesNavigationType";

type Sidebar = {
  notesActiveNavigationTab: NotesNavigationType;
  setNotesActiveNavigationTab: React.Dispatch<React.SetStateAction<NotesNavigationType>>;
}

const Sidebar = ({ notesActiveNavigationTab, setNotesActiveNavigationTab }: Sidebar) => {
  return (
    <div className={styles.sidebar}>
      <Logo/>
      <div className="sidebarMain">
        <LocationLabel label="YOUR WORKSPACE"/>
        <AddNoteButton/>
        <NotesNavigation notesActiveNavigationTab={notesActiveNavigationTab} setNotesActiveNavigationTab={setNotesActiveNavigationTab}/>
        <NotesTags/>
      </div>
    </div>
  )
}

export default Sidebar