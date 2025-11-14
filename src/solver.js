export const solveSudokuAnimated = async (board, setBoard) => {
  const isValid = (board, row, col, num) => {
    for (let i = 0; i < 9; i++) {
      if (board[row][i] === num) return false;
      if (board[i][col] === num) return false;
      const boxRow = 3 * Math.floor(row / 3) + Math.floor(i / 3);
      const boxCol = 3 * Math.floor(col / 3) + i % 3;
      if (board[boxRow][boxCol] === num) return false;
    }
    return true;
  };

  const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

  const solve = async () => {
    for (let row = 0; row < 9; row++) {
      for (let col = 0; col < 9; col++) {
        if (board[row][col] === "") {
          for (let num = 1; num <= 9; num++) {
            const charNum = num.toString();
            if (isValid(board, row, col, charNum)) {
              board[row][col] = charNum;
              setBoard(board.map(r => [...r]));
              await delay(50); // animation speed
              if (await solve()) return true;
              board[row][col] = "";
              setBoard(board.map(r => [...r]));
              await delay(50);
            }
          }
          return false;
        }
      }
    }
    return true;
  };

  await solve();
};
