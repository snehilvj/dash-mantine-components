/**
 * Dash 2 fallback for rendering components passed as props.
 *
 * Ported from dash-extensions-js (MIT, https://github.com/emilhe/dash-extensions-js)
 * with its ramda helpers replaced by native JS, so DMC no longer bundles ramda.
 */
import React from 'react';
import { isEmpty, omit, type } from './fp';

// Same value as prop-types/lib/ReactPropTypesSecret
const ReactPropTypesSecret = 'SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED';

/**
 * Assert that the values match with the type specs.
 * Copied from the Dash main repo.
 */
function checkPropTypes(
    typeSpecs: Record<string, any>,
    values: Record<string, any>,
    location: string,
    componentName: any
): string {
    const errors = [];
    for (const typeSpecName in typeSpecs) {
        if (typeSpecs.hasOwnProperty(typeSpecName)) {
            let error;
            // Prop type validation may throw. In case they do, we don't want to
            // fail the render phase where it didn't fail before. So we log it.
            try {
                if (typeof typeSpecs[typeSpecName] !== 'function') {
                    error = Error(
                        (componentName || 'React class') +
                            ': ' +
                            location +
                            ' type `' +
                            typeSpecName +
                            '` is invalid; ' +
                            'it must be a function, usually from the `prop-types` package, but received `' +
                            typeof typeSpecs[typeSpecName] +
                            '`.'
                    );
                    error.name = 'Invariant Violation';
                } else {
                    error = typeSpecs[typeSpecName](
                        values,
                        typeSpecName,
                        componentName,
                        location,
                        null,
                        ReactPropTypesSecret
                    );
                }
            } catch (ex) {
                error = ex;
            }
            if (error && !(error instanceof Error)) {
                errors.push(
                    (componentName || 'React class') +
                        ': type specification of ' +
                        location +
                        ' `' +
                        typeSpecName +
                        '` is invalid; the type checker ' +
                        'function must return `null` or an `Error` but returned a ' +
                        typeof error +
                        '. ' +
                        'You may have forgotten to pass an argument to the type checker ' +
                        'creator (arrayOf, instanceOf, objectOf, oneOf, oneOfType, and ' +
                        'shape all require an argument).'
                );
            }
            if (error instanceof Error) {
                errors.push('Failed ' + location + ' type: ' + error.message);
            }
        }
    }
    return errors.join('\n\n');
}

/** Turns prop-types error messages into clearer Dash-style errors */
function propTypeErrorHandler(
    message: string,
    props: Record<string, any>,
    componentType: string
): never {
    const messageParts = message.split('`');
    let errorMessage;
    if (message.includes('is marked as required')) {
        const invalidPropPath = messageParts[1];
        errorMessage = `${invalidPropPath} in ${componentType}`;
        if (props.id) {
            errorMessage += ` with ID "${props.id}"`;
        }
        errorMessage += ' is required but it was not provided.';
    } else if (message.includes('Bad object')) {
        // Handle .exact errors
        errorMessage =
            message.split('supplied to ')[0] +
            `supplied to ${componentType}` +
            '.\nBad' +
            message.split('.\nBad')[1];
    } else if (
        message.includes('Invalid ') &&
        message.includes(' supplied to ')
    ) {
        const invalidPropPath = messageParts[1];

        errorMessage = `Invalid argument \`${invalidPropPath}\` passed into ${componentType}`;
        if (props.id) {
            errorMessage += ` with ID "${props.id}"`;
        }
        errorMessage += '.';

        // Not all error messages include the expected value.
        if (message.includes(', expected ')) {
            const expectedPropType = message.split(', expected ')[1];
            errorMessage += `\nExpected ${expectedPropType}`;
        }

        // Not all error messages include the type.
        if (message.includes(' of type `')) {
            const invalidPropTypeProvided = message
                .split(' of type `')[1]
                .split('`')[0];
            errorMessage += `\nWas supplied type \`${invalidPropTypeProvided}\`.`;
        }

        if (Object.prototype.hasOwnProperty.call(props, invalidPropPath)) {
            const jsonSuppliedValue = JSON.stringify(
                props[invalidPropPath],
                null,
                2
            );
            if (jsonSuppliedValue) {
                if (jsonSuppliedValue.includes('\n')) {
                    errorMessage += `\nValue provided: \n${jsonSuppliedValue}`;
                } else {
                    errorMessage += `\nValue provided: ${jsonSuppliedValue}`;
                }
            }
        }
    } else {
        // Unknown prop type warning: throw the default React error
        throw new Error(message);
    }

    throw new Error(errorMessage);
}

function createElement(element, props, extraProps, children) {
    const allProps = { ...props, ...extraProps };
    if (Array.isArray(children)) {
        return React.createElement(element, allProps, ...children);
    }
    return React.createElement(element, allProps, children);
}

function CheckedComponent(p) {
    const { element, extraProps, props, children, type: componentType } = p;

    const errorMessage = checkPropTypes(
        element.propTypes,
        props,
        'component prop',
        element
    );
    if (errorMessage) {
        propTypeErrorHandler(errorMessage, props, componentType);
    }

    return createElement(element, props, extraProps, children);
}

function stringifyId(id: any) {
    if (typeof id !== 'object') {
        return id;
    }
    const stringifyVal = (v) => (v && v.wild) || JSON.stringify(v);
    const parts = Object.keys(id)
        .sort()
        .map((k) => JSON.stringify(k) + ':' + stringifyVal(id[k]));
    return '{' + parts.join(',') + '}';
}

const SIMPLE_COMPONENT_TYPES = ['String', 'Number', 'Null', 'Boolean'];
const isSimpleComponent = (component) =>
    SIMPLE_COMPONENT_TYPES.includes(type(component));

const NOT_LOADING = { is_loading: false };

const resolveComponent = (component) => {
    const { type: componentType, namespace } = component;
    const ns = (window as any)[namespace];
    if (ns) {
        if (ns[componentType]) {
            return ns[componentType];
        }
        throw new Error(`Component ${componentType} not found in ${namespace}`);
    }
    throw new Error(`${namespace} was not found.`);
};

export function renderDashComponent(component: any, index: number = null) {
    // Nothing to render.
    if (component == null || isEmpty(component)) {
        return null;
    }
    // Simple stuff such as strings.
    if (isSimpleComponent(component)) {
        return component;
    }
    // Array of stuff.
    if (Array.isArray(component)) {
        return component.map((item, i) => renderDashComponent(item, i));
    }
    // Render an actual Dash component.
    const element = resolveComponent(component);
    const props = omit(['children'], component.props);
    const children = renderDashComponent(component.props.children);
    // Turn object ids (for wildcards) into unique strings.
    if (type(props.id) === 'Object') {
        props.id = stringifyId(props.id);
    }
    // Set loading as not-loading, and bind a dummy setProps handler.
    const extraProps = {
        loading_state: NOT_LOADING,
        setProps: () => null,
    };
    const allProps = {
        props,
        element,
        extraProps,
        type: component.type,
        key: index,
    };
    return React.createElement(CheckedComponent, allProps, children);
}

export function renderDashComponents(props: any, propsToRender: string[]) {
    for (let i = 0; i < propsToRender.length; i++) {
        const key = propsToRender[i];
        if (props.hasOwnProperty(key)) {
            props[key] = renderDashComponent(props[key]);
        }
    }
    return props;
}
