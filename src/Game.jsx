import React, { useEffect, useRef } from "react";
import Phaser from "phaser";
import Home from "./Home";
import SelectWager from "./Home/SelectWager";
import Matching from "./Home/Matching";
import MatchingFound from "./Home/MatchingFound";
import StartGame from "./Home/StartGame"

const Game = () => {
  const gameRef = useRef(null);

  useEffect(() => {
    const config = {
      type: Phaser.AUTO,
      width: 400,
      height: 800,
      parent: gameRef.current,
      backgroundColor: "#021744",
      scene: [Home, SelectWager, Matching, MatchingFound, StartGame],
      scale: {
        mode: Phaser.Scale.FIT,
        autoCenter: Phaser.Scale.CENTER_BOTH,
      },
    };

    const game = new Phaser.Game(config);

    return () => {
      game.destroy(true);
    };
  }, []);
  return (
    <div style={{
      width: "100vw",
      height: "100vh",
      overflow: "hidden",
    }}>
      <div ref={gameRef} id="game-container"></div>
    </div>
  )
};

export default Game;