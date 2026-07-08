import { Routes, Route } from 'react-router-dom';
import './App.css'

import { AuthProvider } from './context/AuthContext';
import Header from './components/Header';

import Front from './pages/Front';
import GameTiles from './pages/GameTiles';
import Login from './pages/Login';
import Signup from './pages/Signup';
import NotFound from './pages/NotFound';
import PongGame from './pages/PongGame';

function App() {
  return (
    <AuthProvider>
      <Header />
      <Routes>
        <Route path="/" element={<Front />} />
        <Route path="/games" element={<GameTiles />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/pong" element={<PongGame />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </AuthProvider>
  )
}

export default App
