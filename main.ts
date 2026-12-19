const fs = require("node:fs");

// Every rescue attempt became the next problem.
const line =
  "My GPS sent me to a closed gas station, my car died there, and the tow driver needed a jump—so I got to work late after pushing his truck uphill.";

fs.mkdirSync("/output", { recursive: true });
fs.writeFileSync("/output/entry.txt", line);
console.log(line);
