class TrieNode {
  children: Record<string, TrieNode> = {};
  words: string[] = [];
}

export class Trie {
  root = new TrieNode();

  insert(word: string) {
    let node = this.root;

    for (const char of word) {
      if (!node.children[char]) {
        node.children[char] = new TrieNode();
      }

      node = node.children[char];
      node.words.push(word);
    }
  }

  search(prefix: string, suffix: string, allWords: string[]) {
    // jika hanya suffix
    if (!prefix && suffix) {
      return allWords.filter((word) => word.endsWith(suffix)).slice(0, 100);
    }

    // jika hanya prefix
    if (prefix && !suffix) {
      let node = this.root;

      for (const char of prefix) {
        if (!node.children[char]) return [];
        node = node.children[char];
      }

      return node.words.slice(0, 100);
    }

    // jika prefix + suffix
    if (prefix && suffix) {
      let node = this.root;

      for (const char of prefix) {
        if (!node.children[char]) return [];
        node = node.children[char];
      }

      return node.words.filter((word) => word.endsWith(suffix)).slice(0, 100);
    }

    return [];
  }
}
