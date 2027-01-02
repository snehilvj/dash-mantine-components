import { DatePickerInput as MantineDatePickerInput } from '@mantine/dates';
import '@mantine/dates/styles.css';
import {
    useDebouncedValue,
    useDidUpdate,
    useFocusWithin,
} from '@mantine/hooks';
import React, { useState } from 'react';
import { isDisabled } from '../../../utils/dates';
import { getLoadingState } from '../../../utils/dash3';
import { resolveProp, parseFuncProps } from '../../../utils/prop-functions';
import { Props } from '../DatePickerInput';

/** DatePickerInput */
const DatePickerInput = ({
    setProps,
    loading_state,
    n_submit = 0,
    type = 'default',
    value,
    debounce = false,
    minDate,
    maxDate,
    disabledDates,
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

    const handleKeyDown = (ev: React.KeyboardEvent) => {
        // Enter key opens calendar, so don't call setProps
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

    const isExcluded = (date: string) => isDisabled(date, disabledDates || []);

    return (
        // display: contents lets the Mantine root be the flex item of the parent
        <div ref={ref} style={{ display: 'contents' }}>
            <MantineDatePickerInput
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
                excludeDate={
                    Array.isArray(disabledDates)
                        ? isExcluded
                        : resolveProp(disabledDates)
                }
                popoverProps={{ returnFocus: true, ...popoverProps }}
                {...parseFuncProps('DatePickerInput', others)}
            />
        </div>
    );
};

export default DatePickerInput;
