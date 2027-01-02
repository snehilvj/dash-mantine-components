import { BoxProps } from 'props/box';
import { DashBaseProps, PersistenceProps } from 'props/dash';
import { TimeGridProps } from 'props/dates';
import { StylesApiProps } from 'props/styles';
import React, { Suspense } from 'react';
import { setPersistence } from '../../utils/dash3';

const LazyTimeGrid = React.lazy(
    () => import(/* webpackChunkName: "TimeGrid" */ './fragments/TimeGrid')
);

export interface Props
    extends DashBaseProps,
        PersistenceProps,
        TimeGridProps,
        BoxProps,
        StylesApiProps {
    /** Value for controlled component */
    value?: string;
}

/** TimeGrid captures time value from the user with a predefined set of options */
const TimeGrid = (props: Props) => {
    return (
        <Suspense fallback={null}>
            <LazyTimeGrid {...props} />
        </Suspense>
    );
};

setPersistence(TimeGrid);

export default TimeGrid;
