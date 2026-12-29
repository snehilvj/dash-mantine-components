import json
from datetime import date

import dash_mantine_components as dmc
from dash import Dash, Input, Output, _dash_renderer
_dash_renderer._set_react_version("19.2.4")


def test_resources_schedule_event_click(dash_duo):
    today = date.today().isoformat()

    app = Dash()

    app.layout = dmc.MantineProvider([
        dmc.ResourcesSchedule(
            id="schedule",
            date=today,
            resources=[
                {"id": "room1", "label": "Meeting Room 1"},
            ],
            events=[
                {
                    "id": 1,
                    "title": "Team Meeting",
                    "start": f"{today} 09:00:00",
                    "end": f"{today} 10:00:00",
                    "resourceId": "room1",
                },
            ],
        ),
        dmc.Text(id="output", children="Click an event."),
    ])

    @app.callback(
        Output("output", "children"),
        Input("schedule", "eventClickData"),
    )
    def handle_event_click(data):
        return json.dumps(data) if data else "Click an event."

    dash_duo.start_server(app)

    dash_duo.wait_for_text_to_equal("#output", "Click an event.")

    event = dash_duo.find_element(".mantine-ScheduleEvent-event")
    event.click()

    dash_duo.wait_for_contains_text("#output", "Team Meeting")

    assert dash_duo.get_logs() == []
