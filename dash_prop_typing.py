"""
This file is automatically loaded at build time to generate custom Python types.

For more info see PRs https://github.com/plotly/dash/pull/3152 and https://github.com/plotly/dash/pull/3220
See also dash docs:  https://dash.plotly.com/dash-3-for-component-developers#custom-typing-generator

"""


def str_num_dict_prop(type_info, component_name, prop_name):
    """All generic style props accept scalar values or a dict for responsive styles."""
    return "typing.Union[str, NumberType, typing.Dict[str, typing.Any]]"

def bool_dict_prop(*_):
    return "typing.Optional[typing.Union[bool, typing.Dict[str, typing.Any]]]"


def str_num_prop(*_):
    return "typing.Union[str, NumberType]"


def str_prop(*_):
    return "typing.Optional[str]"

def list_of_str_num_prop(*_):
    return "typing.Sequence[typing.Union[str, NumberType]]"


def size_prop(type_info, component_name, prop_name):
    str_or_num = [
        "Burger",
        "Container",
        "Divider",
        "Indicator",
        "Pagination",
        "Rating",
        "TableOfContents",
        "ThemeIcon",
        "Avatar",
        "RangeSlider",
        "Slider",
        "Box",
        "Modal",
        "Loader",
        "Progress",
        "ProgressRoot",
        "Title",
    ]
    num_only = [
        "RingProgress",
        "SemiCircleProgrss",
    ]
    if component_name in str_or_num:
        return "typing.Union[str, NumberType]"
    if component_name in num_only:
        return "typing.Optional[NumberType]"
    return "typing.Optional[str]"


def combobox_data_prop(*_):
    """
    Handles  Autocomplete / TagsInput  data props.
    """
    return "typing.Sequence[typing.Union[str, typing.Dict[str, typing.Any]]]"

def combobox_data_primitive_prop(*_):
    """
    Handles Select / MultiSelect /  SegmentedControl data props.
    """
    return (
        "typing.Sequence[typing.Union["
        "str, int, bool, "
        "typing.Dict[str, typing.Any]"
        "]]"
    )


def highlight_prop(*_):
    return (
        "typing.Union["
        "str, "
        "typing.Sequence[str], "
        "typing.Sequence[typing.Dict[str, typing.Any]]"
        "]"
    )


def number_range_prop(*_):
    """Handles tuple-like numeric ranges such as [number, number]."""
    return "typing.Sequence[NumberType]"


def list_of_strings_prop(*_):
    """Handles arrays like [MantineColor, MantineColor]."""
    return "typing.Sequence[str]"


def dict_prop(*_):
    return "typing.Dict[str, typing.Any]"

def node_or_function_prop(*_):
    return "typing.Union[ComponentType, typing.Dict[str, typing.Any]]"

def list_of_dicts_prop(*_):
    return "typing.Sequence[typing.Dict[str, typing.Any]]"



default_types = {
    "color": str_prop,
    "gridColor": str_prop,
    "iconColor": str_prop,
    "labelColor": str_prop,
    "radius": str_num_prop,
    "shadow": str_prop,
    "size": size_prop,
    "strokeColor": str_prop,
    "textColor": str_prop,
}


custom_props = {
    "*": default_types,
    "AppShell": {
        "padding": str_num_dict_prop,
        **default_types,
    },
    "AreaChart": {
        "splitColors": list_of_strings_prop,
        "series": list_of_dicts_prop,
        "data": list_of_dicts_prop,
        **default_types,
    },
    "Autocomplete": {
        "data": combobox_data_prop,
        **default_types,
    },
    "AvatarGroup": {
        "spacing": str_num_prop,
        **default_types,
    },
    "BarChart": {
        "barLabelColor": str_prop,
        "cursorFill": str_prop,
        "series": list_of_dicts_prop,
        "data": list_of_dicts_prop,
        **default_types,
    },
    "BubbleChart": {
        "range": number_range_prop,
        **default_types,
    },
    "Card": {
        "padding": str_num_prop,
        **default_types,
    },
    "Carousel": {
        "controlsOffset": str_num_prop,
        "slideGap": str_num_dict_prop,
        "autoplay": bool_dict_prop,
        "autoScroll": bool_dict_prop,
        **default_types,
    },
    "CompositeChart": {
        "series": list_of_dicts_prop,
        "data": list_of_dicts_prop,
        **default_types,
    },
    "CopyButton": {
        "copiedColor": str_prop,
        **default_types,
    },
    "Grid": {
        "gap": str_num_dict_prop,
        "rowGap": str_num_dict_prop,
        "columnGap": str_num_dict_prop,
        **default_types,
    },
    "GridCol": {
        "span": str_num_dict_prop,
        "order": str_num_dict_prop,
        "offset": str_num_dict_prop,
        **default_types,
    },
   "LineChart": {
        "series": list_of_dicts_prop,
        "data": list_of_dicts_prop,
        **default_types,
    },
    "MantineProvider": {
        "theme": dict_prop,
    },
    "MultiSelect": {
        "data": combobox_data_primitive_prop,
        **default_types,
    },
    "Modal": {
        "padding": str_num_prop,
        **default_types,
    },
    "NavLink": {
        "childrenOffset": str_num_prop,
        **default_types,
    },
    "RangeSlider": {
        "domain": number_range_prop,
        "value": number_range_prop,
        "marks": list_of_dicts_prop,
        **default_types,
    },
    "RingProgress": {
        "rootColor": str_prop,
        **default_types,
    },
    "SegmentedControl": {
        "data": combobox_data_primitive_prop,
        **default_types,
    },
    "Select": {
        "data": combobox_data_primitive_prop,
        **default_types,
    },
    "SemiCircleProgrss": {
        "emptySegmentColor": str_prop,
        "filledSegmentColor": str_prop,
        **default_types,
    },
    "SimpleGrid": {
        "spacing": str_num_dict_prop,
        "verticalSpacing": str_num_dict_prop,
        "cols": str_num_dict_prop,
        **default_types,
    },
    "Slider": {
        "domain": number_range_prop,
        "marks": list_of_dicts_prop,
        **default_types,
    },
    "Splitter": {
        "sizes": list_of_str_num_prop,
        "step": str_num_prop,
        "shiftStep": str_num_prop,
        **default_types,
    },
    "SplitterPane": {
        "min": str_num_prop,
        "max": str_num_prop,
        "defaultSize": str_num_prop,
        "collapseThreshold": str_num_prop,
        **default_types,
    },
    "Stepper": {
        "contentPadding": str_num_prop,
        **default_types,
    },
    "Table": {
        "VerticalSpacing": str_num_prop,
        "borderColor": str_prop,
        "highlightOnHoverColor": str_prop,
        "horizontalSpacing": str_num_prop,
        "stripedColor": str_prop,
        **default_types,
    },
    "TagsInput": {
        "data": combobox_data_prop,
        **default_types,
    },
    "TreeSelect": {
        "maxDisplayedValuesContent": node_or_function_prop,
        **default_types,
    },
    "Highlight": {
        "highlight": highlight_prop,
        "highlightStyles": dict_prop,
        **default_types,
    }
}
