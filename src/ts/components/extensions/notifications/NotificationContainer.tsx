import type { MantineColor, MantineRadius } from '@mantine/core';
import { BoxProps } from 'props/box';
import { DashBaseProps } from 'props/dash';
import { StylesApiProps } from 'props/styles';
import React, { Suspense } from 'react';

const LazyNotificationContainer = React.lazy(
    () =>
        import(
            /* webpackChunkName: "NotificationContainer" */ './fragments/NotificationContainer'
        )
);

// Define appNotificationHolder as a mutable object
const appNotificationHolder: Record<string, any> = {};
export const allowedActions = ['show', 'update'] as const;
export const allowedPositions = [
    'top-left',
    'top-right',
    'bottom-left',
    'bottom-right',
    'top-center',
    'bottom-center',
] as const;
export type Action = (typeof allowedActions)[number];
export type Position = (typeof allowedPositions)[number];

// Create a proxy for appNotifications
export const appNotifications = new Proxy(appNotificationHolder, {
    get(target, key) {
        if (typeof key === 'symbol') {
            return undefined; // Prevent errors when symbols are used
        }
        if (key === 'store') {
            // Call the function when 'state' is accessed
            return target[key]();
        }
        return target[key];
    },
    set(target, key, value) {
        if (typeof key === 'symbol') {
            return false; // Prevent errors when symbols are used
        }
        target[key] = value;
        return true;
    },
});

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

export interface Props extends BoxProps, StylesApiProps, DashBaseProps {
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

/** NotificationContainer */
const NotificationContainer = (props: Props) => {
    return (
        <Suspense fallback={null}>
            <LazyNotificationContainer {...props} />
        </Suspense>
    );
};

export default NotificationContainer;
