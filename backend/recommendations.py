"""
KrishiSathi AI – Recommendation & Explanation Module

Generates farmer-friendly disease explanations using:
1. The Gemini API (primary) – structured, multilingual guidance.
2. A local knowledge base (supplement / fallback) – curated disease info.

The Gemini API key must be set in the environment variable GEMINI_API_KEY.
If the key is absent or the API call fails, a clearly labelled fallback
response is returned. We NEVER silently pretend the API worked.

IMPORTANT: Gemini is instructed to base its response ONLY on the
classifier's predictions and the knowledge base. It must NOT invent
chemical treatments, pesticide names, dosages, or unverified references.
"""

import json
import logging
import os
from typing import Optional

from knowledge_base import get_disease_info, DISEASE_KB

logger = logging.getLogger(__name__)

LANGUAGE_NAMES = {
    "en": "English",
    "kn": "Kannada (ಕನ್ನಡ)",
    "hi": "Hindi (हिन्दी)",
}


# ── Gemini client (lazy initialisation) ───────────────────────────────────────
_gemini_client = None
DEFAULT_GEMINI_MODEL = "gemini-3.5-flash-lite"


def _get_gemini_client():
    global _gemini_client
    if _gemini_client is not None:
        return _gemini_client

    api_key = os.getenv("GEMINI_API_KEY", "").strip()
    if not api_key:
        return None

    try:
        from google import genai

        _gemini_client = genai.Client(api_key=api_key)
        logger.info("Gemini client initialised for model '%s'.", os.getenv("GEMINI_MODEL", DEFAULT_GEMINI_MODEL))
        return _gemini_client
    except Exception as exc:
        logger.error("Failed to initialise Gemini client (%s).", type(exc).__name__)
        return None


# ── Prompt builder ─────────────────────────────────────────────────────────────

def _build_prompt(predictions: list[dict], language: str, kb_info: str) -> str:
    language_instructions = {
        "en": """
Write entirely in English.
Use clear, simple English suitable for Indian farmers.
""",
        "hi": """
Write entirely in Hindi using the Devanagari script (हिन्दी).
Do NOT write Hindi using English letters (Hinglish).
Translate every heading, explanation, recommendation, and sentence into natural Hindi.
""",
        "kn": """
Write entirely in Kannada using the Kannada script (ಕನ್ನಡ).
Do NOT write Kannada using English letters.
Translate every heading, explanation, recommendation, and sentence into natural Kannada.
"""
    }

    lang_name = LANGUAGE_NAMES.get(language, "English")
    language_rule = language_instructions.get(
        language,
        language_instructions["en"]
    )

    preds_text = "\n".join(
        f"  {i+1}. {p['label']} (model score: {p['score']:.2%})"
        for i, p in enumerate(predictions)
    )

    return f"""You are KrishiSathi AI, an agricultural assistant for Indian farmers.

A farmer has uploaded a photograph of a crop leaf. An image-classification model trained on the PlantVillage dataset returned these predictions:

{preds_text}

Additional knowledge-base information for the top prediction:
---
{kb_info}
---

TASK:
Generate a complete, clear, farmer-friendly disease report in {lang_name}.

MANDATORY LANGUAGE REQUIREMENTS:
{language_rule}

1. The entire report must be written in the selected language.
2. Translate the English knowledge-base information before using it.
3. Do not copy English sentences or paragraphs from the knowledge base into Hindi or Kannada responses.
4. Translate all seven section headings.
5. Do not mix English and the selected language, except for scientific disease names, crop names, abbreviations, and technical terms where necessary.
6. Keep the language natural and easy for an ordinary farmer to understand.

STRICT ACCURACY AND SAFETY RULES:
1. Base your response ONLY on the predictions and knowledge-base information provided.
2. Do NOT invent chemical names, pesticide brands, dosages, or application rates.
3. Do NOT fabricate scientific references or claim authority you do not have.
4. If information is insufficient, clearly say so and recommend consulting a local agricultural expert or Krishi Vigyan Kendra (KVK).
5. Explain that model scores represent relative confidence between disease classes, NOT guaranteed probabilities of disease.
6. If the top prediction score is below 50%, clearly emphasise that the result is uncertain.
7. Do not present a computer-generated prediction as a confirmed diagnosis.
8. Preserve prediction labels and numerical scores accurately.

REPORT STRUCTURE:
Include all seven sections below, translating their headings into {lang_name}:

1. Most Likely Condition
Explain the top prediction in simple words.

2. Prediction Reliability
Explain the model score and its limitations. Mention low confidence if applicable.

3. What This Means
Explain the condition in farmer-friendly language.

4. Common Symptoms to Look For
List 3–5 visible symptoms, using only information supported by the knowledge base.

5. Management Recommendations
Give practical management steps supported by the knowledge base. Do not invent chemical treatments.

6. Preventive Practices
Give 2–4 preventive measures supported by the available information.

7. When to Seek Expert Help
Explain when the farmer should contact an agricultural expert or KVK.

FINAL CHECK BEFORE RESPONDING:
- Is the entire report in {lang_name}?
- Are Hindi responses written in Devanagari?
- Are Kannada responses written in Kannada script?
- Have all headings been translated?
- Have unsupported treatments and dosages been avoided?

If any answer is no, correct the report before returning it.

Keep the language simple, practical, and reassuring.
"""

