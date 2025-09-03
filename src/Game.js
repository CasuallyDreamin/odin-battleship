import { Gameboard } from "./Gameboard.js";
import { Ship } from "./Ship.js";
import { Player } from "./Player.js";

export function Game() {
  const board1 = Gameboard();
  const board2 = Gameboard();

  const player1 = Player("Player");
  const player2 = Player("Bot");

  // Place ships (multiple ships for better gameplay)
  board1.placeShip(Ship(4), 0, 0, true);
  board1.placeShip(Ship(3), 2, 2, false);
  board2.placeShip(Ship(3), 1, 1, true);
  board2.placeShip(Ship(2), 3, 3, false);

  let currentPlayer = player1;
  let opponentBoard = board2;

  function switchTurn() {
    if (currentPlayer === player1) {
      currentPlayer = player2;
      opponentBoard = board1;
    } else {
      currentPlayer = player1;
      opponentBoard = board2;
    }
  }

  function playTurn(x = null, y = null) {
  const result = currentPlayer.attack(opponentBoard, x, y);

  if (opponentBoard.allSunk()) {
    console.log(`${currentPlayer.name} wins!`);
    return true; // game over
  }

  switchTurn();

  // If the next player is AI, make it play automatically
  if (currentPlayer === player2) {
    // small delay so UI updates
    setTimeout(() => {
      const gameOver = playTurn(); // AI chooses random coordinates
      if (gameOver) alert(`${currentPlayer.name} wins!`);
    }, 500);
  }

  return false;
}


  return { playTurn, board1, board2, player1, player2, currentPlayer };
}
