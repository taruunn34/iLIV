
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import OurCreators from "./components/OurCreators.jsx";
import Navbar from "./components/Navbar.jsx";
import GetInTouch from "./components/GetInTouch.jsx";

createRoot(document.getElementById("root")).render(
  <BrowserRouter>
  <Navbar></Navbar>
  <Routes>
    <Route path="/" element={<App />}></Route>
    <Route path="/ourcreator" element={<OurCreators />}></Route>
    <Route path="/contact" element={<GetInTouch />}></Route>
  </Routes>
    
  </BrowserRouter>
);
