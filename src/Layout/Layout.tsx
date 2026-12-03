import Sidebar from "./Sidebar/Sidebar"

type Layout = {
  children: React.ReactNode
}

const Layout = ({children}: Layout) => {
  return (
    <div className="layout">
      <Sidebar/>
      {children}
    </div>
  )
}

export default Layout