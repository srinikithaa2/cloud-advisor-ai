import { chatSessions }
from "../../../lib/chatMemory";

import {
  buildRecommendationPrompt,
} from "../../../lib/recommendationPrompt";

export async function POST(req) {

  try {

    const body =
      await req.json();

    const {
      sessionId,
    } = body;

    const conversation =
      chatSessions[
        sessionId
      ]
        .map(
          (msg) =>
            `${msg.role}: ${msg.content}`
        )
        .join("\n");

    const prompt =
      buildRecommendationPrompt(
        conversation
      );

    const response =
      await fetch(
        "https://api.groq.com/openai/v1/chat/completions",
        {
          method: "POST",

          headers: {
            "Content-Type":
              "application/json",

            Authorization:
              `Bearer ${process.env.GROQ_API_KEY}`,
          },

          body: JSON.stringify({
            model:
              "llama-3.3-70b-versatile",

            messages: [
              {
                role: "user",

                content:
                  prompt,
              },
            ],
          }),
        }
      );

    const data =
      await response.json();

    const recommendation =
      data?.choices?.[0]
        ?.message?.content;

    return Response.json({
      recommendation,
    });

  } catch (error) {

    console.log(error);

    return Response.json({
      recommendation:
        "Failed to generate recommendation.",
    });

  }

}