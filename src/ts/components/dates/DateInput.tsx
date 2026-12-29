import { CalendarLevel, DateInput as MantineDateInput } from '@mantine/dates';
import {
    useDebouncedValue,
    useDidUpdate,
    useFocusWithin,
} from '@mantine/hooks';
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
import React, { useState } from 'react';
import { isDisabled } from '../../utils/dates';
import { setPersistence, getLoadingState } from '../../utils/dash3';
import { resolveProp, parseFuncProps } from '../../utils/prop-functions';
import dayjs from 'dayjs';
import customParseFormat from 'dayjs/plugin/customParseFormat';
dayjs.extend(customParseFormat);

interface Props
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
const DateInput = ({
    setProps,
    loading_state,
    n_submit = 0,
    n_blur = 0,
    value,
    debounce = false,
    minDate,
    maxDate,
    disabledDates,
    persistence,
    persisted_props,
    persistence_type,
    ...others
}: Props) => {
    const [date, setDate] = useState(value);

    const debounceValue = typeof debounce === 'number' ? debounce : 0;
    const [debounced] = useDebouncedValue(date, debounceValue);

    const { ref, focused } = useFocusWithin();

    useDidUpdate(() => {
        if (typeof debounce === 'number' || debounce === false) {
            setProps({ value: date });
        }

        // Ensure the value prop is updated when the date is cleared by clicking the "X" button,
        // even if the input does not have focus.
        if (!focused && debounce === true) {
            setProps({ value: date });
        }
    }, [debounced]);

    useDidUpdate(() => {
        if (value !== debounced) {
            setDate(value);
        }
    }, [value]);

    const handleKeyDown = (ev) => {
        if (ev.key === 'Enter') {
            setProps({
                n_submit: n_submit + 1,
                ...(debounce === true && { value: date }),
            });
        }
    };

    const handleBlur = () => {
        setProps({
            n_blur: n_blur + 1,
            ...(debounce === true && { value: date }),
        });
    };

    const isExcluded = (date: string) => {
        return isDisabled(date, disabledDates || []);
    };

    return (
        // display: contents lets the Mantine root be the flex item of the parent
        <div ref={ref} style={{ display: 'contents' }}>
            <MantineDateInput
                data-dash-is-loading={
                    getLoadingState(loading_state) || undefined
                }
                onBlur={handleBlur}
                onKeyDown={handleKeyDown}
                onChange={setDate}
                value={date}
                minDate={minDate}
                maxDate={maxDate}
                excludeDate={
                    Array.isArray(disabledDates)
                        ? isExcluded
                        : resolveProp(disabledDates)
                }
                {...parseFuncProps('DateInput', others)}
            />
        </div>
    );
};

setPersistence(DateInput);

export default DateInput;
