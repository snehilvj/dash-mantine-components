import time
from dash import Dash, html, _dash_renderer, callback, Patch, Input, Output, no_update, set_props, clientside_callback, ctx
import dash_mantine_components as dmc
from dash.testing.wait import until
import json


_dash_renderer._set_react_version("19.2.4")


def test_notification_containers_keep_independent_stores(dash_duo):
    app = Dash(__name__)
    app.layout = dmc.MantineProvider([
        dmc.NotificationContainer(id="first", autoClose=False, limit=1),
        dmc.NotificationContainer(id="second", autoClose=False, limit=2),
        html.Button("Notify", id="notify"),
        html.Button("Clear first", id="clear-first"),
    ])

    @app.callback(
        Output("first", "sendNotifications"),
        Output("second", "sendNotifications"),
        Input("notify", "n_clicks"),
        prevent_initial_call=True,
    )
    def notify(_):
        return (
            [
                {"id": "first-visible", "message": "First message"},
                {"id": "first-queued", "message": "Queued message"},
            ],
            [{"id": "second-visible", "message": "Second message"}],
        )

    @app.callback(
        Output("first", "clean"),
        Input("clear-first", "n_clicks"),
        prevent_initial_call=True,
    )
    def clear_first(_):
        return True

    dash_duo.start_server(app)
    dash_duo.wait_for_element("#notify").click()
    dash_duo.wait_for_element("#first-visible")
    dash_duo.wait_for_element("#second-visible")

    assert dash_duo.driver.execute_script("""
        const { appNotifications } = dash_mantine_components;
        const first = appNotifications.forContainer("first").store;
        const second = appNotifications.forContainer("second").store;
        return [first.notifications.length, first.queue.length,
                second.notifications.length, second.queue.length,
                appNotifications.store.notifications[0].id];
    """) == [1, 1, 1, 0, "first-visible"]

    dash_duo.find_element("#clear-first").click()
    until(lambda: not dash_duo.driver.find_elements("css selector", "#first-visible"), 4)
    assert "Second message" in dash_duo.find_element("#second-visible").text
    assert dash_duo.driver.execute_script("""
        return dash_mantine_components.appNotifications.forContainer("first").store.queue.length;
    """) == 0


def test_001na_notification_new_noreopen(dash_duo):
    app = Dash(__name__)

    app.layout = dmc.MantineProvider(
        children=[
            dmc.NotificationContainer(id='notify-container'),
            dmc.Button("Load Data", id="show-notification")
        ],
    )

    @callback(
        Output("notify-container", "sendNotifications"),
        Input("show-notification", "n_clicks"),
        prevent_initial_call=True,
    )
    def notify(n):
        if n < 4:
            nots = [
                dict(
                    id=f"my-notification-{n}",
                    title="Appointment booked",
                    message="Your appointment has been scheduled successfully",
                    color="green",
                    loading=False,
                    autoClose=3000,
                )
            ]
            return nots
        # triggers error which would display all children components without `hide` `onClose` event
        return 1 / 0

    dash_duo.start_server(app)

    # Wait for the app to load
    dash_duo.wait_for_text_to_equal("#show-notification", "Load Data")
    button = dash_duo.find_element('#show-notification')
    for i in range(3):
        time.sleep(2)
        button.click()
        nots_holder = dash_duo.find_element(".mantine-Notifications-root[data-position='bottom-right'] > div")
        time.sleep(1)
        children = nots_holder.find_elements("xpath", './*')  # Finds all direct children
        assert len(children) == 1

    time.sleep(2)
    button.click()
    nots_holder = dash_duo.find_element(".mantine-Notifications-root[data-position='bottom-right'] > div")
    time.sleep(1)
    children = nots_holder.find_elements("xpath", './*')  # Finds all direct children
    assert len(children) == 0

