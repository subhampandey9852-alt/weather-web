

import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import { Routes,Route,Navigate } from "react-router-dom";

function App() {

 

  


  return(
    <>
    
     <Routes>
      <Route path="/" element={<Navigate to="/login" />} />
      <Route path="/Login" element={<Login />} />
      <Route path="/Dashboard" element={<Dashboard />} />
    </Routes>
    </>
  )

}
export default App