import { useState, useEffect } from "react";
import Board from "./Board";

const GRID_SIZE = 5;
const ROUNDS = 5;
const MIN_POINTS = 2;
const MAX_POINTS = 7;

const Game = () => {
  const [board, setBoard] = useState(
    Array(GRID_SIZE).fill(Array(GRID_SIZE).fill(null))
  );
  const [currentPlayer, setCurrentPlayer] = useState("Blue");
  const [scores, setScores] = useState({ Blue: 0, Red: 0 });
  const [round, setRound] = useState(1);
  const [gameOver, setGameOver] = useState(false);

  const initializeBoard = () => {
    const newBoard = Array(GRID_SIZE)
      .fill()
      .map(() => Array(GRID_SIZE).fill(null));
    setBoard(newBoard);
  };
  useEffect(() => {
    initializeBoard();
  }, []);

  const handleMove = (row, col) => {
    if (board[row][col] !== null || gameOver) return;

    const newBoard = board.map((r) => [...r]);
    let points;

    if (round === 3 && Math.random() < 0.2) {
      // Community reward tile (20% chance in round 3)
      points =
        (Math.floor(Math.random() * (MAX_POINTS - MIN_POINTS + 1)) +
          MIN_POINTS) *
        2;
    } else if (round === 4 && Math.random() < 0.25) {
      // Trap tile (25% chance in round 4)
      points = -Math.floor(Math.random() * 3) - 1;
    } else {
      // Normal tile
      points =
        Math.floor(Math.random() * (MAX_POINTS - MIN_POINTS + 1)) + MIN_POINTS;
    }

    newBoard[row][col] = { player: currentPlayer, points };
    setBoard(newBoard);

    setScores((prevScores) => ({
      ...prevScores,
      [currentPlayer]: prevScores[currentPlayer] + points,
    }));

    if (round === ROUNDS && currentPlayer === "Red") {
      setGameOver(true);
    } else if (currentPlayer === "Red") {
      setRound((prevRound) => prevRound + 1);
    }

    setCurrentPlayer(currentPlayer === "Blue" ? "Red" : "Blue");
  };

  return (
    <>
      <h1>Grid Game</h1>
      <div>Round: {round}</div>
      <div>Current Player: {currentPlayer}</div>
      <div>Blue Score: {scores.Blue}</div>
      <div>Red Score: {scores.Red}</div>
      <Board board={board} onMove={handleMove} />
      {gameOver && (
        <div>
          Game Over! Winner: {scores.Blue > scores.Red ? "Blue" : "Red"}
        </div>
      )}
    </>
  );
};

export default Game;
