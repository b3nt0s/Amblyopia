import { Link } from 'react-router-dom';
import LazyHealthySign from '../components/LazyHealthy';

const GameTiles = () => {
  return (
    <section id='center'>
      <div style={{ width: '15vw', height: 'auto', position: 'absolute', bottom: '10px', right: '10px', rotate: '-10deg'}}>
        <LazyHealthySign/>
      </div>
      <div>
      <h1>Pick a game to play!</h1>
      <Link to="/">
        <button
          type="button"
          className="counter"
        >
          Main Page
        </button>
      </Link>
    </div>
    
    </section>
    
  );
};

export default GameTiles;