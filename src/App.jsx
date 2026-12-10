import React from 'react'
import { HashRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import TravauxMembers from "./pages/TravauxMembers";
import Flashback from "./pages/flashback/Flashback";
import Flashback2025 from "./pages/flashback/Flashback2025";
import News from "./pages/News";
import About from "./pages/About";
import Discord from "./pages/Discord";
import FlashbackGen2025 from "./pages/flashback/FlashbackGen2025"
import FlashbackPerso2025 from "./pages/flashback/FlashbackPerso2025"
import FlashbackInfo from "./pages/flashback/FlashbackInfo"
import TravauxFlashback from "./pages/flashback/TravauxFlashback"
import Awards from "./pages/awards/Awards"
import Awards2026 from "./pages/awards/Awards2026"


function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home/>}/>
        <Route path="/TravauxMembers" element={<TravauxMembers/>}/>
        <Route path="/Flashback" element={<Flashback/>}/>
        <Route path="/Flashback2025" element={<Flashback2025/>}/>
        <Route path="/News" element={<News/>}/>
        <Route path="/About" element={<About/>}/>
        <Route path="/Discord" element={<Discord/>}/>
        <Route path="/FlashbackGen2025" element={<FlashbackGen2025/>}/>
        <Route path="/FlashbackPerso2025" element={<FlashbackPerso2025/>}/>
        <Route path="/FlashbackInfo" element={<FlashbackInfo/>}/>
        <Route path="/TravauxFlashback" element={<TravauxFlashback/>}/>
        <Route path="/Awards" element={<Awards/>}/>
        <Route path="/Awards2026" element={<Awards2026/>}/>
      </Routes>
    </Router>
  );
}

export default App;
