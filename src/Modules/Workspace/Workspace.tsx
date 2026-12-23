import { useState } from "react"
import Layout from "../../Layout/Layout"
import WorkspaceScreen from "../../screens/WorkspaceScreen/WorkspaceScreen"
import type { NotesNavigationType } from "../../types/NotesNavigationType";

const Workspace = () => {

    const [notesActiveNavigationTab, setNotesActiveNavigationTab] = useState<NotesNavigationType>('all');

  return (
    <Layout notesActiveNavigationTab={notesActiveNavigationTab} setNotesActiveNavigationTab={setNotesActiveNavigationTab}>
        <div className="screenWrapper">
            <div className="container">
                <div className="screenContent">
                    <WorkspaceScreen notesActiveNavigationTab={notesActiveNavigationTab}/>
                </div>
            </div>
        </div>
    </Layout>
  )
}

export default Workspace