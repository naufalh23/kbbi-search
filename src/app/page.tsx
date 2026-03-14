"use client";

import { useEffect, useState } from "react";

export default function Home() {
  const [prefix, setPrefix] = useState("");
  const [suffix, setSuffix] = useState("");
  const [words, setWords] = useState<string[] | Record<string, string[]>>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const delay = setTimeout(async () => {
      // jika keduanya kosong jangan search
      if (!prefix && !suffix) {
        setWords([]);
        return;
      }

      const res = await fetch(`/api/search?prefix=${prefix}&suffix=${suffix}`);

      const data = await res.json();

      setWords(data);
    }, 300);

    return () => clearTimeout(delay);
  }, [prefix, suffix]);

  const highlight = (word: string) => {
    let middle = word;

    if (prefix && word.startsWith(prefix)) {
      middle = middle.slice(prefix.length);
    }

    if (suffix && word.endsWith(suffix)) {
      middle = middle.slice(0, middle.length - suffix.length);
    }

    return (
      <>
        {prefix && <b>{prefix}</b>}
        {middle}
        {suffix && <b>{suffix}</b>}
      </>
    );
  };

  return (
    <main className="max-w-5xl mx-auto p-10">
      <h1 className="text-3xl font-bold mb-6">KBBI Searching</h1>

      <div className="flex gap-4 mb-4">
        <input
          className="border p-2 rounded w-full"
          placeholder="Huruf awal (contoh: ber)"
          value={prefix}
          onChange={(e) => setPrefix(e.target.value)}
        />

        <input
          className="border p-2 rounded w-full"
          placeholder="Huruf akhir opsional"
          value={suffix}
          onChange={(e) => setSuffix(e.target.value)}
        />
      </div>

      <div className="mb-4 text-sm text-gray-500">
        {loading && "Mencari..."}

        {!loading &&
          (Array.isArray(words)
            ? words.length > 0 && `${words.length} kata ditemukan`
            : Object.keys(words).length > 0 && "hasil ditemukan")}
      </div>

      <div className="space-y-6">
        {/* Jika hasil berupa array */}
        {Array.isArray(words) && (
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-3">
            {words.map((word, i) => (
              <div
                key={i}
                className="border rounded-lg p-3 text-center shadow-sm hover:shadow transition bg-white text-amber-800"
              >
                {highlight(word)}
              </div>
            ))}
          </div>
        )}

        {/* Jika hasil berupa object (suffix search grouped) */}
        {!Array.isArray(words) &&
          Object.entries(words).map(([letter, list]) => (
            <div key={letter}>
              <h2 className="font-bold text-lg mb-2 uppercase text-amber-700">
                {letter}
              </h2>

              <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-3">
                {(list as string[]).map((word, i) => (
                  <div
                    key={i}
                    className="border rounded-lg p-3 text-center shadow-sm hover:shadow transition bg-white text-amber-800"
                  >
                    {highlight(word)}
                  </div>
                ))}
              </div>
            </div>
          ))}
      </div>
    </main>
  );
}
