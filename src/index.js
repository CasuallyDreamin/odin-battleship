import "./styles.css";
import { Game } from "./Game.js";

const game = Game();
const enemyBoardDiv = document.getElementById("enemy-board");
const playerBoardDiv = document.getElementById("player-board");

function renderBoard(boardDiv, board, isClickable = false) {
  boardDiv.innerHTML = "";

  boardDiv.style.display = "grid";
  boardDiv.style.gridTemplateColumns = `repeat(${board.length}, 40px)`;
  boardDiv.style.gridTemplateRows = `repeat(${board.length}, 40px)`;
  boardDiv.style.gap = "2px";

  for (let y = 0; y < board.length; y++) {
    for (let x = 0; x < board[y].length; x++) {
      const cell = document.createElement("div");
      cell.classList.add("cell");

      const cellData = board[y][x];

      if (cellData?.hit) {
        if (cellData.ship) cell.classList.add("hit");
        else cell.classList.add("miss");
      }

      if (isClickable) {
        cell.addEventListener("click", () => {
          const currentCell = board[y][x]; // fresh reference
          if (currentCell?.hit) return;
          const gameOver = game.playTurn(x, y);
          renderBoards();
          if (gameOver) alert(`${game.currentPlayer.name} wins!`);
        });
      }

      boardDiv.appendChild(cell);
    }
  }
}

function renderBoards() {
  // Enemy board is always clickable
  renderBoard(enemyBoardDiv, game.board2.board, true);
  // Player board is just for display
  renderBoard(playerBoardDiv, game.board1.board);
}

// Initial render
renderBoards();
