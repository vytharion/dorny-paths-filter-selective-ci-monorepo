from worker import format_header


def test_format_header_emits_name_and_count():
    assert format_header("py-worker", 3) == "py-worker x3"
