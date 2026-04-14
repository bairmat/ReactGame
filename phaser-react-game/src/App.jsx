import { useEffect, useRef, useState } from "react";
import { createGame, gameEvents } from "./game/game";
import "./App.css";

function App() {
  const [gameState, setGameState] = useState("start");
  const gameRef = useRef(null);
  const gameInstanceRef = useRef(null);
  const [score, setScore] = useState(0);

  //update score when scoreUpdate event is emitted
  useEffect(() => {
    if (
      gameState === "playing" &&
      gameRef.current &&
      !gameInstanceRef.current
    ) {
      const game = createGame(gameRef.current);
      gameInstanceRef.current = game;

      gameEvents.on("scoreUpdate", setScore);

      return () => {
        gameEvents.removeAllListeners();
        game.destroy(true);
        gameInstanceRef.current = null;
      };
    }
  }, [gameState]);

  if (gameState === "start") {
    return (
      <div>
        <h1>Axe Dodger</h1>
        <h2>Use A/D to move and W to jump.</h2>
        <button onClick={() => setGameState("playing")}>Start Game</button>
      </div>
    );
  }

  if (gameState === "gameover") {
    return (
      <div>
        <h1>Game Over</h1>
        <p>Final Score: {score}</p>
        <button onClick={() => setGameState("playing")}>Restart</button>
      </div>
    );
  }

  // gameState === "playing"
  return (
    <div>
      <div>Score: {score}</div>
      <div ref={gameRef}></div>
    </div>
  );
}

export default App;
