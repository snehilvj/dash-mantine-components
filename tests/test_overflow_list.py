import re

import dash_mantine_components as dmc
from dash import Dash, _dash_renderer

_dash_renderer._set_react_version("19.2.4")

ITEMS = [f"Item {i}" for i in range(10)]


def test_001ol_overflow_list(dash_duo):
    app = Dash(__name__)

    app.layout = dmc.MantineProvider(
        [
            # maxVisibleItems forces a deterministic split: 3 shown, the rest collapsed
            dmc.OverflowList(
                id="ol",
                data=ITEMS,
                maxVisibleItems=3,
                w=600,
            ),
        ]
    )

    dash_duo.start_server(app)
    dash_duo.wait_for_element(".mantine-OverflowList-root")

    root = dash_duo.find_element("#ol")
    assert "mantine-OverflowList-root" in root.get_attribute("class")

    text = root.text

    # first three items are visible with the default (text) renderItem
    assert "Item 0" in text
    assert "Item 1" in text
    assert "Item 2" in text

    # the remaining 7 are collapsed into the default "+N" overflow indicator
    assert "+7" in text

    assert dash_duo.get_logs() == []


def test_002ol_overflow_list_width_based(dash_duo):
    # No maxVisibleItems: the collapse is driven purely by width measurement.
    app = Dash(__name__)

    app.layout = dmc.MantineProvider(
        [
            dmc.OverflowList(
                id="ol",
                data=ITEMS,
                w=150,
            ),
        ]
    )

    dash_duo.start_server(app)
    dash_duo.wait_for_element(".mantine-OverflowList-root")

    root = dash_duo.find_element("#ol")
    text = root.text

    # the first item fits and is visible
    assert "Item 0" in text

    # the container is too narrow for all 10 items, so later items are hidden
    # and collapsed into a "+N" indicator (default collapseFrom="end")
    assert "Item 9" not in text
    assert re.search(r"\+\d+", text), f"no overflow indicator in {text!r}"

    assert dash_duo.get_logs() == []


def test_003ol_overflow_list_custom_render(dash_duo):
    app = Dash(__name__)

    app.layout = dmc.MantineProvider(
        [
            # custom renderItem / renderOverflow passed as functions-as-props,
            # collapseFrom="start" collapses the first items instead of the last
            dmc.OverflowList(
                id="ol",
                data=ITEMS,
                maxVisibleItems=4,
                collapseFrom="start",
                renderItem={"function": "renderOverflowItem"},
                renderOverflow={"function": "renderOverflowBadge"},
                w=600,
            ),
        ]
    )

    dash_duo.start_server(app)
    dash_duo.wait_for_element(".mantine-OverflowList-root")

    # the custom renderItem rendered items as badges
    items = dash_duo.find_elements(".ol-item")
    assert len(items) == 4

    # collapseFrom="start" keeps the last 4 items visible
    # (Badge uppercases its text via CSS, so compare case-insensitively)
    assert items[0].text.lower() == "item 6"
    assert items[-1].text.lower() == "item 9"

    # the custom renderOverflow badge reports the 6 hidden items
    overflow = dash_duo.find_element(".ol-overflow")
    assert overflow.text.lower() == "6 hidden"

    assert dash_duo.get_logs() == []
