import React, { useState } from "react";
import SudokuGrid from "./SudokuGrid";
import { solveSudokuAnimated } from "./solver";
import "./App.css";

function App() {
  const emptyBoard = Array(9).fill("").map(() => Array(9).fill(""));
  
  // Preloaded Sudoku puzzles
  const preloadedPuzzles = [
    [
      ['5', '3', '', '', '7', '', '', '', ''],
      ['6', '', '', '1', '9', '5', '', '', ''],
      ['', '9', '8', '', '', '', '', '6', ''],
      ['8', '', '', '', '6', '', '', '', '3'],
      ['4', '', '', '8', '', '3', '', '', '1'],
      ['7', '', '', '', '2', '', '', '', '6'],
      ['', '6', '', '', '', '', '2', '8', ''],
      ['', '', '', '4', '1', '9', '', '', '5'],
      ['', '', '', '', '8', '', '', '7', '9']
    ],
    [
      ['1', '2', '3', '4', '5', '6', '7', '8', '9'],
      ['9', '1', '2', '3', '4', '5', '6', '7', '8'],
      ['8', '9', '1', '2', '3', '4', '5', '6', '7'],
      ['7', '8', '9', '1', '2', '3', '4', '5', '6'],
      ['6', '7', '8', '9', '1', '2', '3', '4', '5'],
      ['5', '6', '7', '8', '9', '1', '2', '3', '4'],
      ['4', '5', '6', '7', '8', '9', '1', '2', '3'],
      ['3', '4', '5', '6', '7', '8', '9', '1', '2'],
      ['2', '3', '4', '5', '6', '7', '8', '9', '1']
    ]
  ];

  const [board, setBoard] = useState(emptyBoard);
  const [selectedPuzzle, setSelectedPuzzle] = useState(0);

  // Load preloaded puzzle
  const loadPreloadedPuzzle = (index) => {
    setBoard(preloadedPuzzles[index]);
  };

  // Solve the current puzzle
  const handleSolve = async () => {
    await solveSudokuAnimated(board.map(r => [...r]), setBoard);
  };

  const handleClear = () => setBoard(emptyBoard);

  return (
    <div className="App">
      <h1>Sudoku Solver</h1>
      <div className="buttons">
        <button onClick={() => loadPreloadedPuzzle(0)}>Load Puzzle 1</button>
        <button onClick={() => loadPreloadedPuzzle(1)}>Load Puzzle 2</button>
        <button onClick={handleClear}>Clear</button>
      </div>
      <SudokuGrid board={board} setBoard={setBoard} />
      <div className="buttons">
        <button onClick={handleSolve}>Solve</button>
      </div>
    </div>
  );
}

export default App;
