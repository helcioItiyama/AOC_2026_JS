const getInput = require("../util");

const dayEightPart1 = () => {
  const input = getInput("input_day08");
  const res = input.map((e) => e.split(":")[1].trim());

  let start = Number(res[1]) + 100000;
  let length = Number(res[2]);
  let password = res[0];
  let left = 0;
  let right = 1;

  while (password.length < length + start) {
    const letters = password.slice(left, left + right);
    password += letters.split("").reverse().join("");
    left = right;
    right++;
  }

  return password.slice(start - 1, start + length - 1);
};

const dayEightPart2 = () => {
  const input = getInput("input_day08");
};

console.log(dayEightPart1());
