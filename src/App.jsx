import { Routes, Route } from 'react-router-dom';
import './App.css'
import Header from './components/Header';
import { AuthContextProvider } from './context/AuthContext';

import Front from './pages/Front';
import GameTiles from './pages/GameTiles';
import Signup from './pages/Signup';
import Signin from './pages/Signin';
import NotFound from './pages/NotFound';
import PongGame from './pages/PongGame';
import Profile from './pages/Profile';
import FindPatternGame from './pages/FindPatternGame';

function App() {
  return (
    <>
      <Header />
        <Routes>
          <Route path="/" element={<Front />} />
          <Route path="/games" element={<GameTiles />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/signin" element={<Signin />} />
          <Route path="/pong" element={<PongGame />} />
          <Route path="/profile" element={<Profile />} />
          <Route path='/findshape' element={<FindPatternGame />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
    </>
  )
}

export default App
