import { ToolbarToggleGroup as MantineToolbarToggleGroup } from '@mantine/core';
import { BoxProps } from 'props/box';
import { DashBaseProps, PersistenceProps } from 'props/dash';
import { StylesApiProps } from 'props/styles';
import React from 'react';
import { getLoadingState, setPersistence } from '../../../utils/dash3';

interface Props
    extends BoxProps,
        StylesApiProps,
        DashBaseProps,
        PersistenceProps {
    /** `ToolbarToggleItem` components */
    children?: React.ReactNode;
    /** Selection mode: `'single'` allows at most one active item, `'multiple'` allows any number of active items */
    type: 'single' | 'multiple';
    /** Active value(s). A string (or `None`) when `type='single'`, a list of strings when `type='multiple'` */
    value?: string | string[] | null;
    /** Disables all toggle items within this group */
    disabled?: boolean;
}

/** ToolbarToggleGroup - a group of mutually related toggle items with single or multiple selection */
const ToolbarToggleGroup = ({
    children,
    value,
    setProps,
    loading_state,
    persistence,
    persisted_props,
    persistence_type,
    ...others
}: Props) => {
    return (
        <MantineToolbarToggleGroup
            data-dash-is-loading={getLoadingState(loading_state) || undefined}
            value={value as any}
            onChange={(value: string | string[] | null) => setProps({ value })}
            {...others}
        >
            {children}
        </MantineToolbarToggleGroup>
    );
};

setPersistence(ToolbarToggleGroup);

export default ToolbarToggleGroup;
