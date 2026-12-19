import {
    Notifications,
    createNotificationsStore,
    notifications,
    type NotificationData,
    type PromiseNotificationOptions,
} from '@mantine/notifications';
import { BoxProps } from 'props/box';
import { DashBaseProps } from 'props/dash';
import { StylesApiProps } from 'props/styles';
import React, { useEffect, useState } from 'react';
import {
    getLoadingState,
    renderTempDashComponent,
    stringifyId,
} from '../../../utils/dash3';
import { MantineColor, MantineRadius } from '@mantine/core';

function createContainerNotifications() {
    const store = createNotificationsStore();
    return {
        store,
        api: {
            show: (notification: NotificationData) =>
                notifications.show(notification, store),
            update: (notification: NotificationData) =>
                notifications.update(notification, store),
            hide: (id: string) => notifications.hide(id, store),
            clean: () => notifications.clean(store),
            cleanQueue: () => notifications.cleanQueue(store),
            promise: <T,>(
                promise: Promise<T>,
                options: PromiseNotificationOptions<T>
            ) => notifications.promise(promise, options, store),
            updateState: (update: Parameters<typeof notifications.updateState>[1]) =>
                notifications.updateState(store, update),
        },
    };
}

const mountedContainers = new Map<
    ReturnType<typeof createContainerNotifications>,
    string | undefined
>();
const allowedActions = ['show', 'update'] as const;
const allowedPositions = [
    'top-left',
    'top-right',
    'bottom-left',
    'bottom-right',
    'top-center',
    'bottom-center',
] as const;
export type Action = (typeof allowedActions)[number];
export type Position = (typeof allowedPositions)[number];

export const appNotifications = {
    get api() {
        return mountedContainers.keys().next().value?.api;
    },
    get store() {
        return mountedContainers.keys().next().value?.store.getState();
    },
    forContainer(id: string | Record<string, unknown>) {
        const key = stringifyId(id);
        for (const [container, containerId] of Array.from(mountedContainers)) {
            if (containerId === key) {
                return {
                    api: container.api,
                    get store() {
                        return container.store.getState();
                    },
                };
            }
        }
    },
};

interface Notification extends BoxProps, StylesApiProps {
    /** Controls notification line or icon color, key of `theme.colors` or any valid CSS color, `theme.primaryColor` by default */
    color?: MantineColor;
    /** Key of `theme.radius` or any valid CSS value to set `border-radius`, `theme.defaultRadius` by default */
    radius?: MantineRadius | number;
    /** Notification icon, replaces color line */
    icon?: any;
    /** Notification title, displayed before body */
    title?: any;
    /** Replaces colored line or icon with Loader component */
    loading?: boolean;
    /** Determines whether notification should have a border, `false` by default */
    withBorder?: boolean;
    /** Determines whether close button should be visible, `true` by default */
    withCloseButton?: boolean;
    /** Props passed down to the close button */
    closeButtonProps?: Record<string, any>;
    /** Notification id, can be used to close or update notification */
    id?: string;
    /** Notification message, required for all notifications */
    message: any;
    /** Determines whether notification should be closed automatically,
     *  number is auto close timeout in ms, overrides `autoClose` from `NotificationContainer`
     * */
    autoClose?: boolean | number;
    /** action */
    action?: Action;
    /** Position on the screen to display the notification.  */
    position?: Position;
    /** Determines whether a progress line that fills up until the notification auto closes is displayed at the bottom of every notification, can be overwritten for individual notifications in `notifications.show` and `notifications.update` functions default false */
    withAutoCloseProgress?: boolean;
}

