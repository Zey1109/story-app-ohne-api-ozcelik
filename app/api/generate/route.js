export async function POST(req) {
  try {
    const { prompt } = await req.json();

    if (!prompt || typeof prompt !== "string") {
      return Response.json({ error: "prompt fehlt" }, { status: 400 });
    }

    // Platzhalter-Antwort (erstmal ohne OpenAI)
    return Response.json({
      ok: true,
      receivedPrompt: prompt,
      story: `Hier ist deine Story zu: "${prompt}"`,
    });
  } catch (e) {
    return Response.json({ error: "Serverfehler" }, { status: 500 });
  }
}
