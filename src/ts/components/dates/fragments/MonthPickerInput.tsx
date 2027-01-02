import { MonthPickerInput as MantineMonthPickerInput } from '@mantine/dates';
import '@mantine/dates/styles.css';
import {
    useDebouncedValue,
    useDidUpdate,
    useFocusWithin,
} from '@mantine/hooks';
import React, { useState } from 'react';
import { getLoadingState } from '../../../utils/dash3';
import { parseFuncProps } from '../../../utils/prop-functions';
import { Props } from '../MonthPickerInput';

/** MonthPickerInput */
const MonthPickerInput = ({
    setProps,
    loading_state,
    n_submit = 0,
    value,
    type,
    debounce = false,
    minDate,
    maxDate,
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
        // display: contents lets the Mantine root be the flex item of the parent
        <div ref={ref} style={{ display: 'contents' }}>
            <MantineMonthPickerInput
                data-dash-is-loading={
                    getLoadingState(loading_state) || undefined
                }
                onBlur={handleBlur}
                onKeyDown={handleKeyDown}
                onChange={setDate}
                value={date}
                type={type}
                minDate={minDate}
                maxDate={maxDate}
                popoverProps={{ returnFocus: true, ...popoverProps }}
                {...parseFuncProps('MonthPickerInput', others)}
            />
        </div>
    );
};

export default MonthPickerInput;