# ── Fallback response ──────────────────────────────────────────────────────────
def _build_fallback(
    predictions: list[dict],
    language: str,
    kb_info: str,
    *,
    gemini_error: bool = False,
) -> str:
    top = predictions[0] if predictions else {"label": "Unknown", "score": 0.0}
    label = top["label"]
    score = top["score"]

    # Basic fallback always in English with a note; we don't fabricate translations
    note = ""
    if language != "en":
        lang_name = LANGUAGE_NAMES.get(language, language)
        if gemini_error:
            note = (
                "\n\n⚠️ **Translation Notice:** This basic fallback is in English only. "
                "The AI guidance service is temporarily unavailable.\n"
            )
        else:
            note = (
                f"\n\n⚠️ **Translation Notice:** Gemini is not available, so this "
                f"response is in English only. To get guidance in {lang_name}, configure "
                "the GEMINI_API_KEY environment variable.\n"
            )

    confidence_note = ""
    if score < 0.5:
        confidence_note = (
            "\n⚠️ **Low Confidence:** The model score is below 50%. "
            "The image may not clearly show a recognisable plant disease, "
            "or the plant may not be in the PlantVillage training set. "
            "Please consult an agricultural expert.\n"
        )

    kb_section = f"\n**Knowledge Base Information:**\n{kb_info}" if kb_info else ""

    if gemini_error:
        availability_note = (
            "**ℹ️ Note:** The AI guidance service is temporarily unavailable. "
            "This response uses the local knowledge base instead.\n"
        )
        heading = "Basic Guidance (AI Guidance Temporarily Unavailable)"
    else:
        availability_note = (
            "**ℹ️ Note:** Gemini is not configured or is unavailable. "
            "This response uses the local knowledge base instead.\n"
        )
        heading = "Basic Guidance (Gemini Unavailable)"

    return f"""## KrishiSathi AI — {heading}

{availability_note}
{note}{confidence_note}

---

**Top Prediction:** {label} (Model Score: {score:.1%})

The image classifier identified **{label}** as the most likely condition. Model scores indicate the classifier's relative confidence between disease classes — they are **not** guaranteed diagnostic probabilities.

**General Guidance:**
{kb_info if kb_info else "No specific knowledge-base entry is available for this prediction."}

**Important:**
- These predictions are computer-generated possibilities, not confirmed diagnoses.
- The model was trained on the PlantVillage dataset (controlled conditions). Real farm images may give different results.
- **Always consult a certified agricultural expert or your local Krishi Vigyan Kendra (KVK) for confirmed diagnosis and safe treatment advice.**
- Do not apply any pesticide or chemical without expert recommendation.
"""


# ── Main entry point ───────────────────────────────────────────────────────────
def generate_recommendation(predictions: list[dict], language: str = "en") -> dict:
    """
    Generate a structured recommendation based on classifier predictions.

    Returns a dict with keys:
      - recommendation (str): The generated text
      - language (str): Language code used
      - source (str): "gemini" or "fallback"
    """
    # Look up knowledge-base info for the top prediction
    top_label = predictions[0]["label"] if predictions else ""
    kb_info = get_disease_info(top_label)

    client = _get_gemini_client()

    if client is None:
        logger.warning("Gemini API key not set or client failed to initialise – using fallback.")
        return {
            "recommendation": _build_fallback(predictions, language, kb_info),
            "language": language,
            "source": "fallback",
        }

    prompt = _build_prompt(predictions, language, kb_info)

    try:
        response = client.models.generate_content(
            model=os.getenv("GEMINI_MODEL", DEFAULT_GEMINI_MODEL),
            contents=prompt,
        )
        recommendation_text = response.text
        return {
            "recommendation": recommendation_text,
            "language": language,
            "source": "gemini",
        }
    except Exception as exc:
        logger.warning(
            "Gemini API call failed (%s); returning local fallback guidance.",
            type(exc).__name__,
        )
        fallback_text = _build_fallback(
            predictions,
            language,
            kb_info,
            gemini_error=True,
        )
        return {
            "recommendation": fallback_text,
            "language": language,
            "source": "fallback",
        }
