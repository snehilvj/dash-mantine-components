import { DashBaseProps } from 'props/dash';
import { ModalProps } from 'props/modal';
import { StylesApiProps } from 'props/styles';
import React from 'react';

interface Props
    extends Omit<DashBaseProps, 'id'>,
        Omit<ModalProps, 'opened'>,
        Omit<StylesApiProps, 'attributes'> {
    /** Unique ID to identify this component. Required for use with ModalStack */
    id: string;
}

/** Managed Modal for ModalStack */
const ManagedModal = ({ children }: Props) => {
    return <>{children}</>;
};

export default ManagedModal;
