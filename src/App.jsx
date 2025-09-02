//rfce , rfc, rafce, rafc
import { BrowserRouter, Route, Routes } from "react-router-dom"
import Home from "./screens/Home.jsx"
import About from "./screens/About.jsx"
import Contact from "./screens/Contact.jsx"
import Register from "./screens/Register.jsx"
import Gallery from "./screens/Gallery.jsx"

const App = () => {
  return (
    <>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/user/register" element={<Register />} />
        <Route path="/sau/iot/gallery" element={<Gallery />} />
      </Routes>
    </BrowserRouter>
      
    </>
  )
}

export default App

