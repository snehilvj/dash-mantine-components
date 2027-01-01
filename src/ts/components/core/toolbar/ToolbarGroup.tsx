import { ToolbarGroup as MantineToolbarGroup } from '@mantine/core';
import { BoxProps } from 'props/box';
import { DashBaseProps } from 'props/dash';
import { StylesApiProps } from 'props/styles';
import React from 'react';
import { getLoadingState } from '../../../utils/dash3';

interface Props extends BoxProps, StylesApiProps, DashBaseProps {
    /** Group content */
    children?: React.ReactNode;
}

/** ToolbarGroup - groups related `Toolbar` controls together */
const ToolbarGroup = (props: Props) => {
    const { setProps, loading_state, children, ...others } = props;

    return (
        <MantineToolbarGroup
            data-dash-is-loading={getLoadingState(loading_state) || undefined}
            {...others}
        >
            {children}
        </MantineToolbarGroup>
    );
};

export default ToolbarGroup;
