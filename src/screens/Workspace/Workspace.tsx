import styles from './Workspace.module.scss'
import Breadcrumbs from "../../shared/Breadcrumbs/Breadcrumbs"
import ScreenTitle from '../../shared/ScreenTitle/ScreenTitle'
import ScreenDescription from '../../shared/ScreenDescription/ScreenDescription'
import NotesList from './components/NotesList/NotesList'

const Workspace = () => {
  return (
    <div className="screenWrapper">
      <div className="container">
        <div className="screenContent">
          <div className="workspaceHeader">
            <Breadcrumbs/>
          </div>
          <ScreenTitle title='All notes'/>
          <ScreenDescription description='A little space for everything on your mind.'/>
          <NotesList/>
        </div>
      </div>
    </div>
  )
}

export default Workspace