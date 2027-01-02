import {
    Notifications,
    notifications,
    notificationsStore,
} from '@mantine/notifications';
import '@mantine/notifications/styles.css';
import React, { useEffect } from 'react';
import {
    getLoadingState,
    renderTempDashComponent,
    stringifyId,
} from '../../../../utils/dash3';
import {
    Props,
    allowedActions,
    allowedPositions,
    appNotifications,
} from '../NotificationContainer';

// Layout key that holds the components shown inside notifications
const NOTIFICATIONS_PATH = '__dmc_notifications';
const COMPONENT_PROPS = ['message', 'icon', 'title'];
let autoKey = 0;

/** NotificationContainer */
const NotificationContainer = (props: Props) => {
    const {
        setProps,
        loading_state,
        sendNotifications,
        hideNotifications,
        clean,
        cleanQueue,
        ...others
    } = props;

    useEffect(() => {
        // Note - the type checking can be removed when it's handled properly in Dash
        if (sendNotifications === undefined || sendNotifications === null)
            return;

        if (!Array.isArray(sendNotifications)) {
            throw new Error(
                `Expected 'sendNotifications' to be a list of dictionaries but received: ${JSON.stringify(sendNotifications)}`
            );
            return;
        }

        sendNotifications.forEach((notification) => {
            const { action, ...realNotification } = notification;

            // Validate action is one of the accepted values
            if (!allowedActions.includes(action || 'show')) {
                throw new Error(
                    `Invalid action: '${action}' passed to action prop; should be one of '${allowedActions.join("','")}'`
                );
                return;
            }
            if (
                !allowedPositions.includes(
                    realNotification?.position || 'bottom-right'
                )
            ) {
                throw new Error(
                    `Invalid position: '${realNotification?.position}' passed to position prop; should be one of '${allowedPositions.join("','")}'`
                );
                return;
            }

            // handle pattern matching  ids
            const normalizedNotification = {
                ...realNotification,
                id: stringifyId(realNotification.id),
            };
            // Notifications are rendered outside the Dash layout, so each
            // component in their props gets a layout key of its own. Dash
            // removes it when the notification closes.
            const layoutKey = normalizedNotification.id ?? `auto-${autoKey++}`;
            const rendered = structuredClone(normalizedNotification);
            COMPONENT_PROPS.forEach((prop) => {
                if (rendered.hasOwnProperty(prop)) {
                    rendered[prop] = renderTempDashComponent(
                        rendered[prop],
                        [NOTIFICATIONS_PATH],
                        `${layoutKey}:${prop}`
                    );
                }
            });
            notifications[action || 'show'](rendered);
        });

        setProps({ sendNotifications: [] }); // Avoid duplicate processing
    }, [sendNotifications]);

    useEffect(() => {
        if (hideNotifications === undefined || hideNotifications === null)
            return;

        if (!Array.isArray(hideNotifications)) {
            throw new Error(
                `Expected 'hideNotifications' to be a list of ids but received: ${JSON.stringify(hideNotifications)}`
            );
            return;
        }

        hideNotifications.forEach((id) => {
            notifications.hide(stringifyId(id));
        });

        setProps({ hideNotifications: [] });
    }, [hideNotifications]);

    useEffect(() => {
        if (cleanQueue) {
            notifications.cleanQueue();
            setProps({ cleanQueue: false });
        }
    }, [cleanQueue]);

    useEffect(() => {
        if (clean) {
            notifications.clean();
            setProps({ clean: false });
        }
    }, [clean]);

    useEffect(() => {
        appNotifications['api'] = notifications;
        appNotifications['store'] = notificationsStore.getState;
    }, []);

    return (
        <Notifications
            data-dash-is-loading={getLoadingState(loading_state) || undefined}
            store={notificationsStore}
            {...others}
        />
    );
};

export default NotificationContainer;
