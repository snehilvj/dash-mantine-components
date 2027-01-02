import { ActionIconProps } from 'props/actionicon';
import { BoxProps } from 'props/box';
import { DashBaseProps, PersistenceProps } from 'props/dash';
import {
    CalendarBaseProps,
    CalendarSettings,
    DateInputSharedProps,
} from 'props/dates';
import { StylesApiProps } from 'props/styles';
import React, { Suspense } from 'react';
import { setPersistence } from '../../utils/dash3';

const LazyDateTimePicker = React.lazy(
    () =>
        import(
            /* webpackChunkName: "DateTimePicker" */ './fragments/DateTimePicker'
        )
);

type DateTimePickerPreset = {
    value: string;
    label: string;
};

export interface Props
    extends DashBaseProps,
        PersistenceProps,
        BoxProps,
        Omit<
            DateInputSharedProps,
            'classNames' | 'styles' | 'closeOnChange' | 'size'
        >,
        CalendarBaseProps,
        CalendarSettings,
        StylesApiProps {
    /** Dayjs format to display input value, "DD/MM/YYYY HH:mm" by default or function  */
    valueFormat?: string | object;
    /** Controlled component value */
    value?: string;
    /** Props passed the TimePicker component */
    timePickerProps?: object;
    /** Props passed down to the submit button */
    submitButtonProps?: Omit<ActionIconProps, 'n_click'> & any;
    /** Determines whether seconds input should be rendered */
    withSeconds?: boolean;
    /** Specifies days that should be disabled.  Either a list of dates or a function. See https://www.dash-mantine-components.com/functions-as-props */
    disabledDates?: any;
    /** An integer that represents the number of times that this element has been submitted */
    n_submit?: number;
    /** Debounce time in ms */
    debounce?: number;
    /** Determines whether today should be highlighted with a border, false by default */
    highlightToday?: boolean;
    /** Predefined values to pick from */
    presets?: DateTimePickerPreset[];
    /** Initial displayed date */
    defaultDate?: string;
    /** Picker type: range or default default 'default' */
    type?: 'range' | 'default';
}

/** DateTimePicker */
const DateTimePicker = (props: Props) => {
    return (
        <Suspense fallback={null}>
            <LazyDateTimePicker {...props} />
        </Suspense>
    );
};

setPersistence(DateTimePicker);

export default DateTimePicker;
