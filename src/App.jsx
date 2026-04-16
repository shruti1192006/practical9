import React, { useState } from "react";
import "./App.css";

function App() {
  const [board, setBoard] = useState(Array(9).fill(null));
  const [isXTurn, setIsXTurn] = useState(true);

  const calculateWinner = (squares) => {
    const lines = [
      [0, 1, 2], [3, 4, 5], [6, 7, 8],
      [0, 3, 6], [1, 4, 7], [2, 5, 8],
      [0, 4, 8], [2, 4, 6]
    ];
    for (let line of lines) {
      const [a, b, c] = line;
      if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
        return squares[a];
      }
    }
    return null;
  };

  const winner = calculateWinner(board);

  const handleClick = (index) => {
    if (board[index] || winner) return;
    const newBoard = [...board];
    newBoard[index] = isXTurn ? "X" : "O";
    setBoard(newBoard);
    setIsXTurn(!isXTurn);
  };

  const resetGame = () => {
    setBoard(Array(9).fill(null));
    setIsXTurn(true);
  };

  return (
    <div className="game-container">
      {/* Simple Heading */}
      <h1 className="main-title">Tic Tac Toe Game</h1>

      <div className="status">
        {winner ? (
          <h2 className="winner-msg">Winner: {winner} 🎉</h2>
        ) : (
          <h3>Current Player: {isXTurn ? "X" : "O"}</h3>
        )}
      </div>

      <div className="board-grid">
        {board.map((cell, index) => (
          <button key={index} className="square" onClick={() => handleClick(index)}>
            {cell}
          </button>
        ))}
      </div>

      <button className="reset-button" onClick={resetGame}>
        Restart Game
      </button>
    </div>
  );
}

export default App;