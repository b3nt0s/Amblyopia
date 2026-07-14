import React, { useEffect, useRef, useState } from "react";
import useTheme from "../utils/useTheme";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPause } from '@fortawesome/free-solid-svg-icons';
import "./PongGame.css"


const PongGame = () => {
  const canvasRef = useRef(null);
  const [score, setScore] = useState({ player: 0, computer: 0 });
  const [gameStarted, setGameStarted] = useState(false);
  const theme = useTheme();
//   const [play, Pause] = useState(false);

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
    if (!gameStarted) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    let animationFrameId;

    const resetBall = (direction) => {
      gameState.current.ballX = WIDTH / 2;
      gameState.current.ballY = HEIGHT / 2;
      // Reverse direction and reset to initial speed
      gameState.current.ballSpeedX = direction * INITIAL_BALL_SPEED;
      gameState.current.ballSpeedY = (Math.random() > 0.5 ? 1 : -1) * INITIAL_BALL_SPEED;
    };

    const update = () => {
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
          // Computer Scores
          setScore((prev) => ({ ...prev, computer: prev.computer + 1 }));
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
      update();
      draw();
      animationFrameId = requestAnimationFrame(loop);
    };

    // Begin Loop
    animationFrameId = requestAnimationFrame(loop);

    return () => cancelAnimationFrame(animationFrameId);
  }, [gameStarted]);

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
        
        {!gameStarted && (
          <div className="pong_overlay">
            <button 
                className="pong_button" 
                data-testid="pong_pause"
                onClick={() => setGameStarted(true)}
            >
              Start Game
            </button>
            <p className="pong_code">Controls: W / S or Up / Down Arrows</p>
	    <p className="pong_code"> Use 3D red/cyan glasses for best effect</p>
          </div>
        )}
      </div>
    </div>
  );
};

// Inline Styles for simplicity
// const styles = {
//   container: {
//     display: "flex",
//     flexDirection: "column",
//     alignItems: "center",
//     justifyContent: "center",
//     backgroundColor: "var(--bg)",
//     color: "#fff",
//     fontFamily: "system-ui, 'Segoe UI', Roboto, sans-serif",
//     minHeight: "80dvh",
//     padding: "5vh",
//   },
//   title: {
//     fontSize: "2.5rem",
//     marginBottom: "4dvh",
//     letterSpacing: "2px",
//   },
//   scoreboard: {
//     display: "flex",
//     fontSize: "3rem",
//     fontWeight: "bold",
//     marginBottom: "2vh",
//     width: "20vw",
//     justifyContent: "space-between",
//   },
//   playerScore: { color: "#ff0000" }, //3d glasses red
//   computerScore: { color: "#00ffff" }, //3d glasses blue
//   divider: { color: "#aa3bff" },
//   canvasContainer: {
//     position: "relative",
//     border: "4px solid #333",
//     borderRadius: "8px",
//     overflow: "hidden",
//   },
//   canvas: {
//     display: "block",
//   },
//   overlay: {
//     position: "absolute",
//     top: 0,
//     left: 0,
//     right: 0,
//     bottom: 0,
//     backgroundColor: "rgba(0, 0, 0, 0.75)",
//     display: "flex",
//     flexDirection: "column",
//     alignItems: "center",
//     justifyContent: "center",
//   },
  
//   button: {
//     padding: "1.5vh 3vw",
//     margin: "2vh",
//     fontSize: "1.5rem",
//     backgroundColor: "rgba(170, 59, 255, 0.1)",
//     color: "#aa3bff",
//     border: "#e5e4e7",
//     borderRadius: "4px",
//     cursor: "pointer",
//     fontWeight: "bold",
//     transition: "transform 0.1s ease",
//   },

//   controlsText: {
//     marginTop: "2vh",
//     color: "#aaa",
//     fontSize: "0.9rem",
//   },
// };

export default PongGame;

