import type { NotesNavigationType } from '../types/NotesNavigationType'
import styles from './Layout.module.scss'
import Sidebar from "./Sidebar/Sidebar"

type Layout = {
  children: React.ReactNode
  notesActiveNavigationTab: NotesNavigationType;
  setNotesActiveNavigationTab: React.Dispatch<React.SetStateAction<NotesNavigationType>>;
}

const Layout = ({children, notesActiveNavigationTab, setNotesActiveNavigationTab}: Layout) => {
  return (
    <div className={styles.layout}>
      <Sidebar notesActiveNavigationTab={notesActiveNavigationTab} setNotesActiveNavigationTab={setNotesActiveNavigationTab}/>
      {children}
    </div>
  )
}

export default Layout