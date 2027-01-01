import {
    MantineColor,
    MantineRadius,
    MantineSize,
    Toolbar as MantineToolbar,
} from '@mantine/core';
import { BoxProps } from 'props/box';
import { DashBaseProps } from 'props/dash';
import { StylesApiProps } from 'props/styles';
import React from 'react';
import { getLoadingState } from '../../../utils/dash3';

interface Props extends BoxProps, StylesApiProps, DashBaseProps {
    /** Toolbar content, usually `ToolbarToggle`, `ToolbarToggleGroup`, `ToolbarGroup` and `ToolbarDivider` components */
    children?: React.ReactNode;
    /** Toolbar orientation, `'horizontal'` by default */
    orientation?: 'horizontal' | 'vertical';
    /** Whether arrow key navigation wraps from last to first item, `True` by default */
    loop?: boolean;
    /** Controls size of toggle components, padding and gap, `'md'` by default */
    size?: MantineSize | string;
    /** Key of `theme.radius` or any valid CSS value to set `border-radius`, propagated to all children, `theme.defaultRadius` by default */
    radius?: MantineRadius;
    /** Determines whether the toolbar has a border, `True` by default */
    withBorder?: boolean;
    /** Key of `theme.colors` or any valid CSS color, controls color of child toggle components */
    color?: MantineColor;
    /** Determines whether icon color with filled variant should be changed based on the given `color` prop */
    autoContrast?: boolean;
}

/** Toolbar - accessible container for grouping buttons and controls with keyboard navigation */
const Toolbar = (props: Props) => {
    const { setProps, loading_state, children, ...others } = props;

    return (
        <MantineToolbar
            data-dash-is-loading={getLoadingState(loading_state) || undefined}
            {...others}
        >
            {children}
        </MantineToolbar>
    );
};

export default Toolbar;
