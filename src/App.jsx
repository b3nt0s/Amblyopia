import { Routes, Route } from 'react-router-dom';
import './App.css'

import { AuthProvider } from './context/AuthContext';
import Header from './components/Header';

import Front from './pages/Front';
import GameTiles from './pages/GameTiles';
import Signin from './pages/Signin';
import Signup from './pages/Signup';
import NotFound from './pages/NotFound';
import PongGame from './pages/PongGame';
import Profile from './pages/Profile';
import FindPatternGame from './pages/FindPatternGame';

function App() {
  return (
    <AuthProvider>
      <Header />
      <Routes>
        <Route path="/" element={<Front />} />
        <Route path="/games" element={<GameTiles />} />
        <Route path="/signin" element={<Signin />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/pong" element={<PongGame />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/findshape" element={<FindPatternGame />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </AuthProvider>
  )
}

export default App
