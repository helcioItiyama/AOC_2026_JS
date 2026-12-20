const getInput = require("../util");

const getDistance = (waypoints, program) => {
  let distance = 0;
  let pointer = 1;
  let previous = 0;
  const waypointsLength = waypoints.length;
  const programLength = program.length;

  for (let p = 0; p < programLength; p++) {
    while (true) {
      const i = pointer % waypointsLength;
      if (program[p] === waypoints[i]) {
        distance += pointer - previous;
        previous = pointer;
        pointer++;
        break;
      }
      pointer++;
    }
  }
  return distance;
};

const dayTwoPart1 = () => {
  const program = getInput("input_day02")[0];
  let waypoints = "roygbv";
  return getDistance(waypoints, program);
};

const dayTwoPart2 = () => {
  const program = getInput("input_day02")[0];
  let waypoints = "roygbv";

  const wpArr = waypoints.split("");
  const rearranged = [...wpArr.slice(1), ...wpArr.slice(0, 1)];

  const arr = rearranged.reduce(
    (acc, k, i) => {
      program.split("").forEach((w) => {
        if (k === w) acc[i].push(w);
      });
      return acc;
    },
    Array.from({ length: waypoints.length }, () => []),
  );

  const rearrangedProgram = arr
    .filter((e) => e.length)
    .reverse()
    .flat()
    .join("");

  return getDistance(waypoints, rearrangedProgram);
};

console.log(dayTwoPart2());
