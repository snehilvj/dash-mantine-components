import dash_mantine_components as dmc
from dash import Dash, Input, Output, callback, html, _dash_renderer

_dash_renderer._set_react_version("19.2.4")

DATA = [
    {
        "value": "asia",
        "label": "Asia",
        "children": [
            {
                "value": "japan",
                "label": "Japan",
                "children": [{"value": "tokyo", "label": "Tokyo"}],
            }
        ],
    },
    {
        "value": "europe",
        "label": "Europe",
        "children": [{"value": "france", "label": "France"}],
    },
]


def click_option(dash_duo, label):
    options = dash_duo.find_elements(".mantine-Cascader-columnOption")
    next(o for o in options if o.text == label).click()


def test_001ca_cascader_select_path(dash_duo):
    app = Dash(__name__)
    app.layout = dmc.MantineProvider(
        [dmc.Cascader(id="cascader", data=DATA), html.Div(id="out")]
    )

    @callback(Output("out", "children"), Input("cascader", "value"))
    def show(value):
        return str(value)

    dash_duo.start_server(app)
    dash_duo.wait_for_text_to_equal("#out", "None")

    # drill down through the columns to a leaf
    dash_duo.find_element("#cascader").click()
    dash_duo.wait_for_element(".mantine-Cascader-columnOption")
    click_option(dash_duo, "Asia")
    click_option(dash_duo, "Japan")
    click_option(dash_duo, "Tokyo")

    dash_duo.wait_for_text_to_equal("#out", "['asia', 'japan', 'tokyo']")
    assert dash_duo.find_element("#cascader").get_attribute("value") == "Asia / Japan / Tokyo"

    assert dash_duo.get_logs() == []


def test_002ca_cascader_value_from_callback(dash_duo):
    app = Dash(__name__)
    app.layout = dmc.MantineProvider(
        [html.Button("set", id="set"), dmc.Cascader(id="cascader", data=DATA)]
    )

    @callback(Output("cascader", "value"), Input("set", "n_clicks"), prevent_initial_call=True)
    def set_value(n):
        return ["europe", "france"]

    dash_duo.start_server(app)
    dash_duo.wait_for_element("#cascader")
    assert dash_duo.find_element("#cascader").get_attribute("value") == ""

    dash_duo.find_element("#set").click()
    dash_duo.wait_for_text_to_equal("#cascader", "Europe / France")

    assert dash_duo.get_logs() == []


def test_003ca_cascader_search(dash_duo):
    app = Dash(__name__)
    app.layout = dmc.MantineProvider(
        [
            dmc.Cascader(id="cascader", data=DATA, searchable=True),
            html.Div(id="search"),
            html.Div(id="out"),
        ]
    )

    @callback(Output("search", "children"), Input("cascader", "searchValue"))
    def show_search(search):
        return f"search={search}"

    @callback(Output("out", "children"), Input("cascader", "value"))
    def show(value):
        return str(value)

    dash_duo.start_server(app)

    # typing updates searchValue and shows the matching path
    dash_duo.find_element("#cascader").send_keys("tok")
    dash_duo.wait_for_text_to_equal("#search", "search=tok")
    result = dash_duo.wait_for_element(".mantine-Cascader-flatOption")
    result.click()

    dash_duo.wait_for_text_to_equal("#out", "['asia', 'japan', 'tokyo']")

    assert dash_duo.get_logs() == []


def test_004ca_cascader_format_value_function(dash_duo):
    app = Dash(__name__, assets_folder="../assets")
    app.layout = dmc.MantineProvider(
        dmc.Cascader(
            id="cascader",
            data=DATA,
            value=["asia", "japan", "tokyo"],
            formatValue={"function": "cascaderFormatValue"},
        )
    )

    dash_duo.start_server(app)
    dash_duo.wait_for_text_to_equal("#cascader", "Asia > Japan > Tokyo")

    assert dash_duo.get_logs() == []


def test_005ca_cascader_persistence(dash_duo):
    app = Dash(__name__)
    app.layout = dmc.MantineProvider(
        [dmc.Cascader(id="cascader", data=DATA, persistence=True), html.Div(id="out")]
    )

    @callback(Output("out", "children"), Input("cascader", "value"))
    def show(value):
        return str(value)

    dash_duo.start_server(app)
    dash_duo.find_element("#cascader").click()
    dash_duo.wait_for_element(".mantine-Cascader-columnOption")
    click_option(dash_duo, "Europe")
    click_option(dash_duo, "France")
    dash_duo.wait_for_text_to_equal("#out", "['europe', 'france']")

    # the selected path survives a page refresh
    dash_duo.driver.refresh()
    dash_duo.wait_for_text_to_equal("#out", "['europe', 'france']")
    assert dash_duo.find_element("#cascader").get_attribute("value") == "Europe / France"

    assert dash_duo.get_logs() == []


def test_006ca_cascader_resets_value_when_data_changes(dash_duo):
    app = Dash(__name__)
    app.layout = dmc.MantineProvider(
        [
            dmc.Cascader(id="cascader", data=DATA, value=["asia", "japan", "tokyo"]),
            html.Button("change", id="btn"),
            html.Div(id="out"),
        ]
    )

    @callback(
        Output("cascader", "data"), Input("btn", "n_clicks"), prevent_initial_call=True
    )
    def update_data(_):
        return [{"value": "x", "label": "X"}]

    @callback(Output("out", "children"), Input("cascader", "value"))
    def show(value):
        return str(value)

    dash_duo.start_server(app)
    dash_duo.wait_for_text_to_equal("#out", "['asia', 'japan', 'tokyo']")
    dash_duo.find_element("#btn").click()
    dash_duo.wait_for_text_to_equal("#out", "None")

    assert dash_duo.get_logs() == []


def test_007ca_cascader_dropdown_opened(dash_duo):
    app = Dash(__name__)
    app.layout = dmc.MantineProvider(
        dmc.Cascader(id="cascader", data=DATA, dropdownOpened=True)
    )

    dash_duo.start_server(app)
    dash_duo.wait_for_text_to_equal(".mantine-Cascader-column", "Asia\nEurope")

    assert dash_duo.get_logs() == []


def test_008ca_cascader_n_blur_and_debounce(dash_duo):
    app = Dash(__name__)
    app.layout = dmc.MantineProvider(
        [
            html.Button("other", id="other"),
            dmc.Cascader(id="cascader", data=DATA, debounce=True),
            html.Div(id="out"),
        ]
    )

    @callback(
        Output("out", "children"),
        Input("cascader", "value"),
        Input("cascader", "n_blur"),
    )
    def show(value, n_blur):
        return f"{value} {bool(n_blur)}"

    dash_duo.start_server(app)
    dash_duo.wait_for_text_to_equal("#out", "None False")

    dash_duo.find_element("#cascader").click()
    dash_duo.wait_for_element(".mantine-Cascader-columnOption")
    click_option(dash_duo, "Europe")
    click_option(dash_duo, "France")

    # with debounce=True the value is only sent when the input loses focus
    dash_duo.wait_for_text_to_equal("#out", "None False")

    dash_duo.find_element("#other").click()
    dash_duo.wait_for_text_to_equal("#out", "['europe', 'france'] True")

    assert dash_duo.get_logs() == []
