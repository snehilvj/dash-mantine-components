import dash_mantine_components as dmc
from dash import Dash, Input, Output, callback, html, _dash_renderer

_dash_renderer._set_react_version("19.2.4")


def test_001tb_toolbar_render_and_click(dash_duo):
    app = Dash(__name__)

    app.layout = dmc.MantineProvider(
        [
            dmc.Toolbar(
                id="tb",
                children=[
                    dmc.ToolbarToggle("B", id="toggle"),
                    dmc.ToolbarDivider(),
                    dmc.ToolbarGroup(
                        [
                            dmc.ToolbarToggle("I"),
                            dmc.ToolbarToggle("U"),
                        ]
                    ),
                ],
            ),
            html.Div(id="clicks"),
        ]
    )

    @callback(Output("clicks", "children"), Input("toggle", "n_clicks"))
    def show(n):
        return f"clicks={n or 0}"

    dash_duo.start_server(app)
    dash_duo.wait_for_element(".mantine-Toolbar-root")

    root = dash_duo.find_element("#tb")
    assert "mantine-Toolbar-root" in root.get_attribute("class")

    # the divider renders as a separator
    assert dash_duo.find_element(".mantine-Toolbar-divider") is not None

    # clicking a standalone toggle increments n_clicks
    dash_duo.wait_for_text_to_equal("#clicks", "clicks=0")
    dash_duo.find_element("#toggle").click()
    dash_duo.wait_for_text_to_equal("#clicks", "clicks=1")

    assert dash_duo.get_logs() == []


def test_002tb_toggle_group_single(dash_duo):
    app = Dash(__name__)

    app.layout = dmc.MantineProvider(
        [
            dmc.Toolbar(
                dmc.ToolbarToggleGroup(
                    id="grp",
                    type="single",
                    value="left",
                    children=[
                        dmc.ToolbarToggleItem("L", value="left", id="left"),
                        dmc.ToolbarToggleItem("C", value="center", id="center"),
                        dmc.ToolbarToggleItem("R", value="right", id="right"),
                    ],
                )
            ),
            html.Div(id="out"),
        ]
    )

    @callback(Output("out", "children"), Input("grp", "value"))
    def show(v):
        return f"value={v}"

    dash_duo.start_server(app)
    dash_duo.wait_for_element(".mantine-Toolbar-root")

    # initial controlled value
    dash_duo.wait_for_text_to_equal("#out", "value=left")
    assert dash_duo.find_element("#left").get_attribute("data-active") == "true"

    # selecting another item updates the value (single selection)
    dash_duo.find_element("#center").click()
    dash_duo.wait_for_text_to_equal("#out", "value=center")
    assert dash_duo.find_element("#center").get_attribute("data-active") == "true"
    assert dash_duo.find_element("#left").get_attribute("data-active") is None

    assert dash_duo.get_logs() == []


def test_003tb_toggle_group_multiple(dash_duo):
    app = Dash(__name__)

    app.layout = dmc.MantineProvider(
        [
            dmc.Toolbar(
                dmc.ToolbarToggleGroup(
                    id="grp",
                    type="multiple",
                    value=["bold"],
                    children=[
                        dmc.ToolbarToggleItem("B", value="bold", id="bold"),
                        dmc.ToolbarToggleItem("I", value="italic", id="italic"),
                    ],
                )
            ),
            html.Div(id="out"),
        ]
    )

    @callback(Output("out", "children"), Input("grp", "value"))
    def show(v):
        return ",".join(v or [])

    dash_duo.start_server(app)
    dash_duo.wait_for_element(".mantine-Toolbar-root")

    dash_duo.wait_for_text_to_equal("#out", "bold")

    # multiple selection accumulates values
    dash_duo.find_element("#italic").click()
    dash_duo.wait_for_text_to_equal("#out", "bold,italic")
    assert dash_duo.find_element("#bold").get_attribute("data-active") == "true"
    assert dash_duo.find_element("#italic").get_attribute("data-active") == "true"

    assert dash_duo.get_logs() == []
