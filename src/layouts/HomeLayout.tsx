import { Outlet } from "react-router-dom"
import Nav from "../components/Nav"

const HomeLayout = () => {
  return (
    <div className="Layout">
      <Nav />
      <Outlet />
    </div>
  )
}

export default HomeLayout