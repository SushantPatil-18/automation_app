import { BrowserRouter, Routes, Route } from "react-router-dom";
import CreateWorkFlow from "./component/CreateWorkFlow"

function App() {
  return (
   <div>
    <BrowserRouter>
      <Routes>
        <Route path="/create-work" element={<CreateWorkFlow/>} />
      </Routes>
    </BrowserRouter>
   </div>
  )
}

export default App
