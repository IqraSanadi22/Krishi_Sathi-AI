from io import BytesIO

import pytest
from fastapi.testclient import TestClient
from PIL import Image

import main


@pytest.fixture
def client(monkeypatch):
    monkeypatch.setattr(main, "load_model", lambda: None)
    with TestClient(main.app) as test_client:
        yield test_client


def make_png() -> bytes:
    buffer = BytesIO()
    Image.new("RGB", (2, 2), color="green").save(buffer, format="PNG")
    return buffer.getvalue()


def test_health_endpoint(client):
    response = client.get("/health")

    assert response.status_code == 200
    assert response.json()["status"] == "ok"


def test_rejects_unsupported_mime_type(client):
    response = client.post(
        "/predict",
        files={"file": ("notes.txt", b"not an image", "text/plain")},
    )

    assert response.status_code == 422
    assert "JPEG, PNG, WebP, or GIF" in response.json()["detail"]


def test_rejects_unreadable_image_bytes_as_client_error(client):
    response = client.post(
        "/predict",
        files={"file": ("leaf.jpg", b"not an image", "image/jpeg")},
    )

    assert response.status_code == 422
    assert response.json()["detail"].startswith("Invalid or unreadable image")


def test_rejects_oversized_upload_before_inference(client, monkeypatch):
    def fail_if_called(_contents):
        pytest.fail("Oversized uploads must be rejected before inference.")

    monkeypatch.setattr(main, "predict_disease", fail_if_called)
    too_large = b"x" * (main.MAX_FILE_SIZE_BYTES + 1)

    response = client.post(
        "/predict",
        files={"file": ("leaf.png", too_large, "image/png")},
    )

    assert response.status_code == 413


def test_accepts_supported_image_and_returns_predictions(client, monkeypatch):
    monkeypatch.setattr(
        main,
        "predict_disease",
        lambda _contents: [{"label": "tomato___healthy", "score": 0.91}],
    )

    response = client.post(
        "/predict",
        files={"file": ("leaf.png", make_png(), "image/png")},
    )

    assert response.status_code == 200
    assert response.json()["predictions"] == [
        {"label": "tomato___healthy", "score": 0.91}
    ]


def test_cors_origins_are_configurable_and_normalized():
    assert main.parse_cors_origins(" https://farm.example/ , https://admin.example ") == [
        "https://farm.example",
        "https://admin.example",
    ]


def test_cors_defaults_to_local_development_origins():
    assert main.parse_cors_origins("") == [
        "http://localhost:5173",
        "http://127.0.0.1:5173",
    ]


def test_cors_preflight_allows_configured_local_frontend(client):
    response = client.options(
        "/predict",
        headers={
            "Origin": "http://localhost:5173",
            "Access-Control-Request-Method": "POST",
        },
    )

    assert response.status_code == 200
    assert response.headers["access-control-allow-origin"] == "http://localhost:5173"
