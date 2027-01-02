import { DateInput as MantineDateInput } from '@mantine/dates';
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
import dayjs from 'dayjs';
import customParseFormat from 'dayjs/plugin/customParseFormat';
import { Props } from '../DateInput';

dayjs.extend(customParseFormat);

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

export default DateInput;
