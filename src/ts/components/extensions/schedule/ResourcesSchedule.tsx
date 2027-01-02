import React, { Suspense } from 'react';
import { Props } from './fragments/ResourcesSchedule';

// eslint-disable-next-line no-inline-comments
const LazyResourcesSchedule = React.lazy(
    () =>
        import(
            /* webpackChunkName: "ResourcesSchedule" */ './fragments/ResourcesSchedule'
        )
);

const ResourcesSchedule = (props: Props) => {
    return (
        <Suspense fallback={null}>
            <LazyResourcesSchedule {...props} />
        </Suspense>
    );
};

export default ResourcesSchedule;
