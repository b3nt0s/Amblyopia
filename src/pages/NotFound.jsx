import { useNavigate } from 'react-router-dom';
import Bear from '../components/Bear';

const NotFound = () => {
  const navigate = useNavigate();

  return (
    <div>
      <br/>
      <br/>
      <h1>Page Not Found!</h1>
      <button
            type="button"
            className="counter"
            onClick={() => navigate('/')}
      >
            Main Page
      </button>
      <br/>
      <br/>
      <br/>
      <Bear size="30vw"/>
    </div>
  );
};

export default NotFound;
