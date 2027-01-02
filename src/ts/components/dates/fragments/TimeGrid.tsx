import { TimeGrid as MantineTimeGrid, getTimeRange } from '@mantine/dates';
import '@mantine/dates/styles.css';
import React from 'react';
import { Props } from '../TimeGrid';

/** TimeGrid captures time value from the user with a predefined set of options */
const TimeGrid = ({
    setProps,
    value = '',
    timeRangeData,
    data,
    persistence,
    persisted_props,
    persistence_type,
    ...others
}: Props) => {
    return (
        <MantineTimeGrid
            onChange={(value) => setProps({ value })}
            value={value}
            data={timeRangeData ? getTimeRange(timeRangeData) : data}
            {...others}
        />
    );
};

export default TimeGrid;
