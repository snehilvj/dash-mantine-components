import { BoxProps } from 'props/box';
import { DashBaseProps, PersistenceProps } from 'props/dash';
import { DateInputSharedProps, YearPickerBaseProps } from 'props/dates';
import { StylesApiProps } from 'props/styles';
import React, { Suspense } from 'react';
import { setPersistence } from '../../utils/dash3';

const LazyYearPickerInput = React.lazy(
    () =>
        import(
            /* webpackChunkName: "YearPickerInput" */ './fragments/YearPickerInput'
        )
);

export interface Props
    extends DashBaseProps,
        PersistenceProps,
        BoxProps,
        DateInputSharedProps,
        YearPickerBaseProps,
        StylesApiProps {
    /** Dayjs format to display input value, "MMMM D, YYYY" by default  */
    valueFormat?: string;
    /** An integer that represents the number of times that this element has been submitted */
    n_submit?: number;
    /** Debounce time in ms */
    debounce?: number;
}

/** YearPickerInput */
const YearPickerInput = (props: Props) => {
    return (
        <Suspense fallback={null}>
            <LazyYearPickerInput {...props} />
        </Suspense>
    );
};

setPersistence(YearPickerInput);

export default YearPickerInput;
