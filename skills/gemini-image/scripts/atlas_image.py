#!/usr/bin/env python3
"""Analyze local or remote images with Atlas Cloud's chat completions API."""

from __future__ import annotations

import argparse
import base64
import json
import mimetypes
import os
import sys
from pathlib import Path
from typing import Any
from urllib.error import HTTPError, URLError
from urllib.request import Request, urlopen


DEFAULT_BASE_URL = "https://api.atlascloud.ai/v1"
DEFAULT_MODEL = "qwen/qwen3-vl-235b-a22b-thinking"


def to_image_url(value: str) -> str:
    """Return an HTTPS URL unchanged or encode a local image as a data URL."""
    if value.startswith("https://"):
        return value
    if value.startswith("http://"):
        raise ValueError("Remote images must use HTTPS")

    path = Path(value).expanduser()
    if not path.is_file():
        raise ValueError(f"Image file not found: {path}")

    mime_type, _ = mimetypes.guess_type(path.name)
    if not mime_type or not mime_type.startswith("image/"):
        raise ValueError(f"Unsupported image type: {path.name}")

    encoded = base64.b64encode(path.read_bytes()).decode("ascii")
    return f"data:{mime_type};base64,{encoded}"


def build_payload(
    images: list[str], prompt: str, model: str, max_tokens: int
) -> dict[str, Any]:
    """Build an OpenAI-compatible multimodal chat request."""
    content: list[dict[str, Any]] = [{"type": "text", "text": prompt}]
    content.extend(
        {"type": "image_url", "image_url": {"url": to_image_url(image)}}
        for image in images
    )
    return {
        "model": model,
        "messages": [{"role": "user", "content": content}],
        "max_tokens": max_tokens,
    }


def request_analysis(
    payload: dict[str, Any], api_key: str, base_url: str, timeout: float
) -> dict[str, Any]:
    """Submit exactly one Atlas Cloud request and return its JSON response."""
    if not base_url.startswith("https://"):
        raise ValueError("Atlas Cloud base URL must use HTTPS")
    endpoint = f"{base_url.rstrip('/')}/chat/completions"
    request = Request(
        endpoint,
        data=json.dumps(payload).encode("utf-8"),
        headers={
            "Authorization": f"Bearer {api_key}",
            "Content-Type": "application/json",
            "User-Agent": "atlas-image-skill/1.0",
        },
        method="POST",
    )

    try:
        with urlopen(request, timeout=timeout) as response:
            return json.loads(response.read().decode("utf-8"))
    except HTTPError as exc:
        detail = exc.read().decode("utf-8", errors="replace")[:2000]
        raise RuntimeError(
            f"Atlas Cloud request failed with HTTP {exc.code}: {detail}"
        ) from exc
    except URLError as exc:
        raise RuntimeError(f"Atlas Cloud request failed: {exc.reason}") from exc


def response_text(response: dict[str, Any]) -> str:
    """Extract text from an OpenAI-compatible response."""
    try:
        content = response["choices"][0]["message"]["content"]
    except (KeyError, IndexError, TypeError) as exc:
        raise ValueError(
            "Atlas Cloud response did not contain assistant content"
        ) from exc

    if isinstance(content, str):
        return content
    if isinstance(content, list):
        text_parts = [
            item.get("text", "")
            for item in content
            if isinstance(item, dict) and item.get("type") == "text"
        ]
        if any(text_parts):
            return "\n".join(part for part in text_parts if part)
    raise ValueError("Atlas Cloud response contained unsupported assistant content")


def parse_args(argv: list[str] | None = None) -> argparse.Namespace:
    parser = argparse.ArgumentParser(
        description="Analyze images with an Atlas Cloud vision model."
    )
    parser.add_argument("images", nargs="+", help="Local image paths or HTTPS URLs")
    parser.add_argument("--prompt", required=True, help="Analysis instruction")
    parser.add_argument("--model", default=DEFAULT_MODEL, help="Atlas model ID")
    parser.add_argument(
        "--base-url", default=DEFAULT_BASE_URL, help="Atlas LLM API base URL"
    )
    parser.add_argument("--max-tokens", type=int, default=2048)
    parser.add_argument("--timeout", type=float, default=120.0)
    parser.add_argument("--json", action="store_true", help="Print the full response")
    return parser.parse_args(argv)


def main(argv: list[str] | None = None) -> int:
    args = parse_args(argv)
    api_key = os.environ.get("ATLASCLOUD_API_KEY") or os.environ.get(
        "ATLAS_CLOUD_API_KEY"
    )
    if not api_key:
        print(
            "Set ATLASCLOUD_API_KEY or ATLAS_CLOUD_API_KEY before running.",
            file=sys.stderr,
        )
        return 2
    if args.max_tokens < 512:
        print(
            "--max-tokens must be at least 512 for reasoning models.",
            file=sys.stderr,
        )
        return 2

    try:
        payload = build_payload(args.images, args.prompt, args.model, args.max_tokens)
        response = request_analysis(payload, api_key, args.base_url, args.timeout)
        if args.json:
            print(json.dumps(response, indent=2, ensure_ascii=False))
        else:
            print(response_text(response))
    except (OSError, ValueError, RuntimeError) as exc:
        print(str(exc), file=sys.stderr)
        return 1
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
