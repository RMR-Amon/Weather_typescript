import { Route, Routes } from "react-router-dom"
import HomeLayout from "./layouts/HomeLayout"

const App = () => {
  return (
    <Routes>
      <Route>
        <Route path="/" element={<HomeLayout />}>
          
        </Route>
      </Route>
    </Routes>
  )
}

export default App