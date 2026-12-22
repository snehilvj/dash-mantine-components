import { ToolbarToggle as MantineToolbarToggle } from '@mantine/core';
import { BoxProps } from 'props/box';
import { DashBaseProps } from 'props/dash';
import { StylesApiProps } from 'props/styles';
import React from 'react';
import { getLoadingState } from '../../../utils/dash3';

interface Props extends BoxProps, StylesApiProps, DashBaseProps {
    /** Toggle content, usually an icon */
    children?: React.ReactNode;
    /** If set, the toggle is displayed in active state. A standalone `ToolbarToggle` does not flip this by itself; use a callback from `n_clicks` to `active` to get toggle behavior, or use `ToolbarToggleGroup` for managed selection. */
    active?: boolean;
    /** If set, the toggle is disabled */
    disabled?: boolean;
    /** If set, the toggle width adjusts to content instead of being square, `False` by default */
    autoWidth?: boolean;
    /** An integer that represents the number of times that this element has been clicked on */
    n_clicks?: number;
}

/** ToolbarToggle - a standalone toggle button for use inside a `Toolbar` */
const ToolbarToggle = ({
    children,
    disabled,
    active,
    autoWidth,
    n_clicks = 0,
    setProps,
    loading_state,
    ...others
}: Props) => {
    const increment = () => {
        if (!disabled) {
            setProps({ n_clicks: n_clicks + 1 });
        }
    };

    return (
        <MantineToolbarToggle
            data-dash-is-loading={getLoadingState(loading_state) || undefined}
            active={active}
            disabled={disabled}
            autoWidth={autoWidth}
            onClick={increment}
            {...others}
        >
            {children}
        </MantineToolbarToggle>
    );
};

export default ToolbarToggle;
