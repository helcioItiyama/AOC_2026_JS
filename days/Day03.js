const getInput = require("../util");

const dayThreePart1 = () => {
  const grid = getInput("input_day03").map((e) => e.split(""));
  let count = 0;

  for (let r = 0; r < grid.length; r++) {
    for (let c = 0; c < grid[0].length; c++) {
      if (grid[r][c] === "#") {
        for (let i = 1; i < grid.length; i++) {
          if (r + i < grid.length && c + i < grid.length) {
            const rr = grid[r + i][c];
            const rc = grid[r][c + i];
            const cc = grid[r + i][c + i];
            if ([rr, rc, cc].every((e) => e === "#")) {
              count++;
            }
          }
        }
      }
    }
  }
  return count;
};

const dayThreePart2 = () => {
  const grid = getInput("input_day03");
  let count = 0;

  for (let r1 = 0; r1 < grid.length; r1++) {
    for (let c1 = 0; c1 < grid[0].length; c1++) {
      if (grid[r1][c1] !== "#") continue;

      for (let r2 = 0; r2 < grid.length; r2++) {
        for (let c2 = 0; c2 < grid[0].length; c2++) {
          if (grid[r2][c2] !== "#" || (r2 === r1 && c2 === c1)) continue;
          const dr = r2 - r1;
          const dc = c2 - c1;

          const r3 = r2 + dc;
          const c3 = c2 - dr;
          const r4 = r3 - dr;
          const c4 = c3 - dc;

          if (
            r3 >= grid.length ||
            r3 < 0 ||
            c3 >= grid[0].length ||
            c3 < 0 ||
            grid[r3][c3] !== "#"
          )
            continue;
          if (
            r4 >= grid.length ||
            r4 < 0 ||
            c4 >= grid[0].length ||
            c4 < 0 ||
            grid[r4][c4] !== "#"
          )
            continue;
          count++;
        }
      }
    }
  }
  return count / 4;
};

console.log(dayThreePart2());