interface Props extends BoxProps, StylesApiProps, DashBaseProps {
    /** Notifications position, `'bottom-right'` by default */
    position?: Position;
    /** Auto close timeout for all notifications in ms, `false` to disable auto close, can be overwritten for individual notifications in `notifications.show` function, `4000` by defualt */
    autoClose?: number | false;
    /** Notification transition duration in ms, `250` by default */
    transitionDuration?: number;
    /** Notification width, cannot exceed 100%, `440` by default */
    containerWidth?: number | string;
    /** Notification `max-height`, used for transitions, `200` by default */
    notificationMaxHeight?: number | string;
    /** Maximum number of notifications displayed at a time, other new notifications will be added to queue, `5` by default */
    limit?: number;
    /** Notifications container z-index, `400` by default */
    zIndex?: string | number;
    /** Determines whether notifications container should be rendered inside `Portal`, `true` by default */
    withinPortal?: boolean;
    /** Props to pass down to the Portal when withinPortal is true */
    portalProps?: object;
    /** Notifications to show or update */
    sendNotifications?: Notification[];
    /** Notifications (ids) to be removed  from state or queue*/
    hideNotifications?: string[];
    /** Notifications API: removes all notifications from the notifications state and queue*/
    clean?: boolean;
    /** Notifications API: removes all notifications from the queue*/
    cleanQueue?: boolean;
    /** Determines whether notifications can be dismissed by dragging left or right default true */
    allowDragDismiss?: boolean;
    /** Determines whether notifications can be dismissed with horizontal scroll gesture while hovered default true */
    allowScrollDismiss?: boolean;
    /** Determines which notifications should pause auto close on hover, `'all'` – pauses auto close for all notifications when any notification is hovered, `'notification'` – pauses auto close only for the hovered notification default 'all' */
    pauseResetOnHover?: 'all' | 'notification';
    /** Controls how notifications are positioned in the stack, `'default'` – standard vertical list, `'stacked'` – only first notification is fully visible, rest are stacked behind default 'default' */
    layout?: 'default' | 'stacked';
    /** Determines whether notifications display an auto-close progress bar */
    withAutoCloseProgress?: boolean;
}

// Layout key that holds the components shown inside notifications
const NOTIFICATIONS_PATH = '__dmc_notifications';
const COMPONENT_PROPS = ['message', 'icon', 'title'];
let autoKey = 0;
let autoContainerKey = 0;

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
    const [container] = useState(createContainerNotifications);
    const [instanceKey] = useState(() => `container-${autoContainerKey++}`);
    const { api, store } = container;
    const containerId = props.id == null ? undefined : stringifyId(props.id);
    const containerPath = containerId ?? instanceKey;

    useEffect(() => {
        if (containerId !== undefined) {
            for (const existingId of Array.from(mountedContainers.values())) {
                if (existingId === containerId) {
                    console.warn(
                        `NotificationContainer: id "${containerId}" is already registered by another mounted NotificationContainer.`
                    );
                    break;
                }
            }
        }
        mountedContainers.set(container, containerId);
        return () => {
            mountedContainers.delete(container);
        };
    }, [container, containerId]);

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
            const layoutKey =
                normalizedNotification.id ?? `auto-${autoKey++}`;
            const rendered = structuredClone(normalizedNotification);
            COMPONENT_PROPS.forEach((prop) => {
                if (rendered.hasOwnProperty(prop)) {
                    rendered[prop] = renderTempDashComponent(
                        rendered[prop],
                        [NOTIFICATIONS_PATH, containerPath],
                        `${layoutKey}:${prop}`
                    );
                }
            });
            api[action || 'show'](rendered);
        });

        setProps({ sendNotifications: [] }); // Avoid duplicate processing
    }, [api, sendNotifications]);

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
            api.hide(stringifyId(id));
        });

        setProps({ hideNotifications: [] });
    }, [api, hideNotifications]);

    useEffect(() => {
        if (cleanQueue) {
            api.cleanQueue();
            setProps({ cleanQueue: false });
        }
    }, [api, cleanQueue]);

    useEffect(() => {
        if (clean) {
            api.clean();
            setProps({ clean: false });
        }
    }, [api, clean]);

    return (
        <Notifications
            data-dash-is-loading={getLoadingState(loading_state) || undefined}
            store={store}
            {...others}
        />
    );
};

export default NotificationContainer;
