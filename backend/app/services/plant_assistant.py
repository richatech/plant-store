import json
from urllib import error, request

from app.database import settings


def _fallback_answer(question: str) -> str:
    if not question or not question.strip():
        return "Please ask a question about watering, light, soil, or general plant care."

    q = question.lower()

    if "water" in q or "watering" in q:
        if "snake" in q:
            return "Snake plants prefer infrequent watering. Let the soil dry out almost completely between waterings, usually every 2–3 weeks indoors, and avoid overwatering."
        if "monstera" in q:
            return "Monsteras like evenly moist soil, not soggy soil. Water when the top inch of soil feels slightly dry, usually around once a week depending on light and season."
        return "Most houseplants do best when you water only after the top layer of soil dries. Check the soil instead of following a fixed schedule."

    if "light" in q or "sun" in q or "bright" in q:
        if "monstera" in q:
            return "Monsteras thrive in bright, indirect light. A little gentle morning sun is ideal, but harsh afternoon sun can scorch the leaves."
        if "snake" in q:
            return "Snake plants are adaptable and can handle low to bright indirect light, though they grow best in moderate to bright indirect light."
        return "Most indoor plants prefer bright, indirect light. Too much direct sunlight can scorch leaves, while too little light can make growth weak and leggy."

    if "fertil" in q or "feed" in q:
        return "Feed plants during active growth in spring and summer with a balanced houseplant fertilizer every 4–6 weeks. Avoid heavy feeding in winter."

    if "soil" in q or "repot" in q or "pot" in q:
        return "Healthy roots need well-draining soil and enough room to grow. Repot when roots start circling the pot or when growth slows, usually every 1–2 years for many houseplants."

    if "leaf" in q and ("yellow" in q or "brown" in q):
        return "Yellowing leaves often mean overwatering or poor drainage, while brown tips can come from low humidity, underwatering, or salt buildup. Check watering habits and drainage first."

    if "care" in q or "beginner" in q:
        return "General plant care starts with the right light, moderate watering, drainage, and a little attention to leaf color. Keep conditions consistent and avoid sudden temperature swings."

    return "I can help with general plant care topics like watering, light, soil, feeding, and common plant problems. For example, I can suggest routines for snake plants, monstera, and other beginner-friendly houseplants."


def _call_gemini(question: str) -> str | None:
    api_key = settings.GEMINI_API_KEY
    if not api_key:
        return None

    model_names = [
        "gemini-2.5-flash",
    ]

    for model_name in model_names:
        url = (
            "https://generativelanguage.googleapis.com/v1beta/models/"
            f"{model_name}:generateContent?key={api_key}"
        )
        payload = {
            "contents": [
                {
                    "parts": [
                        {
                            "text": (
                                "You are a helpful plant care expert. Answer clearly, briefly, and practically. "
                                f"Question: {question}"
                            )
                        }
                    ]
                }
            ],
            "generationConfig": {
                "temperature": 0.4,
                "maxOutputTokens": 250,
            },
        }

        try:
            data = json.dumps(payload).encode("utf-8")
            request_obj = request.Request(
                url,
                data=data,
                headers={"Content-Type": "application/json"},
                method="POST",
            )
            with request.urlopen(request_obj, timeout=20) as response:
                result = json.loads(response.read().decode("utf-8"))

            candidates = result.get("candidates") or []
            if not candidates:
                continue

            parts = candidates[0].get("content", {}).get("parts") or []
            for part in parts:
                if isinstance(part, dict) and part.get("text"):
                    return part["text"].strip()

            return None
        except (error.URLError, error.HTTPError, ValueError, TypeError, KeyError):
            continue

    return None


def answer_plant_question(question: str) -> str:
    """Return a plant-care answer using Gemini when available and a fallback otherwise."""
    cleaned = (question or "").strip()
    if not cleaned:
        return _fallback_answer(cleaned)

    llm_answer = _call_gemini(cleaned)
    if llm_answer:
        return llm_answer

    if settings.GEMINI_API_KEY:
        return (
            "I couldn’t reach the Gemini API right now, so I’m giving you the best plant-care guidance "
            "available locally. "
            + _fallback_answer(cleaned)
        )

    return _fallback_answer(cleaned)
