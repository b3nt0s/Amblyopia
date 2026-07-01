import { Link } from 'react-router-dom';

const GameTiles = () => {
  return (
    <div id='center'>
      <h1>Peek a game to play!</h1>
      <Link to="/">
        <button
          type="button"
          className="counter"
        >
          Main Page
        </button>
      </Link>
    </div>
  );
};

export default GameTiles;