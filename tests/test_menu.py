from dash import Dash, html, Output, Input, _dash_renderer
import dash_mantine_components as dmc

_dash_renderer._set_react_version("19.2.4")


def menu_app(**menu_props):
    app = Dash(__name__)

    app.layout = dmc.MantineProvider(
        html.Div(
            [
                html.Div(
                    "Click Outside",
                    id="click-outside",
                    style={"background": "grey", "height": 50},
                ),
                dmc.Button("Open from callback", id="open-btn"),
                dmc.Menu(
                    [
                        dmc.MenuTarget(dmc.Button("Toggle Menu", id="target")),
                        dmc.MenuDropdown(
                            [
                                dmc.MenuItem("Item 1", id="item-1"),
                                dmc.MenuItem("Item 2", id="item-2"),
                            ]
                        ),
                    ],
                    id="menu",
                    **menu_props,
                ),
                html.Div(id="output"),
            ]
        )
    )

    @app.callback(
        Output("menu", "opened"),
        Input("open-btn", "n_clicks"),
        prevent_initial_call=True,
    )
    def open_menu(_):
        return True

    @app.callback(Output("output", "children"), Input("menu", "opened"))
    def update_output(opened):
        return str(opened)

    return app


def wait_menu_closed(dash_duo):
    dash_duo.wait_for_text_to_equal("#output", "False")
    dash_duo.wait_for_no_elements("#item-1")


# test for issue #801
def test_001me_menu_opened_from_callback_can_close(dash_duo):
    dash_duo.start_server(menu_app(opened=False))
    dash_duo.wait_for_text_to_equal("#output", "False")

    # open from callback, close by clicking outside
    dash_duo.find_element("#open-btn").click()
    dash_duo.wait_for_text_to_equal("#output", "True")
    dash_duo.wait_for_element("#item-1")
    dash_duo.find_element("#click-outside").click()
    wait_menu_closed(dash_duo)

    # open from callback again, close by clicking an item
    dash_duo.find_element("#open-btn").click()
    dash_duo.wait_for_text_to_equal("#output", "True")
    dash_duo.wait_for_element("#item-1").click()
    wait_menu_closed(dash_duo)

    # open from callback, close by clicking the target
    dash_duo.find_element("#open-btn").click()
    dash_duo.wait_for_text_to_equal("#output", "True")
    dash_duo.wait_for_element("#item-1")
    dash_duo.find_element("#target").click()
    wait_menu_closed(dash_duo)

    assert dash_duo.get_logs() == []


def test_002me_menu_uncontrolled(dash_duo):
    dash_duo.start_server(menu_app())
    dash_duo.wait_for_text_to_equal("#output", "None")

    # target still opens and closes the menu when opened is not set
    dash_duo.find_element("#target").click()
    dash_duo.wait_for_element("#item-1")
    dash_duo.wait_for_text_to_equal("#output", "True")
    dash_duo.find_element("#target").click()
    wait_menu_closed(dash_duo)

    # closeOnItemClick still works
    dash_duo.find_element("#target").click()
    dash_duo.wait_for_element("#item-2").click()
    wait_menu_closed(dash_duo)

    assert dash_duo.get_logs() == []


def test_003me_menu_close_on_item_click_false(dash_duo):
    dash_duo.start_server(menu_app(opened=False, closeOnItemClick=False))
    dash_duo.wait_for_text_to_equal("#output", "False")

    dash_duo.find_element("#open-btn").click()
    dash_duo.wait_for_element("#item-1").click()
    dash_duo.wait_for_text_to_equal("#output", "True")
    dash_duo.find_element("#item-1")

    dash_duo.find_element("#click-outside").click()
    wait_menu_closed(dash_duo)

    assert dash_duo.get_logs() == []


def test_004me_submenu_opened_from_callback_can_close(dash_duo):
    from selenium.webdriver.common.action_chains import ActionChains

    app = Dash(__name__)

    def submenu(name):
        return dmc.SubMenu(
            [
                dmc.SubMenuTarget(dmc.SubMenuItem(f"Sub {name}", id=f"sub-{name}")),
                dmc.SubMenuDropdown(dmc.MenuItem(f"Item {name}", id=f"item-{name}")),
            ],
            id=f"submenu-{name}",
            opened=False,
        )

    app.layout = dmc.MantineProvider(
        html.Div(
            [
                dmc.Button("Open submenu a", id="open-btn"),
                dmc.Menu(
                    [
                        dmc.MenuTarget(dmc.Button("Toggle Menu", id="target")),
                        dmc.MenuDropdown([submenu("a"), submenu("b")]),
                    ],
                    id="menu",
                ),
                html.Div(id="output"),
            ]
        )
    )

    @app.callback(
        Output("submenu-a", "opened"),
        Input("open-btn", "n_clicks"),
        prevent_initial_call=True,
    )
    def open_submenu(_):
        return True

    @app.callback(Output("output", "children"), Input("submenu-a", "opened"))
    def update_output(opened):
        return str(opened)

    dash_duo.start_server(app)
    dash_duo.wait_for_text_to_equal("#output", "False")

    # set sub menu a opened from a callback, then open the menu
    dash_duo.find_element("#open-btn").click()
    dash_duo.wait_for_text_to_equal("#output", "True")
    dash_duo.find_element("#target").click()
    dash_duo.wait_for_element("#item-a")

    # opening sub menu b closes sub menu a
    ActionChains(dash_duo.driver).move_to_element(
        dash_duo.find_element("#sub-b")
    ).perform()
    dash_duo.wait_for_element("#item-b")
    dash_duo.wait_for_text_to_equal("#output", "False")
    dash_duo.wait_for_no_elements("#item-a")

    assert dash_duo.get_logs() == []
