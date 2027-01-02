import type { MantineSize } from '@mantine/core';
import { BoxProps } from 'props/box';
import { DashBaseProps, PersistenceProps } from 'props/dash';
import { StylesApiProps } from 'props/styles';
import React, { Suspense } from 'react';
import { setPersistence } from '../../utils/dash3';

const LazyMiniCalendar = React.lazy(
    () =>
        import(
            /* webpackChunkName: "MiniCalendar" */ './fragments/MiniCalendar'
        )
);

export interface Props
    extends DashBaseProps,
        PersistenceProps,
        BoxProps,
        StylesApiProps {
    /** Controlled component date value, start date of the interval */
    date?: string;

    /** Uncontrolled component default value, start date of the interval */
    defaultDate?: string;

    /** Selected date, controlled value */
    value?: string | null;

    /** Maximum date that can be selected, date object or date string in `YYYY-MM-DD` format */
    maxDate?: string;

    /** Minimum date that can be selected, date object or date string in `YYYY-MM-DD` format */
    minDate?: string;

    /** Number of days to display in the calendar default 7 */
    numberOfDays?: number;

    /** Dayjs format string for month label default `MMM` */
    monthLabelFormat?: string;

    /** A function that passes props down Day component  based on date. (See https://www.dash-mantine-components.com/functions-as-props) */
    getDayProps?: any;

    /** Component size default 'sm' */
    size?: MantineSize;

    /** dayjs locale used for formatting */
    locale?: string;
}

/** Compact calendar to display a small number of days in a row */
const MiniCalendar = (props: Props) => {
    return (
        <Suspense fallback={null}>
            <LazyMiniCalendar {...props} />
        </Suspense>
    );
};

setPersistence(MiniCalendar);

export default MiniCalendar;
