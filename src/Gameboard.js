import { Ship } from "./Ship.js";

export function Gameboard(size = 5) {
  const board = Array(size)
    .fill(null)
    .map(() => Array(size).fill(null)); // 10x10 grid, all empty
  const ships = [];

  return {
    board,
    ships,

    // Place a ship at coordinates with orientation
    placeShip(ship, x, y, horizontal = true) {
      const positions = [];

      for (let i = 0; i < ship.len; i++) {
        const posX = horizontal ? x + i : x;
        const posY = horizontal ? y : y + i;
        if (!board[posY] || board[posY][posX]) return false; // collision
        positions.push([posX, posY]);
      }

      for (const [posX, posY] of positions) {
        board[posY][posX] = { ship, hit: false }; // NEW cell object for each coordinate
      }

      ships.push(ship);
      return true;
    },

    // Receive an attack at coordinates
    receiveAttack(x, y) {
      const cell = board[y][x];

      if (!cell) {
        board[y][x] = { ship: null, hit: true };
        return "miss";
      }

      if (cell.hit) return "already attacked";

      cell.hit = true;

      if (cell.ship) {
        cell.ship.hit(); // increment ship hit count
        return "hit";
      } else {
        return "miss";
      }
    },

    // Check if all ships are sunk
    allSunk() {
      return ships.every((ship) => ship.isSunk());
    },
  };
}
