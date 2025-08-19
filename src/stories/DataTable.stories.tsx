import type { Meta, StoryObj } from '@storybook/react-webpack5';
import React from 'react';
import { DataTable, type Column, type DataTableProps } from '../components/ui/data-table/DataTable';

interface UserRow {
	id: number;
	name: string;
	email: string;
}

const columns: Column<UserRow>[] = [
	{ key: 'id', title: 'ID', dataIndex: 'id', sortable: true },
	{ key: 'name', title: 'Name', dataIndex: 'name', sortable: true },
	{ key: 'email', title: 'Email', dataIndex: 'email', sortable: true },
];

const data: UserRow[] = [
	{ id: 2, name: 'Jane', email: 'jane@example.com' },
	{ id: 1, name: 'John', email: 'john@example.com' },
	{ id: 3, name: 'Alice', email: 'alice@example.com' },
];

const UserTable = (props: DataTableProps<UserRow>) => (
	<DataTable<UserRow> {...props} />
);

const meta: Meta<typeof UserTable> = {
	title: 'UI/DataTable',
	component: UserTable,
};

export default meta;
type Story = StoryObj<typeof UserTable>;

export const Basic: Story = {
	args: {
		columns,
		data,
	},
};

export const Loading: Story = {
	args: {
		columns,
		data: [],
		loading: true,
	},
};

export const Empty: Story = {
	args: {
		columns,
		data: [],
	},
};

export const Selectable: Story = {
	args: {
		columns,
		data,
		selectable: true,
	},
};


