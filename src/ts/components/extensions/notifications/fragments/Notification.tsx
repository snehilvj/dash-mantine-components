import { notifications } from '@mantine/notifications';
import '@mantine/notifications/styles.css';
import { useEffect } from 'react';
import { Props } from '../Notification';

/** Notification */
const Notification = (props: Props) => {
    const { action, setProps, loading_state, ...others } = props;

    useEffect(() => {
        console.warn(
            'Notification and NotificationProvider are deprecated and will be removed in a future major release.  Instead, use `NotificationContainer'
        );
        switch (action) {
            case 'show':
                notifications.show(others);
                break;

            case 'update':
                notifications.update(others);
                break;

            case 'hide':
                notifications.hide(others.id);
                break;

            case 'clean':
                notifications.clean();
                break;

            case 'cleanQueue':
                notifications.cleanQueue();
                break;

            default:
                break;
        }
    }, [props]);

    return null;
};

export default Notification;
