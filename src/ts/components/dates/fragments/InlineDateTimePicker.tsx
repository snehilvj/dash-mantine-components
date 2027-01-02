import { InlineDateTimePicker as MantineInlineDateTimePicker } from '@mantine/dates';
import '@mantine/dates/styles.css';
import { useDebouncedValue, useDidUpdate } from '@mantine/hooks';
import React, { useState } from 'react';
import { isDisabled } from '../../../utils/dates';
import { getLoadingState } from '../../../utils/dash3';
import { resolveProp, parseFuncProps } from '../../../utils/prop-functions';
import { Props } from '../InlineDateTimePicker';

/**
 * InlineDateTimePicker
 * Renders a calendar with time picker inline (not in a popup), supporting single or range selection.
 */
const InlineDateTimePicker = ({
    setProps,
    loading_state,
    value,
    debounce = 0,
    n_submit = 0,
    minDate,
    maxDate,
    disabledDates,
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
        setDate(value);
    }, [value]);

    const isExcluded = (date: string) => {
        return isDisabled(date, disabledDates || []);
    };

    const handleOnSubmit = () => {
        setProps({ n_submit: n_submit + 1 });
    };

    return (
        <MantineInlineDateTimePicker
            data-dash-is-loading={getLoadingState(loading_state) || undefined}
            onChange={setDate}
            value={date}
            onSubmit={handleOnSubmit}
            minDate={minDate}
            maxDate={maxDate}
            excludeDate={
                Array.isArray(disabledDates)
                    ? isExcluded
                    : resolveProp(disabledDates)
            }
            {...parseFuncProps('InlineDateTimePicker', others)}
        />
    );
};

export default InlineDateTimePicker;
