import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import Navbar from "./components/Navbar.jsx";
import Avatars3 from "./components/Avatars3.jsx";
import Avatars2 from "./components/Avatars2.jsx";
import Avatars1 from "./components/Avatars1.jsx";
import Avatars4 from "./components/Avatars4.jsx";
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Avatars1 />} />
        <Route path="/Avatars2" element={<Avatars2 />} />
        <Route path="/Avatars3" element={<Avatars3 />} />
        <Route path="/Avatars4" element={<Avatars4 />} />
      </Routes>
    </Router>
    </>
  );
}

export default App;