def test_002nu_notification_new_update(dash_duo):
    app = Dash(__name__)

    app.layout = dmc.MantineProvider(
        children=[
            dmc.NotificationContainer(id='notify-container'),
            dmc.Button("Load Data", id="show-notification")
        ],
    )

    @callback(
        Output("notify-container", "sendNotifications"),
        Input("show-notification", "n_clicks"),
        prevent_initial_call=True,
    )
    def notify(n):
        base_not = dict(id=f"my-notification",message=f"{n} - clicks", color="green", loading=False, autoClose=False)
        if n == 1:
            return [base_not]
        return [{**base_not, 'action': 'update'}]

    dash_duo.start_server(app)

    # Wait for the app to load
    dash_duo.wait_for_text_to_equal("#show-notification", "Load Data")
    button = dash_duo.find_element('#show-notification')
    for i in range(1, 5):
        button.click()
        nots_holder = dash_duo.find_element("#my-notification")
        time.sleep(1)
        assert f'{i} - clicks' in nots_holder.text

def test_003nc_notification_new_clear(dash_duo):
    app = Dash(__name__)

    app.layout = dmc.MantineProvider(
        children=[
            dmc.NotificationContainer(id='notify-container'),
            dmc.Button("Load Data", id="show-notification")
        ],
    )

    @callback(
        Output("notify-container", "sendNotifications"),
        Input("show-notification", "n_clicks"),
        prevent_initial_call=True,
    )
    def notify(n):
        base_not = dict(id=f"my-notification", message=f"{n} - clicks", color="green", loading=False, autoClose=False)
        if n == 1:
            return [base_not]
        elif n<5:
            return [{**base_not, 'action': 'update'}]
        set_props('notify-container', {'clean': True})
        return no_update

    dash_duo.start_server(app)

    # Wait for the app to load
    dash_duo.wait_for_text_to_equal("#show-notification", "Load Data")
    button = dash_duo.find_element('#show-notification')
    for i in range(1, 5):
        button.click()
        nots_holder = dash_duo.find_element("#my-notification")
        time.sleep(1)
        assert f'{i} - clicks' in nots_holder.text

    button.click()
    nots_holder = dash_duo.find_element(".mantine-Notifications-root[data-position='bottom-right'] > div")
    time.sleep(1)
    children = nots_holder.find_elements("xpath", './*')  # Finds all direct children
    assert len(children) == 0

def test_004nc_notification_new_clearQueue_store(dash_duo):
    app = Dash(__name__)

    app.layout = dmc.MantineProvider(
        children=[
            dmc.NotificationContainer(id='notify-container', limit=3),
            dmc.Button("Load Data", id="show-notification"),
            html.Div(id='notification_store', children='{}'),
            dmc.Button(id='fetch_notification_store')
        ],
    )

    clientside_callback(
        """(n) => {
            if (n == 8) {
                dash_mantine_components.appNotifications.api.clean()
            }
        }""",
        Input("show-notification", "n_clicks"),
    )

    @callback(
        Output("notify-container", "sendNotifications"),
        Input("show-notification", "n_clicks"),
        prevent_initial_call=True,
    )
    def notify(n):
        base_not = dict(id=f"my-notification-{n}", message=f"{n} - clicks", color="green", loading=False, autoClose=False)
        if n<7:
            return [base_not]
        if n==7:
            set_props('notify-container', {'cleanQueue': True})
        return no_update

    clientside_callback(
        """(n) => {
            return JSON.stringify(dash_mantine_components.appNotifications.store)
        }""",
        Output('notification_store', 'children'),
        Input('fetch_notification_store', 'n_clicks')
    )

    dash_duo.start_server(app)

    # Wait for the app to load
    dash_duo.wait_for_text_to_equal("#show-notification", "Load Data")
    button = dash_duo.find_element('#show-notification')
    fetch = dash_duo.find_element('#fetch_notification_store')
    for i in range(1, 8):
        button.click()
        if i < 4:
            until(lambda: f'{i} - clicks' in dash_duo.find_element(f"#my-notification-{i}").text, 3)
            fetch.click()
            until(lambda: len(json.loads(dash_duo.find_element(f"#notification_store").text).get('notifications', [])) == i, 30)
        elif i < 7:
            time.sleep(1)
            fetch.click()
            until(lambda: len(json.loads(dash_duo.find_element(f"#notification_store").text).get('queue', [])) == i-3, 3)
        else:
            time.sleep(1)
            fetch.click()
            until(lambda: len(json.loads(dash_duo.find_element(f"#notification_store").text).get('queue', [])) == 0, 3)

    button.click()
    nots_holder = dash_duo.find_element(".mantine-Notifications-root[data-position='bottom-right'] > div")
    time.sleep(1)
    fetch.click()
    until(lambda: len(json.loads(dash_duo.find_element(f"#notification_store").text).get('notifications', [])) == 0, 30)
    children = nots_holder.find_elements("xpath", './*')  # Finds all direct children
    assert len(children) == 0



