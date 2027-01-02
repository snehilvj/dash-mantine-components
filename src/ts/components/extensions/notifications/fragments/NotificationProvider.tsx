import { Notifications } from '@mantine/notifications';
import '@mantine/notifications/styles.css';
import React, { useEffect } from 'react';
import { getLoadingState } from '../../../../utils/dash3';
import { Props } from '../NotificationProvider';

/** NotificationProvider */
const NotificationProvider = (props: Props) => {
    const { setProps, loading_state, ...others } = props;

    useEffect(() => {
        console.warn(
            'Notification and NotificationProvider are deprecated and will be removed in a future major release.  Instead, use `NotificationContainer'
        );
    }, []);

    return (
        <Notifications
            data-dash-is-loading={getLoadingState(loading_state) || undefined}
            {...others}
        />
    );
};

export default NotificationProvider;
