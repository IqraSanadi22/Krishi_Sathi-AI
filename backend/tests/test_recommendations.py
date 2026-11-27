import recommendations


class FailingGeminiClient:
    class Models:
        def generate_content(self, **_kwargs):
            raise RuntimeError("GEMINI_SECRET_NEVER_SHOW upstream diagnostics")

    models = Models()


def test_gemini_uses_supported_configurable_model(monkeypatch):
    calls = {}

    class SuccessfulModels:
        def generate_content(self, **kwargs):
            calls.update(kwargs)
            return type("Response", (), {"text": "Advice in English."})()

    class SuccessfulClient:
        models = SuccessfulModels()

    monkeypatch.setattr(recommendations, "_get_gemini_client", lambda: SuccessfulClient())
    monkeypatch.setattr(recommendations, "get_disease_info", lambda _label: "Crop guidance.")
    monkeypatch.setenv("GEMINI_MODEL", "gemini-test-model")

    result = recommendations.generate_recommendation(
        [{"label": "tomato___healthy", "score": 0.91}],
        language="en",
    )

    assert result["source"] == "gemini"
    assert result["recommendation"] == "Advice in English."
    assert calls["model"] == "gemini-test-model"
    assert "tomato___healthy" in calls["contents"]


def test_gemini_failure_returns_fallback_without_raw_exception(monkeypatch):
    monkeypatch.setattr(
        recommendations,
        "_get_gemini_client",
        lambda: FailingGeminiClient(),
    )
    monkeypatch.setattr(
        recommendations,
        "get_disease_info",
        lambda _label: "Use general crop monitoring and consult a local expert.",
    )

    result = recommendations.generate_recommendation(
        [{"label": "tomato___healthy", "score": 0.91}],
        language="en",
    )

    assert result["source"] == "fallback"
    assert "temporarily unavailable" in result["recommendation"].lower()
    assert "GEMINI_SECRET_NEVER_SHOW" not in result["recommendation"]
    assert "upstream diagnostics" not in result["recommendation"]