def test__005nc_notification_new_show_hide(dash_duo):
    app = Dash()

    component = html.Div(
        [
            dmc.NotificationContainer(id="notification-container"),
            dmc.Group(
                [
                    dmc.Button(
                        "Show",
                        id="show-notifications",
                        n_clicks=0
                    ),
                    dmc.Button(
                        "Hide",
                        id="hide-notifications",
                        n_clicks=0
                    ),
                ],
            ),
        ],
    )

    app.layout = dmc.MantineProvider(component)

    @callback(
        Output("notification-container", "sendNotifications"),
        Output("notification-container", "hideNotifications"),
        Input("show-notifications", "n_clicks"),
        Input("hide-notifications", "n_clicks"),
        prevent_initial_call=True,
    )
    def notify(nc1, nc2):
        button_id = ctx.triggered_id
        if nc1 > 0:
            if "show" in button_id:
                return [dict(
                    id={"index": "1"},
                    action="show",
                    message="Notification Message",
                    color="Red",
                    autoClose=False,
                )], no_update
        if nc2 > 0:
            if "hide" in button_id:
                return no_update, [{"index": "1"}]
        return no_update

    dash_duo.start_server(app)

    # Wait for layout to render
    dash_duo.wait_for_text_to_equal("#show-notifications", "Show")

    # Click "Show" button
    dash_duo.find_element("#show-notifications").click()
    time.sleep(1)


    # Expect 1 notification in the DOM
    container = dash_duo.find_element(".mantine-Notifications-root[data-position='bottom-right'] > div")
    assert len(container.find_elements("xpath", "./*")) == 1

    # Click "Hide" button
    dash_duo.find_element("#hide-notifications").click()
    time.sleep(1)


    # Notification should be removed
    container = dash_duo.find_element(".mantine-Notifications-root[data-position='bottom-right'] > div")
    assert len(container.find_elements("xpath", "./*")) == 0


def test_006nc_notification_new_component_props(dash_duo):
    # the button of the second callback only exists inside a notification
    app = Dash(__name__, suppress_callback_exceptions=True)

    app.layout = dmc.MantineProvider(
        children=[
            dmc.NotificationContainer(id="notify-container"),
            dmc.Button("Show", id="show-notification"),
            dmc.Button("Update", id="update-notification"),
            html.Div(id="clicks-output"),
        ],
    )

    def notification(key, text, action="show"):
        return dict(
            id=f"notification-{key}",
            action=action,
            title=html.B(f"Title {key}", id=f"title-{key}"),
            message=html.Div(
                [html.Span(text, id=f"message-{key}"), html.Button("Click", id=f"button-{key}")]
            ),
            icon=html.I("i", id=f"icon-{key}"),
            autoClose=False,
        )

    @callback(
        Output("notify-container", "sendNotifications"),
        Input("show-notification", "n_clicks"),
        Input("update-notification", "n_clicks"),
        prevent_initial_call=True,
    )
    def notify(*_):
        if ctx.triggered_id == "show-notification":
            return [notification("a", "First message"), notification("b", "Second message")]
        return [notification("a", "Updated message", action="update")]

    @callback(
        Output("clicks-output", "children"),
        Input("button-b", "n_clicks"),
        prevent_initial_call=True,
    )
    def clicked(n):
        return f"Clicked {n}"

    dash_duo.start_server(app)

    dash_duo.wait_for_text_to_equal("#show-notification", "Show")
    dash_duo.find_element("#show-notification").click()

    # each notification renders its own components
    dash_duo.wait_for_text_to_equal("#message-a", "First message")
    dash_duo.wait_for_text_to_equal("#message-b", "Second message")
    dash_duo.wait_for_text_to_equal("#title-a", "Title a")
    dash_duo.wait_for_text_to_equal("#title-b", "Title b")
    dash_duo.wait_for_text_to_equal("#icon-b", "i")

    # components inside a notification can trigger callbacks
    dash_duo.find_element("#button-b").click()
    dash_duo.wait_for_text_to_equal("#clicks-output", "Clicked 1")

    # updating one notification leaves the other one as it was
    dash_duo.find_element("#update-notification").click()
    dash_duo.wait_for_text_to_equal("#message-a", "Updated message")
    dash_duo.wait_for_text_to_equal("#message-b", "Second message")

    assert dash_duo.get_logs() == []


