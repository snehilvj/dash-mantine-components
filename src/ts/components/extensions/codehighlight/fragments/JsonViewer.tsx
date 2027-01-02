import { JsonViewer as MantineJsonViewer } from '@mantine/code-highlight';
import '@mantine/code-highlight/styles.css';
import React from 'react';
import { getLoadingState } from '../../../../utils/dash3';
import { Props } from '../JsonViewer';

/** Display JSON data as an interactive, collapsible tree */
const JsonViewer = (props: Props) => {
    const {
        setProps,
        loading_state,
        selectedPath,
        selectedValue,
        persistence,
        persisted_props,
        persistence_type,
        ...others
    } = props;

    return (
        <MantineJsonViewer
            data-dash-is-loading={getLoadingState(loading_state) || undefined}
            onExpandedPathsChange={(paths) =>
                setProps({ expandedPaths: paths })
            }
            onValueSelect={(path, value) =>
                setProps({ selectedPath: path, selectedValue: value })
            }
            {...others}
        />
    );
};

export default JsonViewer;
