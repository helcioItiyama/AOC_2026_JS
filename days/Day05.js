const getInput = require("../util");

const isNumber = (b) => b.match(/^\d$/g);
const isDivision = (b) => b.startsWith("/");
const isMultiplier = (b) => b.startsWith("*");
const isOctal = (b) => b === "oct";
const isReplacing = (b) => b.includes("->");

const instructions = (acc, b) => {
  if (b === 0) return acc;
  if (isNumber(b)) return Number(acc + b);
  if (isDivision(b)) return Math.floor(acc / Number(b.replace("/", "")));
  if (isMultiplier(b)) return acc * Number(b.replace("*", ""));
  if (isOctal(b)) return Number(acc.toString(8));
  if (isReplacing(b)) {
    const [left, right] = b.split("->");
    return Number(acc.toString().replaceAll(left, right));
  }

  if (acc.toString().length === 1) return 0;
  return Number(acc.toString().slice(0, -1));
};

const dayFivePart1 = () => {
  const buttons = getInput("input_day05")
    .join("")
    .replaceAll("[", "")
    .replaceAll("]", "")
    .split(" ");

  const queue = [[0, 0]];
  const seen = [0];

  while (queue.length) {
    const [value, step] = queue.shift();
    if (step >= 3) continue;
    for (let button of buttons) {
      const next = instructions(value, button);
      if (seen.some((n) => n === next)) continue;
      seen.push(next);
      queue.push([next, step + 1]);
    }
  }

  return seen.reduce((acc, each) => acc + each, 0);
};

const dayFivePart2 = () => {
  const buttons = getInput("input_day05")
    .join("")
    .replaceAll("[", "")
    .replaceAll("]", "")
    .split(" ");

  const queue = [[0, 0]];
  const seen = [0];

  while (queue.length) {
    const [value, step] = queue.shift();
    for (let button of buttons) {
      const next = instructions(value, button);
      if (seen.some((n) => n === next) || String(next).length > 4) continue;
      seen.push(next);
      queue.push([next, step + 1]);
    }
  }

  return seen.reduce((acc, each) => acc + each, 0);
};

console.log(dayFivePart2());
