import ast
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
DIST_DIR = ROOT / "dash_mantine_components"
MAIN_BUNDLE = DIST_DIR / "dash_mantine_components.js"
INIT_FILE = DIST_DIR / "__init__.py"


def _read_manifest_chunks():
    tree = ast.parse(INIT_FILE.read_text(encoding="utf-8"))
    values = {}
    for node in tree.body:
        if isinstance(node, ast.Assign):
            for target in node.targets:
                if isinstance(target, ast.Name) and target.id in (
                    "async_resources",
                    "shared_chunks",
                ):
                    values[target.id] = node.value
    async_resources = ast.literal_eval(values["async_resources"])
    shared_chunks = []
    for elt in values["shared_chunks"].elts:
        if isinstance(elt, ast.JoinedStr):
            parts = []
            for part in elt.values:
                if isinstance(part, ast.Constant):
                    parts.append(part.value)
                elif isinstance(part, ast.FormattedValue) and isinstance(
                    part.value, ast.Name
                ) and part.value.id == "__name__":
                    parts.append("dash_mantine_components")
                else:
                    raise AssertionError(f"Unsupported shared_chunks expression: {ast.dump(elt)}")
            shared_chunks.append("".join(parts))
        else:
            shared_chunks.append(ast.literal_eval(elt))
    return (
        ["dash_mantine_components"]
        + [f"async-{name}" for name in async_resources]
        + shared_chunks
    )


def test_main_bundle_excludes_dates():
    main_js = MAIN_BUNDLE.read_text(encoding="utf-8")
    for marker in ("--day-size-md", "dayjs_locale_", "CalendarHeader"):
        assert marker not in main_js, f"Expected {marker!r} to be excluded from main bundle"


def test_main_bundle_excludes_notifications():
    main_js = MAIN_BUNDLE.read_text(encoding="utf-8")
    for marker in ("--notifications-z-index", "--notifications-container-width"):
        assert marker not in main_js, f"Expected {marker!r} to be excluded from main bundle"


def test_main_bundle_excludes_carousel():
    main_js = MAIN_BUNDLE.read_text(encoding="utf-8")
    for marker in ("--carousel-slide-size", "embla-carousel"):
        assert marker not in main_js, f"Expected {marker!r} to be excluded from main bundle"


def test_dates_and_notifications_shared_chunks_exist():
    dates_shared = DIST_DIR / "dash_mantine_components-dates-shared.js"
    assert dates_shared.exists(), "Expected dash_mantine_components-dates-shared.js to be emitted"
    dates_js = dates_shared.read_text(encoding="utf-8")
    for marker in ("--day-size-md", "CalendarHeader"):
        assert marker in dates_js, f"Expected {marker!r} in dates shared chunk"

    dates_provider = DIST_DIR / "async-DatesProvider.js"
    assert dates_provider.exists(), "Expected async-DatesProvider.js to be emitted"
    assert "dayjs_locale_" in dates_provider.read_text(encoding="utf-8"), (
        "Expected 'dayjs_locale_' in async-DatesProvider.js"
    )

    notif_shared = DIST_DIR / "dash_mantine_components-notifications-shared.js"
    assert notif_shared.exists(), "Expected dash_mantine_components-notifications-shared.js to be emitted"
    notif_js = notif_shared.read_text(encoding="utf-8")
    for marker in ("--notifications-z-index", "--notifications-container-width"):
        assert marker in notif_js, f"Expected {marker!r} in notifications shared chunk"


def test_manifest_matches_built_chunks():
    expected = set(_read_manifest_chunks())
    actual = {path.stem for path in DIST_DIR.glob("*.js")}
    missing_on_disk = sorted(expected - actual)
    unregistered = sorted(actual - expected)
    assert not missing_on_disk, f"Chunks listed in __init__.py missing on disk: {missing_on_disk}"
    assert not unregistered, f"Built JS chunks missing from __init__.py: {unregistered}"
