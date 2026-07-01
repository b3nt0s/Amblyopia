import { useNavigate } from 'react-router-dom';

const NotFound = () => {
  const navigate = useNavigate();

  return (
    <div id="center">
      <h1>404</h1>
      <p>Page Not Found!</p>
      <br/>
      <button
            type="button"
            className="counter"
            onClick={() => navigate('/')}
      >
            Main Page
      </button>
    </div>
  );
};

export default NotFound;
