import { createServerFn } from "@tanstack/react-start";

export type StylistPick = {
  look: string;
  why: string;
  trend: string;
};

export type StylistBrief = {
  headline: string;
  tip: string;
  picks: StylistPick[];
};

type StylistInput = {
  city?: string | null;
  weather?: string | null;
  tempC?: number | null;
  humidity?: number | null;
  wardrobe?: string[] | null;
  question?: string | null;
};

const FALLBACK: StylistBrief = {
  headline: "Keep it light and layered",
  tip: "Low contrast, high texture — linen against knit always reads expensive.",
  picks: [],
};

export const getStylistBrief = createServerFn({ method: "POST" })
  .inputValidator((input: StylistInput) => input ?? {})
  .handler(async ({ data }): Promise<StylistBrief> => {
    const key = process.env["GEMINI_API_KEY"];
    if (!key) return FALLBACK;

    const prompt = [
      "You are a Gen-Z fashion stylist for a digital wardrobe app.",
      data.city ? `User location: ${data.city}.` : "",
      data.weather
        ? `Weather right now: ${data.weather}, ${data.tempC ?? "?"}°C, humidity ${data.humidity ?? "?"}%.`
        : "",
      data.wardrobe?.length ? `Their wardrobe: ${data.wardrobe.join(", ")}.` : "",
      data.question ? `They asked: "${data.question}".` : "",
      "Use current fashion trends relevant to their region and season.",
      "Reply as JSON only.",
    ]
      .filter(Boolean)
      .join(" ");

    const res = await fetch(
      "https://generativelanguage.googleapis.com/v1beta/models/gemini-3.7-flash:generateContent",
      {
        method: "POST",
        headers: { "Content-Type": "application/json", "x-goog-api-key": key },
        body: JSON.stringify({
          contents: [{ role: "user", parts: [{ text: prompt }] }],
          generationConfig: {
            responseMimeType: "application/json",
            responseSchema: {
              type: "OBJECT",
              properties: {
                headline: { type: "STRING" },
                tip: { type: "STRING" },
                picks: {
                  type: "ARRAY",
                  items: {
                    type: "OBJECT",
                    properties: {
                      look: { type: "STRING" },
                      why: { type: "STRING" },
                      trend: { type: "STRING" },
                    },
                    required: ["look", "why", "trend"],
                  },
                },
              },
              required: ["headline", "tip", "picks"],
            },
          },
        }),
      },
    );

    if (!res.ok) return FALLBACK;
    const json = (await res.json()) as {
      candidates?: { content?: { parts?: { text?: string }[] } }[];
    };
    const text = json.candidates?.[0]?.content?.parts?.[0]?.text;
    if (!text) return FALLBACK;
    try {
      const parsed = JSON.parse(text) as StylistBrief;
      return {
        headline: parsed.headline ?? FALLBACK.headline,
        tip: parsed.tip ?? FALLBACK.tip,
        picks: Array.isArray(parsed.picks) ? parsed.picks.slice(0, 3) : [],
      };
    } catch {
      return FALLBACK;
    }
  });
