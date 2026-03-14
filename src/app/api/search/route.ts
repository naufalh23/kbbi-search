import { trie, words } from "@/lib/loadword";

function pickRandom(words: string[], count: number) {
  const shuffled = [...words].sort(() => 0.5 - Math.random());
  return shuffled.slice(0, count);
}

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);

  const prefix = (searchParams.get("prefix") ?? "").toLowerCase();
  const suffix = (searchParams.get("suffix") ?? "").toLowerCase();

  if (!prefix && !suffix) {
    return Response.json([]);
  }

  let results: string[] = [];

  // PREFIX SAJA
  if (prefix && !suffix) {
    let node = trie.root;

    for (const char of prefix) {
      if (!node.children[char]) {
        return Response.json([]);
      }
      node = node.children[char];
    }

    results = node.words.slice(0, 100);
  }

  // SUFFIX SAJA
  else if (!prefix && suffix) {
    results = words.filter((word) => word.endsWith(suffix)).slice(0, 200);

    // 🔹 sort alfabet
    results.sort((a, b) => a.localeCompare(b));

    // 🔹 group berdasarkan huruf awal
    const grouped: Record<string, string[]> = {};

    for (const word of results) {
      const firstLetter = word[0];

      if (!grouped[firstLetter]) {
        grouped[firstLetter] = [];
      }

      grouped[firstLetter].push(word);
    }

    return Response.json(grouped);
  }

  // PREFIX + SUFFIX
  else {
    let node = trie.root;

    for (const char of prefix) {
      if (!node.children[char]) {
        return Response.json([]);
      }
      node = node.children[char];
    }

    results = node.words.filter((word) => word.endsWith(suffix)).slice(0, 100);
  }

  // 🔹 hapus duplikat
  results = [...new Set(results)];

  // 🔹 sort berdasarkan kata terpendek
  results.sort((a, b) => a.length - b.length);

  // 🔹 random 30 kata
  const randomResults = pickRandom(results, 30);

  return Response.json(randomResults);
}
