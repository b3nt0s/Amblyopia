import React, { useEffect, useRef, useState } from "react";
import useTheme from "../utils/useTheme";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPause } from '@fortawesome/free-solid-svg-icons';
import { supabase } from "../components/SupabaseClient";
import { UserAuth } from "../context/AuthContext";
import "./PongGame.css"



const PongGame = () => {
  const canvasRef = useRef(null);
  const [score, setScore] = useState({ player: 0, computer: 0 });
  const [gameStarted, setGameStarted] = useState(false);
  const [gameOver, setGameOver] = useState(false);
  const [winner, setWinner] = useState("");
  const theme = useTheme();
  
  // Profile variables
  const { session } = UserAuth();
  const user = session?.user;
  const [userInfo, setUserInfo] = useState(null);
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(true);
  const [error, setError] = useState(null);
  const [prevHS, setPrevHS] = useState(0);

  async function loadUserStats() {
    if(user) {
        const { data, error: selectError } = await supabase
        .from('profile_stats')
        .select('*')
        .eq('id', user.id)
        .maybeSingle();
        if (selectError) {
          setError(selectError.message);
        }
        else {
          setUserInfo(data);
          setPrevHS(data.pong_hs);
        }
    } 
    setLoading(false);
    return;
  };

  async function updateUserStats(userScore) {
    if(user) {
      const nextCount = (Number(userInfo.pong_pc) || 0) + 1;
      const nextHS = userScore > (Number(userInfo.pong_hs) || 0) ? userScore : (Number(userInfo.pong_hs) || 0);
      const nextAVG = Math.round((Number(userInfo.pong_avg)*Number(userInfo.pong_pc) + userScore)/nextCount);
      const { data , error: updateError } = await supabase
        .from('profile_stats')
        .update({
          pong_pc: nextCount,
          pong_hs: nextHS,
          pong_avg: nextAVG,
        })
        .eq('id', user.id)
        .select('*')
        .single();
      if (updateError) {
        setError(updateError.message);
      }
      else {
        setUserInfo(data);
      }
    }
    setUpdating(false);
    return;
  };

  function GetEndResponse({ score, oldHS, avg, loggedIn}) {
    if (!loggedIn) {
      return (
        <p className = "pong_endtext"> 
        You got a score of {score}! Login to save your stats.
        </p>
      )
    }
    else if ( score > oldHS ) {
      return (
        <p className = "pong_endtext">
          You got a new high score of {score}! 
        </p>
      )
    }
    else if ( score > avg ) {
      return (
        <p className = "pong_endtext">
          You beat your average with a score of {score}!
        </p>
      )
    }
    else {
      return (
        <p className="pong_endtext">
          You got a score of {score}. Keep going!
        </p>
      )
    }
  }

  // Game Dimensions & Constants
  const WIDTH = window.innerWidth * 0.8;
  const HEIGHT = window.innerHeight * 0.6; // uses real visible height
  const PADDLE_WIDTH = WIDTH * 0.01;     // 1% of width
  const PADDLE_HEIGHT = HEIGHT * 0.15;   // 15% of height
  const BALL_SIZE = WIDTH * 0.015;       // 1.5% of width
  const INITIAL_BALL_SPEED = 5;

  // Mutable game state held in refs to avoid closure staleness in requestAnimationFrame
  const gameState = useRef({
    playerY: HEIGHT / 2 - PADDLE_HEIGHT / 2,
    computerY: HEIGHT / 2 - PADDLE_HEIGHT / 2,
    ballX: WIDTH / 2,
    ballY: HEIGHT / 2,
    ballSpeedX: INITIAL_BALL_SPEED,
    ballSpeedY: INITIAL_BALL_SPEED,
    keysPressed: {},
  });

  const resetBall = (direction = 1) => {
    gameState.current.ballX = WIDTH / 2;
    gameState.current.ballY = HEIGHT / 2;
    gameState.current.ballSpeedX = direction * INITIAL_BALL_SPEED;
    gameState.current.ballSpeedY = (Math.random() > 0.5 ? 1 : -1) * INITIAL_BALL_SPEED;
  };

  const startGame = () => {
    setScore({ player: 0, computer: 0 });
    setGameOver(false);
    setWinner("");
    gameState.current.playerY = HEIGHT / 2 - PADDLE_HEIGHT / 2;
    gameState.current.computerY = HEIGHT / 2 - PADDLE_HEIGHT / 2;
    gameState.current.keysPressed = {};
    resetBall(1);
    setGameStarted(true);
    setUpdating(true);
  };

  // Track player inputs
  useEffect(() => {
    const handleKeyDown = (e) => {
      gameState.current.keysPressed[e.key] = true;
    };
    const handleKeyUp = (e) => {
      gameState.current.keysPressed[e.key] = false;
    };

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("keyup", handleKeyUp);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("keyup", handleKeyUp);
    };
  }, []);

  // Main Game Loop
  useEffect(() => {
    if (loading) {
      loadUserStats();
    }
    if (!gameStarted || gameOver || loading) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    let animationFrameId;

    const update = () => {
      if (!gameStarted || gameOver) return;
      const state = gameState.current;

      // 1. Player Paddle Movement (W/S or ArrowUp/ArrowDown)
      const paddleSpeed = 7;
      if (state.keysPressed["ArrowUp"] || state.keysPressed["w"]) {
        state.playerY = Math.max(0, state.playerY - paddleSpeed);
      }
      if (state.keysPressed["ArrowDown"] || state.keysPressed["s"]) {
        state.playerY = Math.min(HEIGHT - PADDLE_HEIGHT, state.playerY + paddleSpeed);
      }

      // 2. Simple AI Opponent Movement
      const aiSpeed = 4.5; // Change this value to adjust the difficulty
      const computerPaddleCenter = state.computerY + PADDLE_HEIGHT / 2;
      if (computerPaddleCenter < state.ballY - 10) {
        state.computerY = Math.min(HEIGHT - PADDLE_HEIGHT, state.computerY + aiSpeed);
      } else if (computerPaddleCenter > state.ballY + 10) {
        state.computerY = Math.max(0, state.computerY - aiSpeed);
      }

      // 3. Move Ball
      state.ballX += state.ballSpeedX;
      state.ballY += state.ballSpeedY;

      // 4. Wall Collisions (Top & Bottom)
      if (state.ballY <= 0 || state.ballY >= HEIGHT - BALL_SIZE) {
        state.ballSpeedY = -state.ballSpeedY;
      }

      // 5. Player Paddle Collision Detection
      if (state.ballX <= PADDLE_WIDTH) {
        if (state.ballY >= state.playerY && state.ballY <= state.playerY + PADDLE_HEIGHT) {
          state.ballSpeedX = -state.ballSpeedX;
          // Add spin based on where the ball hits the paddle
          const deltaY = state.ballY - (state.playerY + PADDLE_HEIGHT / 2);
          state.ballSpeedY = deltaY * 0.2;
          // Increase speed slightly with each hit to scale difficulty
          state.ballSpeedX *= 1.05;
        } else if (state.ballX < 0) {
          setScore((prev) => {
            const nextScore = { ...prev, computer: prev.computer + 1 };
            if (nextScore.computer >= 5) {
              updateUserStats(nextScore.player);
              setGameStarted(false);
              setGameOver(true);
              setWinner("AI");
              
            }
            return nextScore;
          });
          resetBall(1);
        }
      }

      // 6. Computer Paddle Collision Detection
      if (state.ballX >= WIDTH - PADDLE_WIDTH - BALL_SIZE) {
        if (state.ballY >= state.computerY && state.ballY <= state.computerY + PADDLE_HEIGHT) {
          state.ballSpeedX = -state.ballSpeedX;
          const deltaY = state.ballY - (state.computerY + PADDLE_HEIGHT / 2);
          state.ballSpeedY = deltaY * 0.2;
          state.ballSpeedX *= 1.05;
        } else if (state.ballX > WIDTH) {
          // Player Scores
          setScore((prev) => ({ ...prev, player: prev.player + 1 }));
          resetBall(-1);
        }
      }
    };

    const draw = () => {
      const state = gameState.current;

      // Clear Canvas
      ctx.fillStyle = theme == "dark" ? "#16171d" : "#f4f1f1";
      ctx.fillRect(0, 0, WIDTH, HEIGHT);

      // Draw Center Net Line
      ctx.strokeStyle = theme == "dark" ? "rgba(255, 255, 255, 0.2)" : "#16171d";
      ctx.lineWidth = 4;
      ctx.setLineDash([10, 15]);
      ctx.beginPath();
      ctx.moveTo(WIDTH / 2, 0);
      ctx.lineTo(WIDTH / 2, HEIGHT);
      ctx.stroke();

      // Draw Player Paddle
      ctx.fillStyle = "#ff0000"; // 3d glasses red
      ctx.fillRect(0, state.playerY, PADDLE_WIDTH, PADDLE_HEIGHT);

      // Draw Computer Paddle
      ctx.fillStyle = theme == "dark" ? "#ffffff" : "#16171d"; // White
      ctx.fillRect(WIDTH - PADDLE_WIDTH, state.computerY, PADDLE_WIDTH, PADDLE_HEIGHT);

      // Draw Ball
      ctx.fillStyle = "#00ffff";
      ctx.beginPath();
      ctx.arc(state.ballX + BALL_SIZE / 2, state.ballY + BALL_SIZE / 2, BALL_SIZE / 2, 0, Math.PI * 2);
      ctx.fill();
    };

    const loop = () => {
      if (!gameStarted || gameOver) return;
      update();
      draw();
      animationFrameId = requestAnimationFrame(loop);
    };

    // Begin Loop
    animationFrameId = requestAnimationFrame(loop);

    return () => cancelAnimationFrame(animationFrameId);
  }, [gameStarted, gameOver]);

  return (
    <div className="pong_container" >
      
      <div className="pong_scoreboard">
        <span className="pong_playerScore">{score.player}</span>
        <span className="pong_divider">:</span>
        <span className="pong_computerScore">{score.computer}</span>
        
      </div>

      <div className="pong_canvasContainer">
        <p
            className="pong_pause"
            data-testid="pong_pause"
            onClick={() => setGameStarted(false)}
        >
            <FontAwesomeIcon icon={faPause} />
        </p>
        <canvas ref={canvasRef} width={WIDTH} height={HEIGHT} className="pong_canvas" />
        
        {(!gameStarted || gameOver) && (
          <div className="pong_overlay">
            <button 
                className="pong_button" 
                data-testid="pong_pause"
                onClick={startGame}
            >
              {gameOver ? "Play Again" : "Start Game"}
            </button>
            {gameOver ? (
              <GetEndResponse
              score = {score.player}
              oldHS = {prevHS}
              avg = {userInfo?.pong_avg}
              loggedIn = {user}
              />
            ) : (
              <>
                <p className="pong_startText">Controls: W / S or Up / Down Arrows</p>
                <p className="pong_code">Play for a high score! The game ends when the opponent reaches 5 points</p>
                <p className="pong_code">Use 3D red/cyan glasses for best effect</p>
              </>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default PongGame;

