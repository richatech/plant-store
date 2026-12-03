import { useState } from "react";

const starterPrompts = [
  "How often should I water my snake plant?",
  "Does my monstera need bright light?",
  "How do I fix yellow leaves?",
  "What plant care routine should I follow?",
];

function fallbackPlantAnswer(question) {
  const normalized = question.toLowerCase();

  if (normalized.includes("water") || normalized.includes("watering")) {
    if (normalized.includes("snake")) {
      return "Snake plants prefer infrequent watering. Let the soil dry out almost completely between waterings, usually every 2–3 weeks indoors, and avoid overwatering.";
    }
    if (normalized.includes("monstera")) {
      return "Monsteras like evenly moist soil, not soggy soil. Water when the top inch of soil feels slightly dry, usually around once a week depending on light and season.";
    }
    return "Most houseplants do best when you water only after the top layer of soil dries. Check the soil instead of following a rigid schedule.";
  }

  if (normalized.includes("light") || normalized.includes("sun") || normalized.includes("bright")) {
    if (normalized.includes("monstera")) {
      return "Monsteras thrive in bright, indirect light. A little gentle morning sun is ideal, but harsh afternoon sun can scorch the leaves.";
    }
    if (normalized.includes("snake")) {
      return "Snake plants are adaptable and can handle low to bright indirect light, though they grow best in moderate to bright indirect light.";
    }
    return "Most indoor plants prefer bright, indirect light. Too much direct sunlight can scorch leaves, while too little light can make growth weak and leggy.";
  }

  if (normalized.includes("yellow") || normalized.includes("brown")) {
    return "Yellowing leaves often point to overwatering or poor drainage, while brown tips can be caused by low humidity, underwatering, or salt buildup. Check the watering routine and drainage first.";
  }

  if (normalized.includes("care") || normalized.includes("beginner")) {
    return "General plant care starts with the right light, moderate watering, drainage, and attention to leaf color. Keep conditions consistent and avoid sudden changes in temperature or placement.";
  }

  return "I can help with basic plant care topics such as watering, light, soil, feeding, and common plant issues for beginners and indoor plant lovers.";
}

export default function PlantAssistantChat() {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [messages, setMessages] = useState([
    {
      role: "assistant",
      text: "Hi! I can help with watering, light, soil, and plant care tips.",
    },
  ]);

  const sendMessage = async (questionText = input) => {
    const trimmed = questionText.trim();

    if (!trimmed || isLoading) {
      return;
    }

    setMessages((prev) => [...prev, { role: "user", text: trimmed }]);
    setInput("");
    setIsLoading(true);

    try {
      const response = await fetch("http://localhost:8000/api/plants/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ question: trimmed }),
      });

      const data = await response.json();
      const answer = response.ok && data.answer ? data.answer : fallbackPlantAnswer(trimmed);

      setMessages((prev) => [...prev, { role: "assistant", text: answer }]);
    } catch (error) {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          text: fallbackPlantAnswer(trimmed),
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed bottom-5 right-5 z-50">
      {isOpen ? (
        <div className="w-[360px] overflow-hidden rounded-[26px] border border-[#d9e7dc] bg-white shadow-[0_30px_80px_rgba(20,38,29,0.18)]">
          <div className="flex items-center justify-between bg-[#173c2d] px-4 py-3 text-white">
            <div>
              <p className="text-[10px] font-medium uppercase tracking-[0.26em] text-[#dff2e0]">
                Plant assistant
              </p>
              <h3 className="mt-1 text-base font-semibold">Ask a plant question</h3>
            </div>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              className="rounded-full border border-white/20 px-2 py-1 text-xs text-[#ebf7ec]"
            >
              Close
            </button>
          </div>

          <div className="max-h-[420px] space-y-3 overflow-y-auto bg-[#f7f9f4] p-4">
            {messages.map((message, index) => (
              <div
                key={`${message.role}-${index}`}
                className={`max-w-[85%] rounded-2xl px-3 py-2 text-sm leading-6 ${
                  message.role === "assistant"
                    ? "bg-white text-stone-700"
                    : "ml-auto bg-[#dfeee2] text-[#153f2d]"
                }`}
              >
                {message.text}
              </div>
            ))}

            {isLoading ? (
              <div className="max-w-[85%] rounded-2xl bg-white px-3 py-2 text-sm text-stone-600">
                Thinking…
              </div>
            ) : null}
          </div>

          <div className="border-t border-[#e8ecdf] bg-white p-3">
            <div className="mb-3 flex flex-wrap gap-2">
              {starterPrompts.map((prompt) => (
                <button
                  key={prompt}
                  type="button"
                  onClick={() => sendMessage(prompt)}
                  className="rounded-full border border-[#d7e6d9] bg-[#f4faf3] px-2.5 py-1.5 text-[11px] text-[#224c3d] transition hover:bg-[#ecf7ee]"
                >
                  {prompt}
                </button>
              ))}
            </div>

            <form
              onSubmit={(event) => {
                event.preventDefault();
                sendMessage();
              }}
              className="flex gap-2"
            >
              <input
                type="text"
                value={input}
                onChange={(event) => setInput(event.target.value)}
                placeholder="Ask about your plant…"
                className="flex-1 rounded-full border border-[#dfe5dc] bg-[#f5f8f4] px-3 py-2 text-sm text-stone-700 outline-none ring-0 placeholder:text-stone-400 focus:border-[#a9c7af]"
              />
              <button
                type="submit"
                disabled={isLoading}
                className="rounded-full bg-[#173c2d] px-4 py-2 text-sm font-medium text-white disabled:cursor-not-allowed disabled:opacity-60"
              >
                Send
              </button>
            </form>
          </div>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => setIsOpen(true)}
          className="flex items-center gap-2 rounded-full bg-[#173c2d] px-5 py-3 text-sm font-semibold text-white shadow-[0_18px_40px_rgba(23,60,45,0.3)] transition hover:bg-[#1d493b]"
        >
          <span className="text-lg">🌿</span>
          Plant Assistant
        </button>
      )}
    </div>
  );
}
