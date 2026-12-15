from dash import Dash, html, Output, Input, _dash_renderer
import dash_mantine_components as dmc

_dash_renderer._set_react_version("19.2.4")

long_text = html.Div([html.P(f"Line {i}") for i in range(30)])


def spoiler(**kwargs):
    return dmc.Spoiler(
        id="spoiler",
        showLabel="Show more",
        hideLabel="Hide",
        maxHeight=50,
        children=long_text,
        **kwargs,
    )


def test_001sp_spoiler_default_expanded(dash_duo):
    app = Dash()
    app.layout = dmc.MantineProvider(
        [spoiler(defaultExpanded=True), html.Div(id="output")]
    )

    @app.callback(Output("output", "children"), Input("spoiler", "expanded"))
    def update(expanded):
        return f"{expanded=}"

    dash_duo.start_server(app)

    # starts expanded
    dash_duo.wait_for_text_to_equal(".mantine-Spoiler-control", "Hide")
    control = dash_duo.find_element(".mantine-Spoiler-control")
    assert control.get_attribute("aria-expanded") == "true"

    # clicking collapses it and updates the expanded prop
    control.click()
    dash_duo.wait_for_text_to_equal(".mantine-Spoiler-control", "Show more")
    dash_duo.wait_for_text_to_equal("#output", "expanded=False")

    control.click()
    dash_duo.wait_for_text_to_equal(".mantine-Spoiler-control", "Hide")
    dash_duo.wait_for_text_to_equal("#output", "expanded=True")

    assert dash_duo.get_logs() == []


def test_002sp_spoiler_expanded_from_callback(dash_duo):
    app = Dash()
    app.layout = dmc.MantineProvider(
        [spoiler(), dmc.Button("Expand", id="btn"), html.Div(id="output")]
    )

    @app.callback(
        Output("spoiler", "expanded"),
        Input("btn", "n_clicks"),
        prevent_initial_call=True,
    )
    def expand(_):
        return True

    @app.callback(Output("output", "children"), Input("spoiler", "expanded"))
    def update(expanded):
        return f"{expanded=}"

    dash_duo.start_server(app)

    # starts collapsed by default
    dash_duo.wait_for_text_to_equal(".mantine-Spoiler-control", "Show more")

    dash_duo.find_element("#btn").click()
    dash_duo.wait_for_text_to_equal(".mantine-Spoiler-control", "Hide")
    dash_duo.wait_for_text_to_equal("#output", "expanded=True")

    # the user can still collapse it
    dash_duo.find_element(".mantine-Spoiler-control").click()
    dash_duo.wait_for_text_to_equal(".mantine-Spoiler-control", "Show more")
    dash_duo.wait_for_text_to_equal("#output", "expanded=False")

    assert dash_duo.get_logs() == []
