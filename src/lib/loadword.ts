import fs from "fs";
import path from "path";
import { Trie } from "./trie";

const trie = new Trie();

const filePath = path.join(process.cwd(), "src/data/word.txt");

const words = fs
  .readFileSync(filePath, "utf8")
  .split("\n")
  .map((w) => w.trim().toLowerCase())
  .filter((w) => /^[a-z]+$/.test(w))
  .filter((w) => w.length > 1); // 🔹 minimal 2 karakter

// hapus duplikat
const uniqueWords = [...new Set(words)];

for (const word of uniqueWords) {
  trie.insert(word);
}

export { trie, words };
