import type { DatesProviderProps } from '@mantine/dates';
import React, { Suspense } from 'react';

const LazyDatesProvider = React.lazy(
    () =>
        import(
            /* webpackChunkName: "DatesProvider" */ './fragments/DatesProvider'
        )
);

export interface Props extends DatesProviderProps {
    /** Unique ID to identify this component in Dash callbacks. */
    id?: string;
    /** Update props to trigger callbacks. */
    setProps: (props: Record<string, any>) => void;
}

/** DatesProvider */
const DatesProvider = (props: Props) => {
    return (
        <Suspense fallback={null}>
            <LazyDatesProvider {...props} />
        </Suspense>
    );
};

export default DatesProvider;
