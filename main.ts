const fs = require("node:fs");

// Every rescue attempt became the next problem.
const line =
  "My GPS sent me to a shuttered gas station, my car died there, and the tow driver needed a jump—so I clocked in late after pushing his truck uphill myself.";

fs.mkdirSync("/output", { recursive: true });
fs.writeFileSync("/output/entry.txt", line);
console.log(line);
