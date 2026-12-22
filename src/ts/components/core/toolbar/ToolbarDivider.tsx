import { ToolbarDivider as MantineToolbarDivider } from '@mantine/core';
import { BoxProps } from 'props/box';
import { DashBaseProps } from 'props/dash';
import { StylesApiProps } from 'props/styles';
import React from 'react';
import { getLoadingState } from '../../../utils/dash3';

interface Props extends BoxProps, StylesApiProps, DashBaseProps {}

/** ToolbarDivider - a separator between groups of `Toolbar` controls */
const ToolbarDivider = (props: Props) => {
    const { setProps, loading_state, ...others } = props;

    return (
        <MantineToolbarDivider
            data-dash-is-loading={getLoadingState(loading_state) || undefined}
            {...others}
        />
    );
};

export default ToolbarDivider;