def test_007nc_notification_new_layout_cleanup(dash_duo):
    app = Dash(__name__)

    app.layout = dmc.MantineProvider(
        children=[
            dmc.NotificationContainer(id="notify-container"),
            dmc.Button("Show", id="show-notification"),
        ],
    )

    @callback(
        Output("notify-container", "sendNotifications"),
        Input("show-notification", "n_clicks"),
        prevent_initial_call=True,
    )
    def notify(n):
        return [
            dict(
                id=f"notification-{n}",
                action="show",
                title=html.B(f"Title {n}", id=f"title-{n}"),
                message=[html.Span(f"Message {n}", id=f"message-{n}"), html.Span("!")],
                icon=html.I("i"),
                autoClose=False if n == 1 else 500,
            )
        ]

    def stored_components():
        return dash_duo.driver.execute_script(
            "return Object.keys((dash_stores[0].getState().layout.__dmc_notifications || {})['notify-container'] || {})"
        )

    dash_duo.start_server(app)

    dash_duo.wait_for_text_to_equal("#show-notification", "Show")
    dash_duo.find_element("#show-notification").click()
    dash_duo.wait_for_text_to_equal("#message-1", "Message 1")

    # one layout entry for each component of the open notification
    assert sorted(stored_components()) == [
        "notification-1:icon",
        "notification-1:message:0",
        "notification-1:message:1",
        "notification-1:title",
    ]

    # notifications that close by themselves take their components with them
    for n in (2, 3):
        dash_duo.find_element("#show-notification").click()
        dash_duo.wait_for_text_to_equal(f"#message-{n}", f"Message {n}")
    until(lambda: len(dash_duo.find_elements(".mantine-Notification-root")) == 1, timeout=5)
    until(lambda: len(stored_components()) == 4, timeout=5)

    # and so does one closed by hand
    dash_duo.find_element(".mantine-Notification-closeButton").click()
    until(lambda: stored_components() == [], timeout=5)

    assert dash_duo.get_logs() == []


def test_008nc_multiple_containers_same_notification_id(dash_duo):
    app = Dash(__name__)

    app.layout = dmc.MantineProvider(
        children=[
            dmc.NotificationContainer(id="container-a", position="top-right"),
            dmc.NotificationContainer(id="container-b", position="bottom-right"),
            dmc.Button("Show Both", id="show-both"),
            dmc.Button("Hide A", id="hide-a"),
        ],
    )

    @callback(
        Output("container-a", "sendNotifications"),
        Output("container-b", "sendNotifications"),
        Input("show-both", "n_clicks"),
        prevent_initial_call=True,
    )
    def show_both(_):
        return (
            [dict(id="shared-id", action="show", message=html.Span("From A", id="msg-a"), autoClose=False)],
            [dict(id="shared-id", action="show", message=html.Span("From B", id="msg-b"), autoClose=False)],
        )

    @callback(
        Output("container-a", "hideNotifications"),
        Input("hide-a", "n_clicks"),
        prevent_initial_call=True,
    )
    def hide_a(_):
        return ["shared-id"]

    dash_duo.start_server(app)

    dash_duo.wait_for_text_to_equal("#show-both", "Show Both")
    dash_duo.find_element("#show-both").click()
    dash_duo.wait_for_text_to_equal("#msg-a", "From A")
    dash_duo.wait_for_text_to_equal("#msg-b", "From B")

    dash_duo.find_element("#hide-a").click()
    until(lambda: len(dash_duo.find_elements("#msg-a")) == 0, timeout=5)
    assert dash_duo.find_element("#msg-b").text == "From B"

    assert dash_duo.get_logs() == []
