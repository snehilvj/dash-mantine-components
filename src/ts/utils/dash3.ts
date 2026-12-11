/**
 * Utility functions for working with the Dash component API (Dash 3+)
 *
 * For more details, refer to the Dash documentation:
 * Dash 3 for Component Developers - https://dash.plotly.com/dash-3-for-component-developers
 */
import React, { useState, createElement } from 'react';
import { DashBaseProps } from 'props/dash';
import {
    dissoc,
    has,
    includes,
    isEmpty,
    isNil,
    mergeRight,
    type,
} from 'ramda';

const SIMPLE_COMPONENT_TYPES = ['String', 'Number', 'Null', 'Boolean'];
const isSimpleComponent = (component) =>
    includes(type(component), SIMPLE_COMPONENT_TYPES);

// stringifies object ids used in pattern matching callbacks
export const stringifyId = (id: any): string => {
    return (window as any).dash_component_api.stringifyId(id);
};

export const newRenderDashComponent = (
    component: any,
    index?: number | null,
    basePath?: any[]
) => {
    // Nothing to render.
    if (isNil(component) || isEmpty(component)) {
        return null;
    }

    // Simple stuff such as strings.
    if (isSimpleComponent(component)) {
        return component;
    }

    // Array of stuff.
    if (Array.isArray(component)) {
        return component.map((item, i) =>
            newRenderDashComponent(item, i, [...(basePath || []), i, 'props'])
        );
    }

    // Merge props.
    const allProps = {
        component,
        componentPath: [...(basePath || [])],
        key: index ?? 0,
    };

    // Render the component.
    return createElement(
        (window as any).dash_component_api.ExternalWrapper,
        allProps
    );
};

export const newRenderDashComponents = (
    props: any,
    propsToRender: string[],
    basePath: any[] = []
) => {
    const newProps = structuredClone(props);
    for (let i = 0; i < propsToRender.length; i++) {
        const key = propsToRender[i];
        if (newProps.hasOwnProperty(key)) {
            newProps[key] = newRenderDashComponent(newProps[key], i, [
                ...basePath,
                'props',
                key,
            ]);
        }
    }
    return newProps;
};

/**
 * Render a component that lives outside the layout tree, such as the content
 * of a notification. The component is stored in the Dash layout at
 * `[...basePath, key]` and Dash removes it again when it unmounts.
 */
export const renderTempDashComponent = (
    component: any,
    basePath: any[],
    key: string
) => {
    // Nothing to render.
    if (isNil(component) || isEmpty(component)) {
        return null;
    }

    // Simple stuff such as strings.
    if (isSimpleComponent(component)) {
        return component;
    }

    // Array of stuff.
    if (Array.isArray(component)) {
        return component.map((item, i) =>
            renderTempDashComponent(item, basePath, `${key}:${i}`)
        );
    }

    return createElement((window as any).dash_component_api.ExternalWrapper, {
        component,
        componentPath: [...basePath, key],
        temp: true,
        key,
    });
};

/** Apply persistence settings based on React version */
export const setPersistence = (
    Component: any,
    props: string[] = ['value']
): void => {
    const persistence = { persisted_props: props, persistence_type: 'local' };

    if (
        parseFloat(React.version.substring(0, React.version.lastIndexOf('.'))) <
        18.3
    ) {
        Component.defaultProps = persistence;
    } else {
        Component.dashPersistence = persistence;
    }
};

/**
 * Get the loading state for the current component.
 * The `loading_state` prop is no longer set by Dash (3+); the argument is
 * kept so existing call sites keep working.
 */
export const getLoadingState = (
    loading_state?: DashBaseProps['loading_state']
): boolean => {
    return (window as any).dash_component_api.useDashContext().useLoading();
};

/** Get layout information for a child component */
export const getChildLayout = (child: any): { type: any; props: any } => {
    if (isSimpleComponent(child)) {
        return child; /** returns because of simple component */
    }
    return (window as any).dash_component_api.getLayout(
        child?.props?.componentPath
    );
};

/** Get only the props of a child component */
export const getChildProps = (child: any): any => getChildLayout(child).props;

/** Get the loading state of child components */

export const getLoadingStateChildren = (
    loading_state?: DashBaseProps['loading_state'],
    children?: any
): boolean => {
    const ctx = (window as any).dash_component_api.useDashContext();

    return React.Children.toArray(children).some((child: any) =>
        ctx.useLoading({ rawPath: child.props?.componentPath })
    );
};

/** Apply props to a Dash component */
export const applyDashProps = (component: any, props: Record<string, any>) => {
    return React.cloneElement(component, { ...props });
};

export const getContextPath = () => {
    return (window as any).dash_component_api.useDashContext().componentPath;
};

export const getTargetText = (targetId: string): string | null => {
    const id = stringifyId(targetId);
    const target = document.getElementById(id);
    if (!target) {
        throw new Error(
            'Clipboard copy failed: no element found for target_id ' + targetId
        );
    }

    let text = target.innerText;

    // If no innerText, check if it's an input/textarea/select element
    if (!text && 'value' in target) {
        text = (target as any).value;
    }

    return text || null;
};

export const loadingSelector =
    (componentId: string) =>
    (state: any): boolean => {
        for (const key in state.loading) {
            const load = state.loading[key];
            if (load.length && load[0]?.id === componentId) {
                return false;
            }
        }
        return true;
    };


export const useDash3LoadingCompleted = (componentId: string): boolean => {
    const ctx = (window as any).dash_component_api.useDashContext();

    return ctx.useSelector(loadingSelector(componentId));
};

