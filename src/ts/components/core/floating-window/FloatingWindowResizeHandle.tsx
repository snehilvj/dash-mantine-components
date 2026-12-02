import { FloatingWindow } from '@mantine/core';
import { BoxProps } from 'props/box';
import { DashBaseProps } from 'props/dash';
import React from 'react';
import { getLoadingState } from '../../../utils/dash3';

interface Props extends BoxProps, DashBaseProps {
    /** Handle content, such as an icon or text. Defaults to a resize indicator. */
    children?: React.ReactNode;
}

/** Pointer and keyboard resize handle inside a FloatingWindow. */
const FloatingWindowResizeHandle = (props: Props) => {
    const { children, setProps, loading_state, style, ...others } = props;

    return (
        <FloatingWindow.ResizeHandle
            data-dash-is-loading={getLoadingState(loading_state) || undefined}
            {...others}
            style={[
                {
                    position: others.pos === undefined ? 'absolute' : undefined,
                    right: others.right === undefined ? 0 : undefined,
                    bottom: others.bottom === undefined ? 0 : undefined,
                    width: others.w === undefined ? 20 : undefined,
                    height: others.h === undefined ? 20 : undefined,
                    display: others.display === undefined ? 'flex' : undefined,
                    alignItems: 'center',
                    justifyContent: 'center',
                    cursor: 'nwse-resize',
                },
                style,
            ]}
        >
            {children ?? (
                <span
                    aria-hidden="true"
                    style={{ fontSize: 16, lineHeight: 1 }}
                >
                    ⋰
                </span>
            )}
        </FloatingWindow.ResizeHandle>
    );
};

export default FloatingWindowResizeHandle;
