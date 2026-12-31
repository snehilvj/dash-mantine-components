import json

import dash_mantine_components as dmc
from dash import Dash, Input, Output, _dash_renderer, callback, html

_dash_renderer._set_react_version("19.2.4")

DATA = {
    "name": "dmc",
    "version": 3,
    "active": True,
    "tags": ["input", "mask"],
    "meta": {"stars": 1200, "license": "MIT"},
}


def test_001jv_json_viewer(dash_duo):
    app = Dash(__name__)

    app.layout = dmc.MantineProvider(
        [
            dmc.JsonViewer(
                id="jv",
                value=DATA,
                withTypes=True,
                withControls=True,
                defaultExpandDepth=2,
            ),
            html.Div(id="out"),
        ]
    )

    @callback(
        Output("out", "children"),
        Input("jv", "selectedPath"),
    )
    def show(path):
        return "|".join(path) if path else "none"

    dash_duo.start_server(app)

    # component is lazy-loaded, so wait for the root to appear
    dash_duo.wait_for_element(".mantine-JsonViewer-root")

    root = dash_duo.find_element("#jv")
    assert "mantine-JsonViewer-root" in root.get_attribute("class")

    # keys from the data render
    keys = [e.text for e in dash_duo.find_elements(".mantine-JsonViewer-key")]
    assert any("name" in k for k in keys)
    assert any("version" in k for k in keys)

    # withTypes renders type badges, withControls renders the controls row
    assert len(dash_duo.find_elements(".mantine-JsonViewer-type")) > 0
    assert len(dash_duo.find_elements(".mantine-JsonViewer-controls")) == 1

    # clicking a value fires onValueSelect, which sets selectedPath/selectedValue
    dash_duo.wait_for_text_to_equal("#out", "none")
    values = dash_duo.find_elements(".mantine-JsonViewer-value")
    name_value = next(v for v in values if "dmc" in v.text)
    name_value.click()

    # selectedPath for the "name" value is the list ["name"]
    dash_duo.wait_for_text_to_equal("#out", "name")

    assert dash_duo.get_logs() == []


def test_002jv_persistence(dash_duo):
    app = Dash(__name__)

    app.layout = dmc.MantineProvider(
        [
            dmc.JsonViewer(
                id="jv",
                value=DATA,
                withControls=True,
                defaultExpandDepth=1,
                persistence=True,
                persistence_type="local",
            ),
            html.Div(id="state"),
        ]
    )

    @callback(
        Output("state", "children"),
        Input("jv", "expandedPaths"),
    )
    def show(paths):
        return json.dumps(paths) if paths else "none"

    dash_duo.start_server(app)

    # component is lazy-loaded, so wait for the root to appear
    dash_duo.wait_for_element(".mantine-JsonViewer-root")

    # no interaction yet, so expandedPaths is unset
    dash_duo.wait_for_text_to_equal("#state", "none")

    # "Expand all" is the first control button; clicking it writes the
    # full set of expandable paths back to expandedPaths
    controls = dash_duo.find_elements(".mantine-JsonViewer-control")
    assert len(controls) == 2
    controls[0].click()

    dash_duo.wait_for_contains_text("#state", "meta")
    expanded = dash_duo.find_element("#state").text
    assert expanded not in ("none", "[]")

    # refresh: persistence should restore expandedPaths, so the callback
    # fires on load with the same value instead of resetting to "none"
    dash_duo.driver.refresh()
    dash_duo.wait_for_element(".mantine-JsonViewer-root")
    dash_duo.wait_for_text_to_equal("#state", expanded)

    assert dash_duo.get_logs() == []
