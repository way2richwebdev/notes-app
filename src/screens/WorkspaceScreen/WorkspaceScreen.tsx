import Breadcrumbs from "../../shared/Breadcrumbs/Breadcrumbs"
import ScreenTitle from '../../shared/ScreenTitle/ScreenTitle'
import ScreenDescription from '../../shared/ScreenDescription/ScreenDescription'
import NotesList from './components/NotesList/NotesList'
import type { NotesNavigationType } from "../../types/NotesNavigationType"
import { NotesNavigationData } from "../../data/NotesNavigationData/NotesNavigationData"

type WorkspaceScreen = {
  notesActiveNavigationTab: NotesNavigationType;
}

const WorkspaceScreen = ({ notesActiveNavigationTab }: WorkspaceScreen) => {

  const activeTab = NotesNavigationData.find((el) => el.tabValue === notesActiveNavigationTab)?.label || 'Your notes'

  return (
    <div className="screenWrapper">
      <div className="container">
        <div className="screenContent">
          <div className="workspaceHeader">
            <Breadcrumbs breadcrumbs={['Workspace', activeTab]}/>
          </div>
          <ScreenTitle title={activeTab}/>
          <ScreenDescription description='A little space for everything on your mind.'/>
          <NotesList/>
        </div>
      </div>
    </div>
  )
}

export default WorkspaceScreen