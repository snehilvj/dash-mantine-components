import { Table } from '@mantine/core';
import { TableElementProps } from 'props/table';
import React from 'react';

/** TableTh */
const TableTh = (props: TableElementProps) => {
    const { setProps, loading_state, tableProps, children, ...others } = props;

    return (
        <Table.Th {...others} {...tableProps}>
            {children}
        </Table.Th>
    );
};

export default TableTh;
