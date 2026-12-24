import { Table } from '@mantine/core';
import { TableElementProps } from 'props/table';
import React from 'react';

/** TableTd */
const TableTd = (props: TableElementProps) => {
    const { setProps, loading_state, children, tableProps, ...others } = props;

    return (
        <Table.Td {...others} {...tableProps}>
            {children}
        </Table.Td>
    );
};

export default TableTd;
