import OpenAI from "openai";

export async function POST(req) {
  try {
    const { prompt } = await req.json();

    const client = new OpenAI({
      apiKey: process.env.OPENAI_API_KEY,
    });

    const result = await client.images.generate({
      model: "gpt-image-1",
      prompt: prompt,
      size: "1024x1024",
    });

    return Response.json({
      imageUrl: result.data[0].url,
    });
  } catch (error) {
    console.error("IMAGE ROUTE ERROR:", error);
    return Response.json(
      { error: "Bild konnte nicht erzeugt werden" },
      { status: 500 }
    );
  }
}

