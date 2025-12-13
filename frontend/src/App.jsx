import Header from "./components/Header";
import Footer from "./pages/Footer";
import Home from "./pages/Home"; 
import About from "./pages/About";
import Contact from "./pages/Contact";
import Service from "./pages/Service";
import UseState from "./Hooks/UseState";  
import UseEffect from "./Hooks/UseEffect";
import Navbar from "./components/Navbar";
import { Routes,Route } from "react-router-dom";
  
const App=()=>{
  return (
    <>
      <Navbar/>
      <Routes>
        <Route path="/home" element={<Home name="dhanya" dept="IT"/>}/>
        <Route path="/about" element={<About/>}/>
        <Route path="/contact" element={<Contact/>}/>
        <Route path="/service" element={<Service/>}/>
        <Route path="/usestate" element={<UseState/>}/>
        <Route path="/useeffect" element={<UseEffect/>}/>
      </Routes>
      <Header/>
      <Footer/>
      
    </>
    
  )
}
export default App;