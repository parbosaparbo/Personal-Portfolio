import { BrowserRouter, Route, Routes } from "react-router-dom"
import Host from "./Main-solo-page/Host"


function App() {

  return (
    <BrowserRouter>
    <Routes>
      <Route path="/" element={<Host />} />
    </Routes>
    </BrowserRouter>
  )
}

export default App
