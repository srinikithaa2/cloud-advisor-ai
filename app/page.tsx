"use client";

import {
  useState,
  useEffect,
  useRef,
} from "react";

type Message = {
  role: "ai" | "user";
  text: string;
};

export default function Home() {

  const [messages, setMessages] =
    useState<Message[]>([
      {
        role: "ai",
        text:
          "Hi! Tell me about your product or business idea, and I'll help you choose the best cloud platform and architecture.",
      },
    ]);

  const [input, setInput] =
    useState("");

  const [loading, setLoading] =
    useState(false);

  const [
    recommendationLoading,
    setRecommendationLoading,
  ] = useState(false);

  const chatRef =
    useRef<HTMLDivElement>(null);

  // AUTO SCROLL
  useEffect(() => {

    if (chatRef.current) {

      chatRef.current.scrollTop =
        chatRef.current.scrollHeight;

    }

  }, [messages]);

  // SEND MESSAGE
  async function handleSend(
    customInput?: string
  ) {

    const finalInput =
      customInput || input;

    if (!finalInput.trim())
      return;

    const userMessage: Message = {
      role: "user",
      text: finalInput,
    };

    const updatedMessages = [
      ...messages,
      userMessage,
    ];

    setMessages(updatedMessages);

    setInput("");

    setLoading(true);

    try {

      const response =
        await fetch(
          "/api/chat",
          {
            method: "POST",

            headers: {
              "Content-Type":
                "application/json",
            },

            body: JSON.stringify({
              message:
                finalInput,

              sessionId:
                "demo-user",
            }),
          }
        );

      const data =
        await response.json();

      setMessages([
        ...updatedMessages,
        {
          role: "ai",
          text:
            data.message,
        },
      ]);

    } catch (error) {

      console.log(error);

      setMessages([
        ...updatedMessages,
        {
          role: "ai",
          text:
            "Sorry, something went wrong.",
        },
      ]);

    } finally {

      setLoading(false);

    }

  }

  // GENERATE RECOMMENDATION
  async function generateRecommendation() {

    setRecommendationLoading(true);

    try {

      const response =
        await fetch(
          "/api/recommend",
          {
            method: "POST",

            headers: {
              "Content-Type":
                "application/json",
            },

            body: JSON.stringify({
              sessionId:
                "demo-user",
            }),
          }
        );

      const data =
        await response.json();

      setMessages((prev) => [
        ...prev,
        {
          role: "ai",
          text:
            data.recommendation,
        },
      ]);

    } catch (error) {

      console.log(error);

      setMessages((prev) => [
        ...prev,
        {
          role: "ai",
          text:
            "Failed to generate recommendation.",
        },
      ]);

    } finally {

      setRecommendationLoading(false);

    }

  }

  return (

    <main className="min-h-screen bg-gradient-to-br from-slate-900 to-slate-700 p-6">

      <div className="max-w-5xl mx-auto">

        {/* HEADER */}
        <div className="text-center mb-8">

          <h1 className="text-5xl font-bold text-white">

            Cloud Advisor AI

          </h1>

          <p className="text-slate-300 mt-3 text-lg">

            AI-powered cloud recommendation platform

          </p>

        </div>

        {/* CHAT CONTAINER */}
        <div className="bg-white rounded-3xl shadow-2xl h-[750px] flex flex-col overflow-hidden">

          {/* CHAT AREA */}
          <div
            ref={chatRef}
            className="flex-1 overflow-y-auto p-6 space-y-5 bg-slate-50"
          >

            {messages.map(
              (
                message,
                index
              ) => (

                <div
                  key={index}
                  className={`flex ${
                    message.role ===
                    "user"
                      ? "justify-end"
                      : "justify-start"
                  }`}
                >

                  <div
                    className={`max-w-[75%] px-5 py-4 rounded-3xl shadow-sm whitespace-pre-wrap ${
                      message.role ===
                      "user"
                        ? "bg-blue-500 text-white"
                        : "bg-white text-black border"
                    }`}
                  >

                    {message.text}

                  </div>

                </div>

              )
            )}

            {/* CHAT LOADING */}
            {loading && (

              <div className="flex justify-start">

                <div className="bg-white border px-5 py-4 rounded-3xl shadow-sm">

                  Thinking...

                </div>

              </div>

            )}

            {/* RECOMMENDATION LOADING */}
            {recommendationLoading && (

              <div className="flex justify-start">

                <div className="bg-emerald-100 border border-emerald-300 px-5 py-4 rounded-3xl shadow-sm">

                  Generating cloud recommendation...

                </div>

              </div>

            )}

          </div>

          {/* INPUT AREA */}
          <div className="border-t bg-white p-5">

            <div className="flex gap-3">

              {/* RECOMMEND BUTTON */}
              <button
                onClick={
                  generateRecommendation
                }

                className="bg-emerald-500 hover:bg-emerald-600 text-white px-5 py-3 rounded-2xl font-medium transition"
              >

                Generate Recommendation

              </button>

              {/* INPUT */}
              <input
                type="text"

                className="flex-1 border rounded-2xl px-5 py-3 outline-none focus:ring-2 focus:ring-blue-400"

                placeholder="Describe your project or ask anything..."

                value={input}

                onChange={(e) =>
                  setInput(
                    e.target.value
                  )
                }

                onKeyDown={(e) => {

                  if (
                    e.key === "Enter"
                  ) {

                    handleSend();

                  }

                }}
              />

              {/* SEND BUTTON */}
              <button
                onClick={() =>
                  handleSend()
                }

                className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-3 rounded-2xl font-medium transition"
              >

                Send

              </button>

            </div>

          </div>

        </div>

      </div>

    </main>

  );

}