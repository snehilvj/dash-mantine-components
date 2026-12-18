import { ToolbarToggleItem as MantineToolbarToggleItem } from '@mantine/core';
import { BoxProps } from 'props/box';
import { DashBaseProps } from 'props/dash';
import { StylesApiProps } from 'props/styles';
import React from 'react';
import { getLoadingState } from '../../../utils/dash3';

interface Props extends BoxProps, StylesApiProps, DashBaseProps {
    /** Item content, usually an icon */
    children?: React.ReactNode;
    /** Value used to identify the item in the parent `ToolbarToggleGroup` */
    value: string;
    /** If set, the toggle item is disabled */
    disabled?: boolean;
    /** If set, the toggle item width adjusts to content instead of being square, `False` by default */
    autoWidth?: boolean;
}

/** ToolbarToggleItem - a single item inside a `ToolbarToggleGroup` */
const ToolbarToggleItem = (props: Props) => {
    const { setProps, loading_state, children, ...others } = props;

    return (
        <MantineToolbarToggleItem
            data-dash-is-loading={getLoadingState(loading_state) || undefined}
            {...others}
        >
            {children}
        </MantineToolbarToggleItem>
    );
};

export default ToolbarToggleItem;
