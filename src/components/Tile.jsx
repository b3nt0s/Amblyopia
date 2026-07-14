import React, { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import './Tile.css'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faThumbsUp, faEye } from '@fortawesome/free-solid-svg-icons';


export const Tile = (props) => {
  const navigate = useNavigate();
  const [likes, addLike] = useState(0);
  const [views, setViews] = useState(0);
  const { title, icon, desc, uri, glasses_required } = props;

        
  const onClick = (e) => {
    setViews(views + 1);
    navigate(uri);
  };

  return ( // TODO: add glasses required sign
    <div className="card" data-testid="card" >
        <div className='card-click-holder' onClick={(e) => onClick(e)}>
            <img className="card-icon" src={icon} alt={`${title}-image`} />
            <h4 className="card-title">{title}</h4>
            <p role="definition" className="card-desc">
                {`(${desc})`}
            </p>
        </div>
      <span>
        <p
          className="card-likes"
          data-testid="card-likes"
          onClick={() => addLike(likes + 1)}
        >
          <FontAwesomeIcon icon={faThumbsUp} />
          {likes}
        </p>
        <p className="card-views">
          <FontAwesomeIcon icon={faEye} />
          {views}
        </p>
      </span>
    </div>
  );
};


export default Tile;