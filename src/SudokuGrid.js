import React from "react";
import "./SudokuGrid.css";

const SudokuGrid = ({ board, setBoard }) => {

  const handleChange = (row, col, value) => {
    if (value === "" || /^[1-9]$/.test(value)) {
      const newBoard = board.map(r => [...r]);
      newBoard[row][col] = value;
      setBoard(newBoard);
    }
  };

  const hasError = (row, col) => {
    const val = board[row][col];
    if (!val) return false;

    for (let i = 0; i < 9; i++) if (i !== col && board[row][i] === val) return true;
    for (let i = 0; i < 9; i++) if (i !== row && board[i][col] === val) return true;

    const startRow = 3 * Math.floor(row / 3);
    const startCol = 3 * Math.floor(col / 3);
    for (let i = startRow; i < startRow + 3; i++) {
      for (let j = startCol; j < startCol + 3; j++) {
        if ((i !== row || j !== col) && board[i][j] === val) return true;
      }
    }
    return false;
  };

  return (
    <div className="sudoku-grid">
      {board.map((row, rowIndex) => (
        <div className="sudoku-row" key={rowIndex}>
          {row.map((cell, colIndex) => (
            <input
              key={colIndex}
              className={`sudoku-cell
                ${hasError(rowIndex, colIndex) ? "error" : ""}
                ${rowIndex % 3 === 2 && rowIndex !== 8 ? "bottom-border" : ""}
                ${colIndex % 3 === 2 && colIndex !== 8 ? "right-border" : ""}
              `}
              type="text"
              maxLength="1"
              value={cell}
              onChange={(e) => handleChange(rowIndex, colIndex, e.target.value)}
              disabled={cell !== ""}  // Disable input for pre-filled cells
            />
          ))}
        </div>
      ))}
    </div>
  );
};

export default SudokuGrid;
