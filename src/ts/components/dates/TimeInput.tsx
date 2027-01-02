import { BoxProps } from 'props/box';
import { DashBaseProps, PersistenceProps, DebounceProps } from 'props/dash';
import { TimeInputProps } from 'props/dates';
import { __BaseInputProps } from 'props/input';
import { StylesApiProps } from 'props/styles';
import React, { Suspense } from 'react';
import { setPersistence } from '../../utils/dash3';

const LazyTimeInput = React.lazy(
    () => import(/* webpackChunkName: "TimeInput" */ './fragments/TimeInput')
);

export interface Props
    extends DashBaseProps,
        PersistenceProps,
        DebounceProps,
        TimeInputProps,
        BoxProps,
        Omit<__BaseInputProps, 'size'>,
        StylesApiProps {
    /** Value for controlled component */
    value?: string;
}

/** TimeInput */
const TimeInput = (props: Props) => {
    return (
        <Suspense fallback={null}>
            <LazyTimeInput {...props} />
        </Suspense>
    );
};

setPersistence(TimeInput);

export default TimeInput;
