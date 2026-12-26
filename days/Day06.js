const getInput = require("../util");

const daySixPart1 = () => {
  const input = getInput("input_day06");
  const instructions = new Map();

  for (let each of input) {
    const [key, values] = each.split("-");
    const ids = values.split(",");
    for (let id of ids) {
      if (!instructions.has(key)) instructions.set(key, []);
      instructions.get(key).push(id);
      if (!instructions.has(id)) instructions.set(id, []);
      instructions.get(id).push(key);
    }
  }

  while (instructions.size > 1) {
    const keysToRemove = [];

    instructions.forEach((v, k) => {
      if (v.length < 4) keysToRemove.push(k);
    });

    keysToRemove.forEach((k) => instructions.delete(k));

    for (let [key, values] of instructions.entries()) {
      instructions.set(
        key,
        values.filter((k) => !keysToRemove.includes(k)),
      );
    }
  }
  return [...instructions.keys()][0];
};

const daySixPart2 = () => {
  const instructions = getInput("input_day06");
};

console.log(daySixPart1());
