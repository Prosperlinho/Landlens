export default async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).json({ error: "POST only" });
  const key = process.env.GEMINI_API_KEY;
  if (!key) return res.status(503).json({ error: "AI not configured" });
  const { text, docType, seller } = req.body || {};
  if (!text || text.length < 30) return res.status(400).json({ error: "No document text" });
  const prompt = `You are LandLens, a Nigerian land-document explainer. Analyze this ${docType || "land"} document${seller ? ` being sold by "${seller}"` : ""}. Reply in plain English, max 180 words, in exactly this structure:
SUMMARY: 2 sentences, what this document is and who it names.
RISKS: up to 4 short bullet risks specific to THIS document's wording (missing consent, photocopy, name mismatch, pressure, unregistered survey). If none, say "No specific risks in the wording."
NEXT STEP: one sentence, the single most important verification.
Document text:
"""${String(text).slice(0, 6000)}"""`;
  try {
    let j = null;
    for (const model of ["gemini-2.5-flash", "gemini-2.0-flash", "gemini-flash-latest"]) {
      const r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${key}`, {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ contents: [{ parts: [{ text: prompt }] }] }),
      });
      j = await r.json();
      if (j?.candidates?.[0]?.content?.parts?.length) break;
    }
    const out = j?.candidates?.[0]?.content?.parts?.map(p => p.text).join("") || "";
    if (!out) return res.status(502).json({ error: "AI returned nothing", detail: j?.error?.message || j?.promptFeedback?.blockReason || "unknown" });
    return res.status(200).json({ analysis: out });
  } catch (e) { return res.status(502).json({ error: "AI request failed" }); }
}
