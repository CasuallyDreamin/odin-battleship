export function Ship(len = 5) {
  return {
    len,
    hit_count: 0,
    hasSunk: false,

    hit() {
      this.hit_count += 1;
      if (this.hit_count >= this.len) this.hasSunk = true;
    },

    isSunk() {
      return this.hit_count >= this.len;
    },
  };
}
