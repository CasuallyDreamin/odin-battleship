export function Player(name = "Player") {
  const attacksMade = new Set();

  return {
    name,
    attacksMade,

    attack(gameboard, x = null, y = null) {
      if (x === null || y === null) {
        let coords;
        do {
          const randX = Math.floor(Math.random() * gameboard.board.length);
          const randY = Math.floor(Math.random() * gameboard.board.length);
          coords = `${randX},${randY}`;
        } while (this.attacksMade.has(coords));

        [x, y] = coords.split(",").map(Number);
      }

      const key = `${x},${y}`;
      this.attacksMade.add(key);

      const result = gameboard.receiveAttack(x, y);
      console.log(`${this.name} attacks (${x},${y}): ${result}`);
      return result;
    },
  };
}
