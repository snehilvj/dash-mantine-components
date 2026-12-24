import { Table } from '@mantine/core';
import { TableElementProps } from 'props/table';
import React from 'react';

/** TableThead */
const TableThead = (props: TableElementProps) => {
    const { setProps, loading_state, tableProps, children, ...others } = props;

    return (
        <Table.Thead {...others} {...tableProps}>
            {children}
        </Table.Thead>
    );
};

export default TableThead;
