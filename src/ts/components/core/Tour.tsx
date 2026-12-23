import {
    FloatingPosition,
    MantineColor,
    Tour as MantineTour,
} from '@mantine/core';
import { BoxProps } from 'props/box';
import { DashBaseProps } from 'props/dash';
import { StylesApiProps } from 'props/styles';
import React from 'react';
import {
    getContextPath,
    getLoadingState,
    newRenderDashComponent,
} from '../../utils/dash3';

interface TourStepData {
    /** CSS selector of the target element to highlight, e.g. `"#my-button"`. The selector is resolved when the step becomes active, so the element does not need to exist when the tour is rendered */
    target?: string;
    /** Step title */
    title?: React.ReactNode;
    /** Step body content */
    body?: React.ReactNode;
    /** Tooltip position relative to the target element, `'bottom'` by default */
    position?: FloatingPosition;
    /** Whether to display the overlay for this step, overrides the `withOverlay` prop of `Tour` */
    withOverlay?: boolean;
    /** Padding around the spotlight cutout in px, overrides the `spotlightPadding` prop of `Tour` */
    spotlightPadding?: number;
    /** Border radius of the spotlight cutout in px, overrides the `spotlightRadius` prop of `Tour` */
    spotlightRadius?: number;
    /** Whether to display a beacon for this step in `beacon` mode, overrides the `mode` behavior */
    withBeacon?: boolean;
}

interface Props extends BoxProps, StylesApiProps, DashBaseProps {
    /** Tour steps. Each step highlights a target element and shows a tooltip with a title and body */
    steps: TourStepData[];
    /** Whether the tour is active, `False` by default. Set to `False` from a callback to close the tour */
    active?: boolean;
    /** Index of the current step. Updated as the user navigates; set it from a callback to control the tour programmatically */
    step?: number;
    /** Uncontrolled default step index, `0` by default */
    defaultStep?: number;
    /** Tour mode. `'guided'` shows steps sequentially, `'beacon'` shows clickable beacons on every target. `'guided'` by default */
    mode?: 'guided' | 'beacon';
    /** Whether to display the overlay, `True` by default */
    withOverlay?: boolean;
    /** Whether pointer events pass through the spotlight cutout to the target element, the rest of the overlay keeps blocking clicks, `False` by default */
    withOverlayInteraction?: boolean;
    /** Whether to display the close button, `True` by default */
    withCloseButton?: boolean;
    /** Whether keyboard navigation is enabled in guided mode, `True` by default */
    withKeyboardNavigation?: boolean;
    /** Whether to scroll target elements into view, `True` by default */
    withScrollIntoView?: boolean;
    /** Padding around the spotlight cutout in px, `8` by default */
    spotlightPadding?: number;
    /** Border radius of the spotlight cutout in px, `4` by default */
    spotlightRadius?: number;
    /** Whether pressing Escape closes the tour, `True` by default */
    closeOnEscape?: boolean;
    /** Whether clicking the overlay closes the tour. With `withOverlayInteraction` only clicks outside the spotlight cutout close it, `False` by default */
    closeOnOverlayClick?: boolean;
    /** Whether to render inside a portal, `True` by default */
    withinPortal?: boolean;
    /** z-index of the tour, `10000` by default */
    zIndex?: string | number;
    /** Duration of the tooltip position transition between steps in ms, `300` by default */
    stepTransitionDuration?: number;
    /** Max width of the tooltip in px, the tooltip always takes this width if the viewport allows, `360` by default */
    maxWidth?: number;
    /** Tour step overlay color, `"rgba(0, 0, 0, 0.5)"` by default */
    overlayColor?: string;
    /** Key of `theme.colors` or any valid CSS color, controls beacon color and the `Next` button color, `theme.primaryColor` by default */
    color?: MantineColor;
    /** Key of `theme.shadows` or any valid CSS box-shadow value, controls the tooltip shadow, `'md'` by default */
    tooltipShadow?: string;
    /** Labels for tour UI elements */
    labels?: {
        /** Label for the skip button, `"Skip"` by default */
        skip?: string;
        /** Label for the back button, `"Back"` by default */
        back?: string;
        /** Label for the next button, `"Next"` by default */
        next?: string;
        /** Label for the close/finish button, `"Close"` by default */
        close?: string;
        /** Label for the beacon button, the step title is appended when it is a string, `"Start tour"` by default */
        beacon?: string;
    };
}

/** Tour - interactive step-by-step onboarding with a spotlight overlay and tooltips */
const Tour = (props: Props) => {
    const { setProps, loading_state, steps, active, step, ...others } = props;

    const componentPath = getContextPath();

    return (
        <MantineTour
            data-dash-is-loading={getLoadingState(loading_state) || undefined}
            active={active}
            step={step}
            onClose={() => setProps({ active: false })}
            onStepChange={(step: number) => setProps({ step })}
            {...others}
        >
            {(steps || []).map((item, index) => (
                <MantineTour.Step
                    key={index}
                    target={item.target}
                    position={item.position}
                    withOverlay={item.withOverlay}
                    spotlightPadding={item.spotlightPadding}
                    spotlightRadius={item.spotlightRadius}
                    withBeacon={item.withBeacon}
                    title={newRenderDashComponent(item.title, index, [
                        ...componentPath,
                        'props',
                        'steps',
                        index,
                        'title',
                    ])}
                >
                    {newRenderDashComponent(item.body, index, [
                        ...componentPath,
                        'props',
                        'steps',
                        index,
                        'body',
                    ])}
                </MantineTour.Step>
            ))}
        </MantineTour>
    );
};

export default Tour;
