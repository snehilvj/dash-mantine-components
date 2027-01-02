import { DashBaseProps, PersistenceProps, DebounceProps } from 'props/dash';
import { TimePickerProps } from 'props/dates';
import React, { Suspense } from 'react';
import { setPersistence } from '../../utils/dash3';

const LazyTimePicker = React.lazy(
    () => import(/* webpackChunkName: "TimePicker" */ './fragments/TimePicker')
);

export interface Props
    extends DashBaseProps,
        PersistenceProps,
        DebounceProps,
        TimePickerProps {
    /** Value for controlled component */
    value?: string;
}

/** TimePicker */
const TimePicker = (props: Props) => {
    return (
        <Suspense fallback={null}>
            <LazyTimePicker {...props} />
        </Suspense>
    );
};

setPersistence(TimePicker);

export default TimePicker;
