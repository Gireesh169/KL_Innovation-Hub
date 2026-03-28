import { BrowserRouter, Routes, Route } from "react-router-dom";
import SignUp from "./Pages/SignUpLogin/SignUp"
import Login from "./Pages/SignUpLogin/Login";
import Dashboard from "./Pages/SignUpLogin/Dashboard";
function App() {

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<SignUp/>}/>
        <Route path="/Signup" element={<SignUp/>}/>
        <Route path="/login" element={<Login/>} />
        <Route path="/dashboard" element={<Dashboard/>} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
