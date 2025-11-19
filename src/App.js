import logo from "./logo.svg";
import "./App.css";
import {BrowserRouter as Router,Routes,Route} from "react-router-dom";
import Header from "./Header";
import Home from "./Home";
import Appointment from "./Appointment";


function App(){
  return(
    <>
    <Router>
      <Routes>
        <Route path="/" element={<Header/>}>
          <Route index element={<Home/>}/>
          <Route path="/appointment" element={<Appointment/>}/>
        </Route>
      </Routes>

    </Router>
    </>
  )
}
export default App;
