import { BoxProps } from 'props/box';
import { DashBaseProps, PersistenceProps } from 'props/dash';
import { DateInputSharedProps, MonthPickerBaseProps } from 'props/dates';
import { StylesApiProps } from 'props/styles';
import React, { Suspense } from 'react';
import { setPersistence } from '../../utils/dash3';

const LazyMonthPickerInput = React.lazy(
    () =>
        import(
            /* webpackChunkName: "MonthPickerInput" */ './fragments/MonthPickerInput'
        )
);

export interface Props
    extends DashBaseProps,
        PersistenceProps,
        BoxProps,
        DateInputSharedProps,
        MonthPickerBaseProps,
        StylesApiProps {
    /** Dayjs format to display input value, "MMMM D, YYYY" by default  */
    valueFormat?: string;
    /** An integer that represents the number of times that this element has been submitted */
    n_submit?: number;
    /** Debounce time in ms */
    debounce?: boolean | number;
}

/** MonthPickerInput */
const MonthPickerInput = (props: Props) => {
    return (
        <Suspense fallback={null}>
            <LazyMonthPickerInput {...props} />
        </Suspense>
    );
};

setPersistence(MonthPickerInput);

export default MonthPickerInput;
