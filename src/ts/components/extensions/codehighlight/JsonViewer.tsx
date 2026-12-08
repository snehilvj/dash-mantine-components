import { BoxProps } from 'props/box';
import { DashBaseProps } from 'props/dash';
import { StylesApiProps } from 'props/styles';
import React, { Suspense } from 'react';

const LazyJsonViewer = React.lazy(
    () => import(/* webpackChunkName: "JsonViewer" */ './fragments/JsonViewer')
);

export interface Props extends BoxProps, StylesApiProps, DashBaseProps {
    /** JSON data to display */
    value: any;
    /** Label displayed for the root node, `False` by default */
    rootName?: string | false;
    /** Number of levels to expand by default, `1` by default */
    defaultExpandDepth?: number;
    /** Expanded node paths. Updated as the user expands and collapses nodes. */
    expandedPaths?: string[];
    /** Max number of items to show before truncation, `100` by default */
    maxDisplayLength?: number;
    /** Show type badges next to values, `False` by default */
    withTypes?: boolean;
    /** Show item count for objects/arrays, `False` by default */
    withSize?: boolean;
    /** Show copy button on hover for individual nodes, `False` by default */
    withCopy?: boolean;
    /** Show a copy button to copy the entire JSON, `False` by default */
    withCopyButton?: boolean;
    /** Show quotes around string values, `True` by default */
    withQuotes?: boolean;
    /** Show quotes around keys, `False` by default */
    withKeyQuotes?: boolean;
    /** Collapse strings longer than this value, `False` by default */
    collapseStringsAfterLength?: number | false;
    /** Sort object keys, `False` by default */
    sortKeys?: boolean;
    /** Group arrays into chunks when array length exceeds this value, `False` by default */
    groupArraysAfterLength?: number | false;
    /** Key of `theme.radius` or any valid CSS value to set border-radius, `'sm'` by default */
    radius?: string | number;
    /** Font size, `'13px'` by default */
    fontSize?: string | number;
    /** Indent width in px, `16` by default */
    indentWidth?: number;
    /** Adds border to the root element, `False` by default */
    withBorder?: boolean;
    /** Label for copy button, `'Copy'` by default */
    copyLabel?: string;
    /** Label for copied state, `'Copied'` by default */
    copiedLabel?: string;
    /** Label for expand all button, `'Expand all'` by default */
    expandAllLabel?: string;
    /** Label for collapse all button, `'Collapse all'` by default */
    collapseAllLabel?: string;
    /** Show expand all / collapse all controls, `False` by default */
    withControls?: boolean;
    /** Map of JSON paths to highlight type (`'added'` or `'removed'`) */
    highlightItems?: Record<string, 'added' | 'removed'>;
    /** When `True`, all nodes are expanded and expand/collapse is disabled, `False` by default */
    allExpanded?: boolean;
    /** Show line numbers, `False` by default */
    withLineNumbers?: boolean;
    /** Show expand/collapse chevrons, `False` by default */
    withChevrons?: boolean;
    /** (read-only) Path of the most recently selected value */
    selectedPath?: string[];
    /** (read-only) The most recently selected value */
    selectedValue?: any;
}

/** JsonViewer - Display JSON data as an interactive, collapsible tree */
const JsonViewer = (props: Props) => {
    return (
        <Suspense fallback={null}>
            <LazyJsonViewer {...props} />
        </Suspense>
    );
};

export default JsonViewer;
