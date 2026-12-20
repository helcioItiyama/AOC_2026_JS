const getInput = require("../util");

const order = (asc = false) => {
  let textByLine = getInput("input_day01");
  const ids = textByLine.reduce((acc, each) => {
    if (!acc.has(each)) acc.set(each, 0);
    acc.set(each, acc.get(each) + 1);
    return acc;
  }, new Map());
  let sortedArr = asc
    ? [...ids].sort((a, b) => a[1] - b[1])
    : [...ids].sort((a, b) => b[1] - a[1]);
  return sortedArr.reduce((acc, each, i) => {
    if (i < 3) return acc * Number(each[0]);
    return acc;
  }, 1);
};

const dayOnePart1 = () => {
  return order();
};

const dayOnePart2 = () => {
  return order(true);
};

console.log(dayOnePart2());
