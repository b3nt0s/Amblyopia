import { Routes, Route } from 'react-router-dom';
import './App.css'

import Front from './pages/Front'; 
import GameTiles from './pages/GameTiles'; 
import NotFound from './pages/NotFound';
import Pong from './pages/Pong';


function App() {
  return (
    <Routes>
      <Route path="/" element={<Front />} />
      <Route path="/games" element={<GameTiles />} />
      <Route path="/pong" element={<Pong />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  )
}

export default App
