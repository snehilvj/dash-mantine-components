/**
 * Utility to allow passing a function as a prop from a dash app.
 * Must  be a dict with a key of "function"
      label={'function': 'functionName'}

  Handles nested functions:
      label={"content": {"function": "functionName"}}

  Can pass additional arg with the options key
      label={"function": "functionName", "options": {"suffix": " °F"}}),

 * where 'functionName' is a function defined in the dashMantineFunctions namespace in a .js file in /assets
 *
 * Based on https://github.com/emilhe/dash-extensions-js
 */

const funcPropsMap = {
    MantineProvider: ['getStyleNonce', 'getRootElement', 'cssVariablesResolver'],
    Slider: ['label', 'scale'],
    MaskInput: ['transform', 'modify', 'mask'],
    RangeSlider: ['label', 'scale'],
    OverflowList: ['renderItem', 'renderOverflow', 'getItemKey'],
    Select: ['renderOption', 'filter'],
    MultiSelect: ['renderOption', 'filter', 'renderPill'],
    TreeSelect: [
        'filter',
        'renderPill',
        'renderNode',
        'maxDisplayedValuesContent',
    ],
    TagsInput: ['renderOption', 'filter', 'renderPill'],
    Autocomplete: ['renderOption', 'filter'],
    MiniCalendar: ['getDayProps'],
    Pagination: ['formatLabel'],
    DatePicker: [
        'getYearControlProps',
        'getMonthControlProps',
        'getDayProps',
        'renderDay',
    ],
    DateTimePicker: [
        'getYearControlProps',
        'getMonthControlProps',
        'getDayProps',
        'renderDay',
        'valueFormat',
    ],
    InlineDateTimePicker: [
        'getYearControlProps',
        'getMonthControlProps',
        'getDayProps',
        'renderDay',
        'valueFormat',
    ],
    DatePickerInput: [
        'getYearControlProps',
        'getMonthControlProps',
        'getDayProps',
        'renderDay',
        'valueFormatter',
    ],
    DateInput: [
        'getYearControlProps',
        'getMonthControlProps',
        'getDayProps',
        'renderDay',
        'valueFormat',
        'dateParser',
    ],
    MonthPickerInput: ['getYearControlProps', 'getMonthControlProps', 'valueFormatter'],
    YearPickerInput: ['getYearControlProps', 'valueFormatter'],
    AreaChart: [
        'xAxisProps',
        'yAxisProps',
        'gridProps',
        'rightYAxisProps',
        'tooltipProps',
        'valueFormatter',
        'brushProps',
    ],
    BarChart: [
        'xAxisProps',
        'yAxisProps',
        'gridProps',
        'rightYAxisProps',
        'tooltipProps',
        'valueLabelProps',  
        'getBarColor',
        'brushProps',
    ],
    BubbleChart: [
        'xAxisProps',
        'xAxisProps',
        'zAxisProps',
        'tooltipProps',
        'valueFormatter',
    ],
    CompositeChart: [
        'xAxisProps',
        'yAxisProps',
        'gridProps',
        'rightYAxisProps',
        'tooltipProps',
        'valueFormatter',
        'brushProps',
    ],
    FunnelChart: [
        "tooltipProps",
        "valueFormatter",
        "funnelChartProps",
    ],
    LineChart: [
        'xAxisProps',
        'yAxisProps',
        'gridProps',
        'rightYAxisProps',
        'tooltipProps',
        'valueFormatter',
        'brushProps',
    ],
    ScatterChart: [
        'xAxisProps',
        'yAxisProps',
        'gridProps',
        'rightYAxisProps',
        'tooltipProps',
        'valueFormatter',
    ],
    Heatmap: [
        'getTooltipLabel',
        'tooltipProps',
        'getRectProps',
    ],
    Lightbox: ['labels', 'slides'],
    RadarChart: [
        'tooltipProps',
        'legendProps',
        'radarProps',
        'polarGridProps',
        'polarAngleAxisProps',
        'polarRadiusAxisProps',
        'dotProps',
        'activeDotProps'
    ]
};

// parses functon as props from other props
// Note: parseFuncProps is for optional props. If other props includes required props,
//       they must be passed to the component explicitly
export function parseFuncProps(
    comp: string,
    props: Record<string, any>,
    context: Record<string, any> = {}
): { [x: string]: any } {
    const funcProps: Record<string, any> = { ...props }; // Create a shallow copy to avoid mutation

    if (funcPropsMap[comp]) {
        funcPropsMap[comp].forEach((v) => {
            if (funcProps[v]) {
                funcProps[v] = resolveProp(funcProps[v], context);
            }
        });
    }

    return funcProps; // Return as an object
}

function isPlainObject(o: unknown): o is Record<string, unknown> {
    return (
        typeof o === 'object' &&
        o !== null &&
        !Array.isArray(o) &&
        !(o instanceof Date)
    );
}

function isFunction(value: unknown): value is (...args: any[]) => any {
    return typeof value === 'function';
}

function getDescendantProp(obj: any, desc: string): any {
    const root = obj.dashMantineFunctions;
    if (!root || typeof desc !== 'string') return undefined;
    return desc
        .split('.')
        .reduce((current, segment) => current?.[segment], root);
}

function resolveFunctionName(
    prop: any,
    context: Record<string, any> = {}
): any {
    const options = prop.options || {};
    const functionName = getDescendantProp(window, prop.function);

    if (functionName === undefined) {
        throw new Error(
            `No match for [${prop.function}] in window.dashMantineFunctions.`
        );
    }
    if (isFunction(functionName) && context) {
        return (...args: any[]) => functionName(...args, options, context);
    }
    return functionName;
}

/**
 * Resolves a prop or props object recursively, including arrays.
 */
export function resolveProp(prop: any, context: Record<string, any> = {}): any {
    // Resolve function reference objects
    if (isPlainObject(prop) && 'function' in prop) {
        return resolveFunctionName(prop, context);
    }

    // Resolve arrays, including objects nested inside arrays
    if (Array.isArray(prop)) {
        return prop.map((item) => resolveProp(item, context));
    }

    // Resolve plain objects recursively
    if (isPlainObject(prop)) {
        return Object.fromEntries(
            Object.entries(prop).map(([key, value]) => [
                key,
                resolveProp(value, context),
            ])
        );
    }

    return prop;
}