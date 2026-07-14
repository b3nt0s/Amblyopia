import { Link } from 'react-router-dom';
import LazyHealthySign from '../components/LazyHealthy';
import Tile from '../components/Tile';
import games from '../assets/games.json';
import { hash_key } from '../utils/hash';

const GameTiles = () => {
  return (
    <section className='tiles'>
      <div style={{ width: '150px', height: 'auto', position: 'absolute', bottom: '1vh', right: '1vw', rotate: '-10deg'}}>
        <LazyHealthySign/>
      </div>
      <div>
        <h1>Pick a game to play!</h1>

        <div className="cards">
          {games.games.map((game) => (
            <Tile key={hash_key(game.title)} {...game} />
          ))}
        </div>
      </div>
    </section>
    
  );
};

export default GameTiles;
