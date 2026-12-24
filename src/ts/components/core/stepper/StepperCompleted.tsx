import React from 'react';

interface Props {
    /** Content */
    children?: React.ReactNode;
}

/** StepperCompleted */
const StepperCompleted = (props: Props) => {
    const { children } = props;

    return <>{children}</>;
};

export default StepperCompleted;
