import {
    OverflowList as MantineOverflowList,
    MantineSpacing,
} from '@mantine/core';
import { BoxProps } from 'props/box';
import { DashBaseProps } from 'props/dash';
import { StylesApiProps } from 'props/styles';
import React from 'react';
import { getLoadingState } from '../../utils/dash3';
import { parseFuncProps } from '../../utils/prop-functions';

interface Props extends BoxProps, StylesApiProps, DashBaseProps {
    /** Array of items to display. Items are usually strings; pass `renderItem` to render anything else. */
    data: any[];
    /** A function that renders a single item, `(item, index) => node`. Defaults to rendering the item as text. See https://www.dash-mantine-components.com/functions-as-props */
    renderItem?: any;
    /** A function that renders the hidden items, `(items) => node`. Defaults to a `+N` indicator. See https://www.dash-mantine-components.com/functions-as-props */
    renderOverflow?: any;
    /** A function that returns a unique key for each item, `(item, index) => key`. Needed to detect reordering when items are objects. See https://www.dash-mantine-components.com/functions-as-props */
    getItemKey?: any;
    /** Number of rows to display, `1` by default */
    maxRows?: number;
    /** Maximum number of visible items */
    maxVisibleItems?: number;
    /** Key of `theme.spacing` or any valid CSS value for `gap`, numbers are converted to rem, `'xs'` by default */
    gap?: MantineSpacing;
    /** Direction from which items are collapsed when they overflow, `'end'` collapses last items, `'start'` collapses first items, `'end'` by default */
    collapseFrom?: 'start' | 'end';
}

// Items must be rendered as elements (not bare text nodes): Mantine measures
// overflow via `container.children`, which only sees element children.
const defaultRenderItem = (item: any) =>
    React.createElement('span', null, item);
// Mantine calls cloneElement on the overflow node and reads its ref, so this
// must return a React element, not a bare string.
const defaultRenderOverflow = (items: any[]) =>
    React.createElement('span', null, `+${items.length}`);

/** OverflowList - Hide items that do not fit in a container and show them as a single collapsed item */
const OverflowList = (props: Props) => {
    const { setProps, loading_state, data, ...others } = props;
    const resolved = parseFuncProps('OverflowList', others);

    return (
        <MantineOverflowList
            data-dash-is-loading={getLoadingState(loading_state) || undefined}
            data={data}
            {...resolved}
            renderItem={resolved.renderItem ?? defaultRenderItem}
            renderOverflow={resolved.renderOverflow ?? defaultRenderOverflow}
        />
    );
};

export default OverflowList;
