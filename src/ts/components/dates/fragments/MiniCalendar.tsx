import { MiniCalendar as MantineMiniCalendar } from '@mantine/dates';
import '@mantine/dates/styles.css';
import { useDidUpdate } from '@mantine/hooks';
import React, { useState } from 'react';
import { parseFuncProps } from '../../../utils/prop-functions';
import { Props } from '../MiniCalendar';

/** Compact calendar to display a small number of days in a row */
const MiniCalendar = ({
    setProps,
    value,
    persistence,
    persisted_props,
    persistence_type,
    ...others
}: Props) => {
    const [date, setDate] = useState(value);

    useDidUpdate(() => {
        setDate(value);
    }, [value]);

    useDidUpdate(() => {
        setProps({ value: date });
    }, [date]);

    return (
        <MantineMiniCalendar
            onChange={setDate}
            value={date}
            {...parseFuncProps('MiniCalendar', others)}
        />
    );
};

export default MiniCalendar;
