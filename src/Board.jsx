import { useState } from "react";

const Board = ({ board, onMove }) => {
  return (
    <>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: `repeat(${board.length}, 1fr)`,
          gap: "5px",
          maxWidth: "500px",
        }}
      >
        {board.map((row, rowIndex) =>
          row.map((cell, colIndex) => (
            <button
              key={`${rowIndex}-${colIndex}`}
              onClick={() => onMove(rowIndex, colIndex)}
              style={{
                width: "100%",
                aspectRatio: "1/1",
                backgroundColor: cell
                  ? cell.player === "Blue"
                    ? "lightblue"
                    : "lightcoral"
                  : "white",
                border: "1px solid black",
              }}
            >
              {cell && cell.points}
            </button>
          ))
        )}
      </div>
    </>
  );
};

export default Board;
