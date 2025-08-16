import { Board } from "./components/Board";
import { addRandomTile, createInitialBoard } from "./utils/initBoard";
import "./styles/Board.css";
import "./styles/App.css"
import { useEffect, useState } from "react";
import { moveDown, moveLeft, moveRight, moveUp } from "./utils/gameLogic";
import { Tile } from "./types/Tile";

function App() {
  const [board, setBoard] = useState(createInitialBoard());
  const [hasWon, setHasWon] = useState(false);
  const [score, setScore] = useState(0);
  const [bestScore, setBestScore] = useState(0);

  function calculateWin(board: (number | null)[][]): boolean {
    for (let row of board) {
      for (let cell of row) {
        if (cell === 2048) {
          return true;
        }
      }
    }
    return false;
  }
  function startNewGame() {
    const newBoard = createInitialBoard();
    setBoard(newBoard);
    setScore(0);
    setHasWon(false);
  }
  useEffect(() => {
    const handleKeyDown = (e:KeyboardEvent) => {
      let result;
      if (e.key === "ArrowLeft") result = moveLeft(board);
      else if (e.key === "ArrowRight") result = moveRight(board);
      else if (e.key === "ArrowDown") result = moveDown(board);
      else if (e.key === "ArrowUp") result = moveUp(board);

      if (result && JSON.stringify(result.newBoard) !== JSON.stringify(board)) {
        addRandomTile(result.newBoard);
        setBoard(result.newBoard);

        const newScore = score + result.points;
        setScore(newScore);
        if (newScore > bestScore) {
          setBestScore(newScore);
        }

        if (calculateWin(result.newBoard)) {
          setHasWon(true);
        }
      }
    };
      window.addEventListener("keydown", handleKeyDown);
      return () => window.removeEventListener("keydown", handleKeyDown);
  }, [board])
  return (
    <div className="App">
      <div className="header">
        <div className="title">2048</div>
        <div className="score-boxes">
          <div className="score">
            <div className="label">SCORE</div>
            <div className="value">{score}</div>
          </div>
          <div className="score">
            <div className="label">BEST</div>
            <div className="value">{bestScore}</div>
          </div>
        </div>
      </div>

      {hasWon ? (
        <h2>You win</h2>
      ) : (
        <Board board={board} />
      )}

      <button className="new-game" onClick={startNewGame}>
        New Game
      </button>
    </div>
  );
}

export default App;