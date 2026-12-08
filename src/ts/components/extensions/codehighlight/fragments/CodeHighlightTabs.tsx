import {
    CodeHighlightTabs as MantineCodeHighlightTabs,
    CodeHighlightAdapterProvider,
} from '@mantine/code-highlight';
import '@mantine/code-highlight/styles.css';
import './dmc-code.css';
import React from 'react';
import {
    getLoadingState,
    newRenderDashComponents,
    getContextPath,
} from '../../../../utils/dash3';
import { Props } from '../CodeHighlightTabs';
import { isEmpty } from '../../../../utils/fp';
import { highlightJsAdapter } from '../../../../utils/highlightJsAdapter';

/** Display code in tabs and highlight code with highlight.js */
const CodeHighlightTabs = (props: Props) => {
    const { setProps, loading_state, code, className, ...others } = props;
    const componentPath = getContextPath();
    const renderedCode = [];

    if (Array.isArray(code)) {
        code.forEach((item, index) => {
            renderedCode.push(
                newRenderDashComponents(
                    item,
                    ['icon'],
                    !isEmpty(componentPath)
                        ? [...componentPath, 'props', 'code', index]
                        : []
                )
            );
        });
    } else {
        renderedCode.push(
            newRenderDashComponents(
                code,
                ['icon'],
                !isEmpty(componentPath)
                    ? [...componentPath, 'props', 'code']
                    : []
            )
        );
    }

    return (
        <CodeHighlightAdapterProvider adapter={highlightJsAdapter}>
            <MantineCodeHighlightTabs
                data-dash-is-loading={
                    getLoadingState(loading_state) || undefined
                }
                code={renderedCode}
                className="dmc-code"
                {...others}
            />
        </CodeHighlightAdapterProvider>
    );
};

CodeHighlightTabs.dashChildrenUpdate = true;

export default CodeHighlightTabs;
