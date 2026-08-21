import importlib.util
import json
import tempfile
import unittest
from pathlib import Path
from unittest.mock import patch


SCRIPT = Path(__file__).parents[1] / "scripts" / "atlas_image.py"
SPEC = importlib.util.spec_from_file_location("atlas_image", SCRIPT)
assert SPEC and SPEC.loader
atlas_image = importlib.util.module_from_spec(SPEC)
SPEC.loader.exec_module(atlas_image)


class FakeResponse:
    def __init__(self, payload):
        self.payload = payload

    def __enter__(self):
        return self

    def __exit__(self, *_args):
        return False

    def read(self):
        return json.dumps(self.payload).encode("utf-8")


class AtlasImageTests(unittest.TestCase):
    def test_build_payload_encodes_local_image(self):
        with tempfile.NamedTemporaryFile(suffix=".png") as image:
            image.write(b"\x89PNG\r\n\x1a\n")
            image.flush()
            payload = atlas_image.build_payload(
                [image.name], "Describe it", "vision-model", 1024
            )

        self.assertEqual(payload["model"], "vision-model")
        self.assertEqual(payload["max_tokens"], 1024)
        content = payload["messages"][0]["content"]
        self.assertEqual(content[0], {"type": "text", "text": "Describe it"})
        self.assertTrue(
            content[1]["image_url"]["url"].startswith("data:image/png;base64,")
        )

    def test_request_analysis_submits_once(self):
        response = {"choices": [{"message": {"content": "A diagram"}}]}
        with patch.object(
            atlas_image, "urlopen", return_value=FakeResponse(response)
        ) as mocked_open:
            actual = atlas_image.request_analysis(
                {"model": "vision-model", "messages": []},
                "test-key",
                "https://api.atlascloud.ai/v1/",
                12,
            )

        self.assertEqual(actual, response)
        mocked_open.assert_called_once()
        request = mocked_open.call_args.args[0]
        self.assertEqual(
            request.full_url, "https://api.atlascloud.ai/v1/chat/completions"
        )
        self.assertEqual(request.get_method(), "POST")
        self.assertEqual(request.headers["Authorization"], "Bearer test-key")
        self.assertEqual(request.headers["User-agent"], "atlas-image-skill/1.0")

    def test_response_text_supports_text_parts(self):
        response = {
            "choices": [
                {
                    "message": {
                        "content": [
                            {"type": "text", "text": "First"},
                            {"type": "text", "text": "Second"},
                        ]
                    }
                }
            ]
        }
        self.assertEqual(atlas_image.response_text(response), "First\nSecond")

    def test_http_remote_image_is_rejected(self):
        with self.assertRaisesRegex(ValueError, "must use HTTPS"):
            atlas_image.to_image_url("http://example.com/image.png")

    def test_http_base_url_is_rejected_before_request(self):
        with patch.object(atlas_image, "urlopen") as mocked_open:
            with self.assertRaisesRegex(ValueError, "must use HTTPS"):
                atlas_image.request_analysis({}, "test-key", "http://example.com", 12)
        mocked_open.assert_not_called()


if __name__ == "__main__":
    unittest.main()
