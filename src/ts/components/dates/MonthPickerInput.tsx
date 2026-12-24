import { MonthPickerInput as MantineMonthPickerInput } from '@mantine/dates';
import {
    useDebouncedValue,
    useDidUpdate,
    useFocusWithin,
} from '@mantine/hooks';
import { BoxProps } from 'props/box';
import { DashBaseProps, PersistenceProps } from 'props/dash';
import { DateInputSharedProps, MonthPickerBaseProps } from 'props/dates';
import { StylesApiProps } from 'props/styles';
import React, { useState } from 'react';
import { setPersistence, getLoadingState } from '../../utils/dash3';
import { parseFuncProps } from '../../utils/prop-functions';

interface Props
    extends DashBaseProps,
        PersistenceProps,
        BoxProps,
        DateInputSharedProps,
        MonthPickerBaseProps,
        StylesApiProps {
    /** Dayjs format to display input value, "MMMM YYYY" by default */
    valueFormat?: string;
    /** An integer that represents the number of times that this element has been submitted */
    n_submit?: number;
    /**
     * (boolean | number; default False): If True, changes to input will be sent back to the Dash server only on enter or when losing focus.
     * If it's False, it will send the value back on every change. If a number, it will not send anything back to the Dash server until
     * the user has stopped typing for that number of milliseconds.
     */
    debounce?: boolean | number;
}

/** MonthPickerInput */
const MonthPickerInput = ({
    setProps,
    loading_state,
    n_submit = 0,
    value,
    type = 'default',
    debounce = false,
    popoverProps,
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
    }, [debounced]);

    useDidUpdate(() => {
        // Clears value when X is clicked
        if (focused) {
            setProps({ value: date });
        }
    }, [date]);

    useDidUpdate(() => {
        if (value !== debounced) {
            // If type is multiple or range, sets default value to a list
            setDate(type !== 'default' && !value ? [] : value);
        }
    }, [value]);

    const handleKeyDown = (ev) => {
        if (ev.key === 'Enter') {
            setProps({ n_submit: n_submit + 1 });
        }
    };

    const handleBlur = () => {
        // Don't include n_blur counter because onBlur is called when the calendar is opened
        if (debounce === true) {
            setProps({ value: date });
        }
    };

    return (
        <div ref={ref}>
            <MantineMonthPickerInput
                data-dash-is-loading={
                    getLoadingState(loading_state) || undefined
                }
                onBlur={handleBlur}
                onKeyDown={handleKeyDown}
                onChange={setDate}
                value={date}
                type={type}
                popoverProps={{ returnFocus: true, ...popoverProps }}
                {...parseFuncProps('MonthPickerInput', others)}
            />
        </div>
    );
};

setPersistence(MonthPickerInput);

export default MonthPickerInput;
