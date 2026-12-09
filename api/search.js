const INSTANCES = [
  "https://pipedapi.kavin.rocks",
  "https://pipedapi.leptons.xyz",
  "https://pipedapi.ducks.party",
  "https://api.piped.private.coffee",
  "https://pipedapi.orangenet.cc"
];

export default async function handler(req, res) {
  const { q } = req.query;
  if (!q) return res.status(400).json({ error: "missing q" });

  for (const instance of INSTANCES) {
    try {
      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), 10000);
      const url = `${instance}/search?q=${encodeURIComponent(q)}&filter=videos`;
      const up = await fetch(url, {
        signal: controller.signal,
        headers: { "User-Agent": "Mozilla/5.0" }
      });
      clearTimeout(timeout);
      if (up.ok) {
        const data = await up.json();
        return res.status(200).json(data);
      }
    } catch { continue; }
  }
  res.status(502).json({ error: "All instances failed" });
}   