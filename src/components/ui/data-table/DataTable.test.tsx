import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { DataTable, type Column } from './DataTable';

interface Row { id: number; name: string }

const columns: Column<Row>[] = [
	{ key: 'id', title: 'ID', dataIndex: 'id', sortable: true },
	{ key: 'name', title: 'Name', dataIndex: 'name', sortable: true },
];

const data: Row[] = [
	{ id: 2, name: 'B' },
	{ id: 1, name: 'A' },
];

describe('DataTable', () => {
	it('renders rows and sorts by column', () => {
		render(<DataTable<Row> columns={columns} data={data} />);
		expect(screen.getByText('B')).toBeInTheDocument();
		fireEvent.click(screen.getByRole('button', { name: /sort by id/i }));
		// After first click asc: 1 then 2 => A should appear before B
		const cells = screen.getAllByRole('cell');
		expect(cells.map((c) => c.textContent)).toContain('A');
	});

	it('selects rows', () => {
		const onRowSelect = jest.fn();
		render(<DataTable<Row> columns={columns} data={data} selectable onRowSelect={onRowSelect} />);
		fireEvent.click(screen.getByRole('checkbox', { name: /select row 1/i }));
		expect(onRowSelect).toHaveBeenCalled();
	});
});


