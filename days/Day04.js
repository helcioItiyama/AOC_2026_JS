const getInput = require("../util");

const groupBySteps = (str, size) =>
  Array.from({ length: size }, (_, n) => {
    const chars = [...str]
      .filter((_, index) => index % size === n)
      .join("")
      .replaceAll("?", "");
    return new Set(chars);
  });

const dayFourPart1 = () => {
  const grid = getInput("input_day04");
  let sum = 0;

  for (let barcode of grid) {
    for (let i = 1; i <= barcode.length; i++) {
      const groups = groupBySteps(barcode, i);
      if (groups.every((group) => group.size <= 1)) {
        sum += i;
        break;
      }
    }
  }
  return sum;
};

const dayFourPart2 = () => {
  const grid = getInput("input_day04");
  const barcode = grid.join("");
  let sum = 0;

  for (let i = 1; i <= barcode.length; i++) {
    const groups = groupBySteps(barcode, i);
    if (groups.every((group) => group.size <= 1)) {
      sum += i;
      break;
    }
  }
  return sum;
};

console.log(dayFourPart2());
