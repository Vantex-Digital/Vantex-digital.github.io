// Free Cloudflare Worker -> Stores Project Brief inquiries into leads.json on GitHub
const cors = env => ({
  "Access-Control-Allow-Origin": env.ALLOWED_ORIGIN || "*",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type",
  "Content-Type": "application/json"
});
const enc = s => btoa(String.fromCharCode(...new TextEncoder().encode(s)));
const dec = b => new TextDecoder().decode(Uint8Array.from(atob(b.replace(/\s/g, "")), c => c.charCodeAt(0)));

export default {
  async fetch(request, env) {
    const h = cors(env);
    if (request.method === "OPTIONS") return new Response(null, { status: 204, headers: h });
    if (request.method !== "POST") return new Response(JSON.stringify({ error: "Method not allowed" }), { status: 405, headers: h });
    try {
      const b = await request.json();
      const clean = (v, n = 300) => String(v || "").trim().slice(0, n);
      if (!clean(b.name, 80) || !clean(b.email, 120)) return new Response(JSON.stringify({ error: "Name and email required" }), { status: 400, headers: h });
      const path = env.GITHUB_PATH || "leads.json", branch = env.GITHUB_BRANCH || "main";
      const ghH = { "Authorization": `Bearer ${env.GITHUB_TOKEN}`, "Accept": "application/vnd.github+json", "User-Agent": "Vantex-Worker/1.0" };
      const getR = await fetch(`https://api.github.com/repos/${env.GITHUB_REPO}/contents/${path}?ref=${branch}`, { headers: ghH });
      if (!getR.ok) throw new Error("GitHub GET " + getR.status);
      const file = await getR.json();
      const list = JSON.parse(dec(file.content));
      list.unshift({ name: clean(b.name, 80), email: clean(b.email, 120), brand: clean(b.brand, 100), goal: clean(b.goal, 80), message: clean(b.message, 800), submittedAt: new Date().toISOString() });
      const putR = await fetch(`https://api.github.com/repos/${env.GITHUB_REPO}/contents/${path}`, {
        method: "PUT", headers: { ...ghH, "Content-Type": "application/json" },
        body: JSON.stringify({ message: `New lead from ${clean(b.name, 50)}`, content: enc(JSON.stringify(list, null, 2)), sha: file.sha, branch })
      });
      if (!putR.ok) throw new Error("GitHub PUT " + putR.status);
      return new Response(JSON.stringify({ ok: true }), { status: 201, headers: h });
    } catch (err) {
      return new Response(JSON.stringify({ error: err.message }), { status: 500, headers: h });
    }
  }
};
