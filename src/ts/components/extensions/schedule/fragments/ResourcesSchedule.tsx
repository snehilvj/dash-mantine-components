import { ResourcesSchedule as MantineResourcesSchedule } from '@mantine/schedule';
import type {
    ScheduleEventData,
    ScheduleLabelsOverride,
    ScheduleResourceData,
    ScheduleResourceGroup,
} from '@mantine/schedule';
import '@mantine/schedule/styles.css';
import type { DayOfWeek } from '@mantine/dates';
import { DashBaseProps } from 'props/dash';
import { StylesApiProps } from 'props/styles';
import { BoxProps } from 'props/box';
import React from 'react';

interface ResourcesDayViewDashProps {
    startTime?: string;
    endTime?: string;
    intervalMinutes?: number;
    minEventSize?: number;

    slotLabelFormat?: string;
    radius?: string;
    startScrollTime?: string;
    scrollAreaProps?: Record<string, any>;

    locale?: string;
    withCurrentTimeIndicator?: boolean;
    withCurrentTimeBubble?: boolean;
    withHeader?: boolean;
    labels?: ScheduleLabelsOverride;

    headerFormat?: string;
    slotWidth?: string | number;
    rowHeight?: string | number;

    highlightBusinessHours?: boolean;
    businessHours?: [string, string];

    groups?: ScheduleResourceGroup[];
    groupLabelWidth?: string | number;

    mode?: 'default' | 'static';
    recurrenceExpansionLimit?: number;
    maxEventsPerTimeSlot?: number;
}

interface ResourcesWeekViewDashProps {
    layout?: 'time' | 'days';
    dayWidth?: string | number;
    startScrollDate?: string;
    startScrollDateTime?: string;
    scrollAreaProps?: Record<string, any>;

    startTime?: string;
    endTime?: string;
    intervalMinutes?: number;
    minEventSize?: number;

    slotLabelFormat?: string;
    weekLabelFormat?: string;
    radius?: string;

    slotWidth?: string | number;
    rowHeight?: string | number;

    locale?: string;
    withCurrentTimeIndicator?: boolean;
    withCurrentTimeBubble?: boolean;
    withHeader?: boolean;
    labels?: ScheduleLabelsOverride;

    highlightBusinessHours?: boolean;
    businessHours?: [string, string];

    groups?: ScheduleResourceGroup[];
    groupLabelWidth?: string | number;

    mode?: 'default' | 'static';
    recurrenceExpansionLimit?: number;

    maxEventsPerTimeSlot?: number;
}

interface ResourcesMonthViewDashProps {
    locale?: string;
    weekdayFormat?: string;
    weekendDays?: DayOfWeek[];
    withWeekendDays?: boolean;
    startScrollDate?: string;
    highlightToday?: boolean;

    radius?: string;
    withHeader?: boolean;

    dayWidth?: string | number;
    rowHeight?: string | number;

    groups?: ScheduleResourceGroup[];
    groupLabelWidth?: string | number;

    labels?: ScheduleLabelsOverride;
    mode?: 'default' | 'static';

    scrollAreaProps?: Record<string, any>;
    maxEventsPerTimeSlot?: number;
    recurrenceExpansionLimit?: number;
}

export interface Props extends BoxProps, StylesApiProps, DashBaseProps {
    /** Meetings to display in the calendar */
    events?: ScheduleEventData[];
    /** Date to display */
    date?: string;
    /** Calendar view */
    view?: 'day' | 'week' | 'month';
    /** Data for the event most recently clicked */
    eventClickData?: ScheduleEventData;
    /** Props passed to the day view */
    dayViewProps?: ResourcesDayViewDashProps;
    /** Props passed to the week view */
    weekViewProps?: ResourcesWeekViewDashProps;
    /** Props passed to the month view */
    monthViewProps?: ResourcesMonthViewDashProps;

    /** Locale for date formatting */
    locale?: string;
    /** Labels override for i18n */
    labels?: ScheduleLabelsOverride;
    /**Interaction mode Default value: default */
     mode?: 'default' | 'static';

    /** Border radius */
    radius?: string | number;
    /** Maximum number of generated recurring instances */
    recurrenceExpansionLimit?: number;
    /** List of resources to display */
    resources: ScheduleResourceData[];
}

const ResourcesSchedule = ({
    setProps,
    events = [],
    eventClickData,
    date,
    view,
    dayViewProps,
    weekViewProps,
    monthViewProps,
    ...others
}: Props) => {
    return (
        <MantineResourcesSchedule
            {...others}
            dayViewProps={dayViewProps}
            weekViewProps={weekViewProps}
            monthViewProps={monthViewProps}
            events={events}
            date={date}
            view={view}
            onDateChange={(date) => setProps({ date })}
            onViewChange={(view) => setProps({ view })}
            onEventClick={(event) => setProps({ eventClickData: event })}
        />
    );
};

export default ResourcesSchedule;
