import React, { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './Tile.css'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faPlay, faMedal, faM } from '@fortawesome/free-solid-svg-icons';
import { supabase } from './SupabaseClient';
import { UserAuth } from '../context/AuthContext';



export const Tile = (props) => {
  const navigate = useNavigate();
  const [plays, setPlays] = useState(0);
  const [highScore, setViews] = useState(0); 
  const { title, icon, desc, uri, glasses_required } = props;
  
  // Profile variables
  const { session } = UserAuth();
  const user = session?.user;
  const [userInfo, setUserInfo] = useState(null);
  const [loading, setLoading] = useState(true);

        
  const onClick = (e) => {
    navigate(uri);
  };
  useEffect(() => {
    if(loading) {
      loadUserInfo();
    }
  })

  async function loadUserInfo() {
    if(user) {
      const { data, error: selectError } = await supabase
      .from('profile_stats')
      .select('*')
      .eq('id', user.id)
      .maybeSingle();
      if (selectError) {
        selectError(selectError.message);
      }
      else {
        setUserInfo(data);
      }
    }
    setLoading(false);
    return;
  }

  function GetPlayCount({ gameTitle, UserInfo}) {
    if (gameTitle == "PONG") {
      return (
        <p hidden = {loading || !user} className="card-plays">
        <FontAwesomeIcon icon={faPlay} />
        {UserInfo?.pong_pc}
        </p>
      )
    }
    if (gameTitle == "FIND SHAPE") {
      return (
        <p hidden = {loading || !user} className="card-plays">
        <FontAwesomeIcon icon={faPlay} />
        {UserInfo?.shape_pc}
        </p>
      )
    }
  }

  function GetHS({ gameTitle, UserInfo}) {
    if (gameTitle == "PONG") {
      return (
        <p hidden = {loading || !user} className="card-hs">
        <FontAwesomeIcon icon={faMedal} />
        {UserInfo?.pong_hs}
        </p>
      )
    }
    if (gameTitle == "FIND SHAPE") {
      return (
        <p hidden = {loading || !user} className="card-plays">
        <FontAwesomeIcon icon={faMedal} />
        {UserInfo?.shape_hs}
        </p>
      )
    }
  }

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
        <GetPlayCount
          gameTitle = {title}
          UserInfo = {userInfo}
        />
        
        <GetHS
          gameTitle={title}
          UserInfo={userInfo}
        />
      </span>
    </div>
  );
};


export default Tile;