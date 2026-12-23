import dash_mantine_components as dmc
from dash import Dash, Input, Output, State, callback, html, _dash_renderer
from selenium.webdriver.common.by import By
from selenium.webdriver.support import expected_conditions as EC
from selenium.webdriver.support.ui import WebDriverWait

_dash_renderer._set_react_version("19.2.4")


def _wait_tooltip_gone(dash_duo):
    WebDriverWait(dash_duo.driver, 4).until(
        EC.invisibility_of_element_located(
            (By.CSS_SELECTOR, ".mantine-Tour-tooltip")
        )
    )


def _targets():
    return html.Div(
        [
            html.Button("A", id="target-a"),
            html.Button("B", id="target-b"),
        ]
    )


def test_001to_tour_guided_navigation(dash_duo):
    app = Dash(__name__)

    app.layout = dmc.MantineProvider(
        [
            _targets(),
            dmc.Tour(
                id="tour",
                active=True,
                steps=[
                    {"target": "#target-a", "title": "Step one", "body": "First"},
                    {"target": "#target-b", "title": "Step two", "body": "Second"},
                ],
            ),
            html.Div(id="step-out"),
            html.Div(id="active-out"),
        ]
    )

    @callback(Output("step-out", "children"), Input("tour", "step"))
    def show_step(step):
        return f"step={step}"

    @callback(Output("active-out", "children"), Input("tour", "active"))
    def show_active(active):
        return f"active={active}"

    dash_duo.start_server(app)

    # first step is shown
    dash_duo.wait_for_text_to_equal(".mantine-Tour-title", "Step one")
    dash_duo.wait_for_text_to_equal(".mantine-Tour-stepCounter", "1 of 2")
    assert dash_duo.find_element("#active-out").text == "active=True"

    # the next button (last navigation button) advances the step
    dash_duo.find_elements(".mantine-Tour-navigationButton")[-1].click()
    dash_duo.wait_for_text_to_equal(".mantine-Tour-title", "Step two")
    dash_duo.wait_for_text_to_equal(".mantine-Tour-stepCounter", "2 of 2")
    # step change round-trips to Dash
    dash_duo.wait_for_text_to_equal("#step-out", "step=1")

    # on the last step the primary button finishes the tour and closes it
    dash_duo.find_elements(".mantine-Tour-navigationButton")[-1].click()
    dash_duo.wait_for_text_to_equal("#active-out", "active=False")
    _wait_tooltip_gone(dash_duo)

    assert dash_duo.get_logs() == []


def test_002to_tour_close_button(dash_duo):
    app = Dash(__name__)

    app.layout = dmc.MantineProvider(
        [
            _targets(),
            dmc.Tour(
                id="tour",
                active=True,
                steps=[
                    {"target": "#target-a", "title": "Only step", "body": "Body"},
                ],
            ),
            html.Div(id="active-out"),
        ]
    )

    @callback(Output("active-out", "children"), Input("tour", "active"))
    def show_active(active):
        return f"active={active}"

    dash_duo.start_server(app)

    dash_duo.wait_for_text_to_equal(".mantine-Tour-title", "Only step")
    assert dash_duo.find_element("#active-out").text == "active=True"

    # the close button sets active back to False
    dash_duo.find_element(".mantine-Tour-closeButton").click()
    dash_duo.wait_for_text_to_equal("#active-out", "active=False")
    _wait_tooltip_gone(dash_duo)

    assert dash_duo.get_logs() == []


def test_003to_tour_controlled_start(dash_duo):
    app = Dash(__name__)

    app.layout = dmc.MantineProvider(
        [
            _targets(),
            html.Button("start", id="start"),
            dmc.Tour(
                id="tour",
                active=False,
                steps=[
                    {"target": "#target-a", "title": "Welcome", "body": "Body"},
                ],
            ),
        ]
    )

    @callback(
        Output("tour", "active"),
        Input("start", "n_clicks"),
        State("tour", "active"),
        prevent_initial_call=True,
    )
    def start(n, active):
        return True

    dash_duo.start_server(app)

    # tour is not shown until activated
    assert not dash_duo.find_elements(".mantine-Tour-tooltip")

    dash_duo.find_element("#start").click()
    dash_duo.wait_for_text_to_equal(".mantine-Tour-title", "Welcome")

    assert dash_duo.get_logs() == []


def test_004to_tour_component_content(dash_duo):
    app = Dash(__name__)

    app.layout = dmc.MantineProvider(
        [
            _targets(),
            dmc.Tour(
                id="tour",
                active=True,
                steps=[
                    {"target": "#target-a", "title": "Plain", "body": "Text"},
                    {
                        "target": "#target-b",
                        "title": dmc.Text("Component title", id="comp-title"),
                        "body": dmc.Badge("Component body", id="comp-body"),
                    },
                ],
            ),
        ]
    )

    dash_duo.start_server(app)

    dash_duo.wait_for_text_to_equal(".mantine-Tour-title", "Plain")

    # navigating to a step with Dash components as title and body renders them
    dash_duo.find_elements(".mantine-Tour-navigationButton")[-1].click()
    dash_duo.wait_for_text_to_equal("#comp-title", "Component title")
    dash_duo.wait_for_text_to_equal(".mantine-Tour-stepCounter", "2 of 2")
    assert dash_duo.find_element("#comp-body").text.lower() == "component body"

    assert dash_duo.get_logs() == []
