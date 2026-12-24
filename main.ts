import { readdirSync, readFileSync, writeFileSync } from "node:fs";

const inputDirectory = process.env.MAKEFUN_INPUT_DIR || "/input";
const outputDirectory = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const inputName = readdirSync(inputDirectory).find((name) => name.endsWith(".in")) || "";
const id = inputName.slice(0, -3);
const text = readFileSync(inputDirectory + "/" + inputName, "utf8");
const lines = text.split("\n");
if (lines.length && lines[lines.length - 1] === "") {
  lines.pop();
}
const reversed = lines.map((line) => [...line].reverse().join(""));
const answer = reversed.length ? reversed.join("\n") + "\n" : "";
writeFileSync(outputDirectory + "/" + id + ".out", answer);
