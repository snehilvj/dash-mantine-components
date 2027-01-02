import { BoxProps } from 'props/box';
import { DashBaseProps, PersistenceProps } from 'props/dash';
import { DatePickerBaseProps } from 'props/dates';
import { StylesApiProps } from 'props/styles';
import React, { Suspense } from 'react';
import { setPersistence } from '../../utils/dash3';

const LazyDatePicker = React.lazy(
    () => import(/* webpackChunkName: "DatePicker" */ './fragments/DatePicker')
);

export interface Props
    extends DashBaseProps,
        PersistenceProps,
        BoxProps,
        DatePickerBaseProps,
        StylesApiProps {
    /** Specifies days that should be disabled */
    disabledDates?: string[];
}

/** Inline date, multiple dates and dates range picker */
const DatePicker = (props: Props) => {
    return (
        <Suspense fallback={null}>
            <LazyDatePicker {...props} />
        </Suspense>
    );
};

setPersistence(DatePicker);

export default DatePicker;
