import { Link } from 'react-router-dom';
import LazyHealthySign from '../components/LazyHealthy';

const GameTiles = () => {
  return (
    <section className='tiles'>
      <div style={{ width: '150px', height: 'auto', position: 'absolute', bottom: '1vh', right: '1vw', rotate: '-10deg'}}>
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
    <Link to="/pong">
        <button
	  type="button"
	  className="counter"
        >
          Pong
	</button>
    </Link> 
    
    </section>
    
  );
};

export default GameTiles;
