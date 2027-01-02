import { DatesProvider as MantineDatesProvider } from '@mantine/dates';
import '@mantine/dates/styles.css';
import dayjs from 'dayjs';
import React from 'react';
import { Props } from '../DatesProvider';

const REGISTERED = {};

/** DatesProvider */
const DatesProvider = (props: Props) => {
    const { settings, children, setProps, ...others } = props;
    const { locale } = settings;

    if (!REGISTERED[locale]) {
        REGISTERED[locale] = true;
        const localeObject = window[`dayjs_locale_${locale}`];
        if (localeObject) {
            dayjs.locale(locale, localeObject);
        }
    }

    return (
        <MantineDatesProvider settings={settings} {...others}>
            {children}
        </MantineDatesProvider>
    );
};

export default DatesProvider;
