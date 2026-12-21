import styles from './Workspace.module.scss'
import Breadcrumbs from "../../shared/Breadcrumbs/Breadcrumbs"
import ScreenTitle from '../../shared/ScreenTitle/ScreenTitle'

const Workspace = () => {
  return (
    <div className="screenWrapper">
      <div className="container">
        <div className="screenContent">
          <div className="workspaceHeader">
            <Breadcrumbs/>
          </div>
          <ScreenTitle title='All notes'/>
        </div>
      </div>
    </div>
  )
}

export default Workspace