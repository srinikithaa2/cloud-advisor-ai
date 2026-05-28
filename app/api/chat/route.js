import { systemPrompt }
from "../../../lib/systemPrompt";

import { chatSessions }
from "../../../lib/chatMemory";

export async function POST(req) {

  try {

    const body =
      await req.json();

    const {
      message,
      sessionId,
    } = body;

    // CREATE SESSION
    if (
      !chatSessions[
        sessionId
      ]
    ) {

      chatSessions[
        sessionId
      ] = [
        {
          role: "system",
          content:
            systemPrompt,
        },
      ];

    }

    // SAVE USER MESSAGE
    chatSessions[
      sessionId
    ].push({
      role: "user",
      content: message,
    });

    // GROQ API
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

            messages:
              chatSessions[
                sessionId
              ],

            temperature: 0.7,
          }),
        }
      );

    const data =
      await response.json();

    console.log(data);

    const aiMessage =
      data?.choices?.[0]
        ?.message?.content;

    // SAVE AI RESPONSE
    chatSessions[
      sessionId
    ].push({
      role: "assistant",
      content:
        aiMessage,
    });

    return Response.json({
      message:
        aiMessage ||
        "No response generated.",
    });

  } catch (error) {

    console.log(error);

    return Response.json({
      message:
        "AI failed to respond.",
    });

  }

}