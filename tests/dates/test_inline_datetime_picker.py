import dash_mantine_components as dmc
from dash import Dash, Input, Output, State, html, _dash_renderer
_dash_renderer._set_react_version("19.2.4")


def test_inline_datetime_picker_submit(dash_duo):
    app = Dash(__name__)

    app.layout = dmc.MantineProvider([
        dmc.InlineDateTimePicker(
            id="picker",
            w=250,
            value="2026-12-04 10:00:00",
            submitButtonProps={
                "type": "submit",
            },
        ),
        html.Div(id="output"),
    ])

    @app.callback(
        Output("output", "children"),
        Input("picker", "n_submit"),
        State("picker", "value"),
        prevent_initial_call=True,
    )
    def update_output(n_submit, value):
        return f"Submitted: {value}"

    dash_duo.start_server(app)

    # Changing the selection should not submit
    assert dash_duo.find_element("#output").text == ""

    # Click the built-in checkmark
    dash_duo.find_element(
        ".mantine-InlineDateTimePicker-submitButton"
    ).click()

    # Verify callback was triggered
    dash_duo.wait_for_text_to_equal(
        "#output",
        "Submitted: 2026-12-04 10:00:00",
    )

    assert dash_duo.get_logs() == []