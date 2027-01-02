import {
    FloatingWindow as MantineFloatingWindow,
    PaperBaseProps,
    FloatingWindowDimensions,
    FloatingWindowSize,
} from '@mantine/core';
import {
    SetFloatingWindowPosition,
    UseFloatingWindowOptions,
} from '@mantine/hooks';
import { BoxProps } from 'props/box';
import { DashBaseProps, PersistenceProps } from 'props/dash';
import { StylesApiProps } from 'props/styles';
import React, { useEffect, useRef } from 'react';
import { getLoadingState, setPersistence } from '../../../utils/dash3';

interface Position {
    /** Distance from the top viewport edge in pixels */
    top?: number;
    /** Distance from the left viewport edge in pixels */
    left?: number;
    /** Distance from the right viewport edge in pixels */
    right?: number;
    /** Distance from the bottom viewport edge in pixels */
    bottom?: number;
}

interface Props
    extends BoxProps,
        PaperBaseProps,
        StylesApiProps,
        DashBaseProps,
        PersistenceProps,
        Omit<
            UseFloatingWindowOptions,
            'onPositionChange' | 'onDragStart' | 'onDragEnd'
        > {
    /** Window content, including an optional FloatingWindowResizeHandle */
    children?: React.ReactNode;
    /** Move the window programmatically. Specify one horizontal and one vertical edge in pixels. */
    position?: Position;
    /** Actual viewport position in pixels. Updated after dragging and programmatic position changes. Read-only  */
    currentPosition?: {
        /** Distance from the left viewport edge */
        x: number;
        /** Distance from the top viewport edge */
        y: number;
    };
    /** Actual window size in pixels. Updated after pointer resizing and immediately for keyboard resizing. Read-only */
    currentSize?: FloatingWindowSize;
    /** Render inside a portal, true by default */
    withinPortal?: boolean;
    /** Props passed to Portal, such as target and reuseTargetNode */
    portalProps?: Record<string, any>;
    /** Window z-index, 400 by default */
    zIndex?: string | number;
    /** Resize configuration in pixels. Add FloatingWindowResizeHandle to enable resizing. */
    dimensions?: FloatingWindowDimensions;
}

/** Draggable, optionally resizable floating window. */
const FloatingWindow = (props: Props) => {
    const {
        children,
        setProps,
        loading_state,
        persistence,
        persisted_props,
        persistence_type,
        position,
        currentPosition,
        currentSize,
        ...others
    } = props;
    const setPositionRef = useRef<SetFloatingWindowPosition>(null);
    const isDragging = useRef(false);
    const isResizing = useRef(false);
    const lastPosition = useRef<Props['currentPosition']>(undefined);
    const lastSize = useRef<FloatingWindowSize>(undefined);

    useEffect(() => {
        if (position) {
            setPositionRef.current?.(position);
        }
    }, [position]);

    const dimensions = {
        ...others.dimensions,
        ...(currentSize && {
            initialWidth: currentSize.width,
            initialHeight: currentSize.height,
        }),
    };

    return (
        <MantineFloatingWindow
            data-dash-is-loading={getLoadingState(loading_state) || undefined}
            {...others}
            initialPosition={
                currentPosition
                    ? {
                          top: currentPosition.y,
                          left: currentPosition.x,
                      }
                    : others.initialPosition
            }
            dimensions={
                others.dimensions || currentSize ? dimensions : undefined
            }
            setPositionRef={setPositionRef}
            onPositionChange={(nextPosition) => {
                lastPosition.current = nextPosition;
                if (!isDragging.current) {
                    setProps({ currentPosition: nextPosition });
                }
            }}
            onDragStart={() => {
                isDragging.current = true;
                lastPosition.current = undefined;
            }}
            onDragEnd={() => {
                isDragging.current = false;
                if (lastPosition.current) {
                    setProps({ currentPosition: lastPosition.current });
                }
            }}
            onSizeChange={(nextSize) => {
                lastSize.current = nextSize;
                if (!isResizing.current) {
                    setProps({ currentSize: nextSize });
                }
            }}
            onResizeStart={() => {
                isResizing.current = true;
                lastSize.current = undefined;
            }}
            onResizeEnd={() => {
                isResizing.current = false;
                if (lastSize.current) {
                    setProps({ currentSize: lastSize.current });
                }
            }}
        >
            {children}
        </MantineFloatingWindow>
    );
};

setPersistence(FloatingWindow, ['currentPosition', 'currentSize']);

export default FloatingWindow;
