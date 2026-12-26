const getInput = require("../util");

const handleAt = (str) =>
  str.split(" is at ").map((coord, i) => (i === 0 ? coord : coord.split(",")));

const handleFrom = (str) =>
  str.split(" is ").map((coord, i) =>
    i === 0
      ? coord
      : coord
          .split(" from ")
          .map((e, n) => {
            if (n === 0) return e.split(",");
            return e;
          })
          .reverse(),
  );

const handleBetween = (str) =>
  str
    .split(" is between ")
    .map((coord, i) => (i === 0 ? coord : coord.split(" and ")));

const isLocation = (str) => str.match(/\D/g);

const calc = (v0, v1) =>
  v1.startsWith("+")
    ? String(Number(v0) + Number(v1.replace("+", "")))
    : String(Number(v0) - Number(v1.replace("-", "")));

const daySevenPart1 = () => {
  const input = getInput("input_day07");

  const formatted = input.map((e) => {
    if (e.includes("at")) return handleAt(e);
    if (e.includes("from")) return handleFrom(e);
    return handleBetween(e);
  });

  const map = new Map(formatted);

  const getCoordinates = (key) => {
    if (!map.has(key)) return ["0", "0"];
    const v = map.get(key);
    if (isLocation(v[0]) && !Array.isArray(v[1]) && isLocation(v[1])) {
      const left = getCoordinates(v[0]);
      const right = getCoordinates(v[1]);
      const res = [
        String((Number(right[0]) + Number(left[0])) / 2),
        String((Number(right[1]) + Number(left[1])) / 2),
      ];
      map.set(key, res);
      return res;
    } else if (isLocation(v[0])) {
      const coord = getCoordinates(v[0]);
      const res = [calc(coord[0], v[1][0]), calc(coord[1], v[1][1])];
      map.set(key, res);
      return res;
    }
    return v;
  };

  for (let k of map.keys()) {
    getCoordinates(k);
  }

  return map.get("SHOVEL").join(",");
};

const daySevenPart2 = () => {
  const input = getInput("input_day07");
};

console.log(daySevenPart1());
