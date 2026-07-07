import { Routes, Route } from 'react-router-dom';
import './App.css'

import Front from './pages/Front'; 
import GameTiles from './pages/GameTiles'; 
import NotFound from './pages/NotFound';
import PongGame from './pages/PongGame';


function App() {
  return (
    <Routes>
      <Route path="/" element={<Front />} />
      <Route path="/games" element={<GameTiles />} />
      <Route path="/pong" element={<PongGame />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  )
}

export default App
