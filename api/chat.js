// api/chat.js
export default async function handler(req, res) {
  if (req.method !== "POST") {
    res.status(405).json({ error: "Method not allowed" });
    return;
  }

  const { message } = req.body;
  if (!message) {
    res.status(400).json({ error: "No message provided" });
    return;
  }

  try {
    const q = encodeURIComponent(message);
    const duckApi = `https://api.duckduckgo.com/?q=${q}&format=json&no_html=1&skip_disambig=1`;

    const response = await fetch(duckApi);
    const data = await response.json();

    let reply = "I couldn’t find a direct answer.";
    if (data.AbstractText) {
      reply = data.AbstractText;
    } else if (data.RelatedTopics && data.RelatedTopics.length > 0) {
      reply = data.RelatedTopics[0].Text || reply;
    }

    res.status(200).json({ reply });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to fetch from DuckDuckGo API" });
  }
}
