from dash import Dash, html, _dash_renderer
import dash_mantine_components as dmc
import pytest

_dash_renderer._set_react_version("19.2.4")


@pytest.mark.parametrize(
    "component",
    [dmc.MultiSelect, dmc.DateInput, dmc.DatePickerInput, dmc.MonthPickerInput],
)
def test_001fg_flexgrow_fills_group(dash_duo, component):
    app = Dash(__name__)

    app.layout = dmc.MantineProvider(
        html.Div(
            dmc.Group(component(id="input", style={"flexGrow": 1})),
            style={"width": 600},
        )
    )

    dash_duo.start_server(app)
    dash_duo.wait_for_element("#input")

    width = dash_duo.driver.execute_script(
        "const e = document.querySelector('#input');"
        "return e.closest('.mantine-InputWrapper-root').getBoundingClientRect().width;"
    )
    assert width == 600

    assert dash_duo.get_logs() == []
