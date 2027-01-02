import { YearPickerInput as MantineYearPickerInput } from '@mantine/dates';
import '@mantine/dates/styles.css';
import { useDebouncedValue, useDidUpdate } from '@mantine/hooks';
import React, { useState } from 'react';
import { getLoadingState } from '../../../utils/dash3';
import { parseFuncProps } from '../../../utils/prop-functions';
import { Props } from '../YearPickerInput';

/** YearPickerInput */
const YearPickerInput = ({
    setProps,
    loading_state,
    n_submit = 0,
    value,
    type,
    debounce = 0,
    minDate,
    maxDate,
    persistence,
    persisted_props,
    persistence_type,
    ...others
}: Props) => {
    const [date, setDate] = useState(value);
    const [debounced] = useDebouncedValue(date, debounce);

    useDidUpdate(() => {
        setProps({ value: date });
    }, [debounced]);

    useDidUpdate(() => {
        if (value !== debounced) {
            setDate(value);
        }
    }, [value]);

    const handleKeyDown = (ev) => {
        if (ev.key === 'Enter') {
            setProps({ n_submit: n_submit + 1 });
        }
    };

    return (
        <MantineYearPickerInput
            data-dash-is-loading={getLoadingState(loading_state) || undefined}
            onKeyDown={handleKeyDown}
            onChange={setDate}
            value={date}
            type={type}
            minDate={minDate}
            maxDate={maxDate}
            {...parseFuncProps('YearPickerInput', others)}
        />
    );
};

export default YearPickerInput;
