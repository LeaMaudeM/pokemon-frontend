import "./App.css";
import Home from "./pages/Home";
import About from "./pages/About";
import Contact from "./pages/Contact";
import { Route, Routes } from "react-router-dom";
import MainLayout from "./layouts/MainLayout";

function App() {
  return (
    <Routes>
      <Route path="/" element={<MainLayout />}>
        <Route index element={<Home />} />
        <Route path="/about/:employee" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="*" element={<p>I am sorry, this is an invalid URL!</p>} />
      </Route>
    </Routes>
  );
}

export default App;
