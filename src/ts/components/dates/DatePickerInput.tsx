import { BoxProps } from 'props/box';
import { DashBaseProps, PersistenceProps } from 'props/dash';
import { DateInputSharedProps, DatePickerBaseProps } from 'props/dates';
import { StylesApiProps } from 'props/styles';
import React, { Suspense } from 'react';
import { setPersistence } from '../../utils/dash3';

const LazyDatePickerInput = React.lazy(
    () =>
        import(
            /* webpackChunkName: "DatePickerInput" */ './fragments/DatePickerInput'
        )
);

export interface Props
    extends DashBaseProps,
        PersistenceProps,
        BoxProps,
        DateInputSharedProps,
        DatePickerBaseProps,
        StylesApiProps {
    /** Dayjs format to display input value, "MMMM D, YYYY" by default */
    valueFormat?: string;
    /** Specifies days that should be disabled.  Either a list of dates or a function. See https://www.dash-mantine-components.com/functions-as-props */
    disabledDates?: any;
    /** Determines whether today should be highlighted with a border, false by default */
    highlightToday?: boolean;
    /** An integer that represents the number of times that this element has been submitted */
    n_submit?: number;
    /**
     * (boolean | number; default False): If True, changes to input will be sent back to the Dash server only on enter or when losing focus.
     * If it's False, it will send the value back on every change. If a number, it will not send anything back to the Dash server until
     * the user has stopped typing for that number of milliseconds.
     */
    debounce?: boolean | number;
}

/** DatePickerInput */
const DatePickerInput = (props: Props) => {
    return (
        <Suspense fallback={null}>
            <LazyDatePickerInput {...props} />
        </Suspense>
    );
};

setPersistence(DatePickerInput);

export default DatePickerInput;
