import type { CalendarLevel } from '@mantine/dates';
import { BoxProps } from 'props/box';
import { DashBaseProps, PersistenceProps, DebounceProps } from 'props/dash';
import {
    CalendarBaseProps,
    DecadeLevelSettings,
    MonthLevelSettings,
    YearLevelSettings,
} from 'props/dates';
import { __ClearButtonProps } from 'props/button';
import { __BaseInputProps, ClearSectionMode } from 'props/input';
import { PopoverProps } from 'props/popover';
import { StylesApiProps } from 'props/styles';
import React, { Suspense } from 'react';
import { setPersistence } from '../../utils/dash3';

const LazyDateInput = React.lazy(
    () => import(/* webpackChunkName: "DateInput" */ './fragments/DateInput')
);

export interface Props
    extends DashBaseProps,
        PersistenceProps,
        DebounceProps,
        BoxProps,
        Omit<__BaseInputProps, 'size'>,
        CalendarBaseProps,
        DecadeLevelSettings,
        YearLevelSettings,
        MonthLevelSettings,
        StylesApiProps {
    /** Value for controlled component */
    value?: string;
    /** Props added to Popover component */
    popoverProps?: Partial<Omit<PopoverProps, 'children'>>;
    /** Determines whether input value can be cleared, adds clear button to right section, false by default */
    clearable?: boolean;
    /** Props added to clear button */
    clearButtonProps?: __ClearButtonProps;
    /** Dayjs format to display input value, "MMMM D, YYYY" by default  */
    valueFormat?: string;
    /** Determines whether input value should be reverted to last known valid value on blur, true by default */
    fixOnBlur?: boolean;
    /** Determines whether value can be deselected when the user clicks on the selected date in the calendar (only when clearable prop is set), defaults to true if clearable prop is set, false otherwise */
    allowDeselect?: boolean;
    /** Max level that user can go up to (decade, year, month), defaults to decade */
    maxLevel?: CalendarLevel;
    /** Current level displayed to the user (decade, year, month), used for controlled component */
    level?: CalendarLevel;
    /** Specifies days that should be disabled.  Either a list of dates or a function. See https://www.dash-mantine-components.com/functions-as-props */
    disabledDates?: any;
    /** Determines whether today should be highlighted with a border, false by default */
    highlightToday?: boolean;
    /** Determines how the clear button and rightSection are rendered default 'both' */
    clearSectionMode?: ClearSectionMode;
    /** A function to parse user input and convert it to date string value */
    dateParser?: any;
}

/** DateInput */
const DateInput = (props: Props) => {
    return (
        <Suspense fallback={null}>
            <LazyDateInput {...props} />
        </Suspense>
    );
};

setPersistence(DateInput);

export default DateInput;
