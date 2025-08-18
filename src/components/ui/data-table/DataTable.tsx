import React from 'react';

export interface Column<T> {
	key: string;
	title: string;
	dataIndex: keyof T;
	sortable?: boolean;
}

export interface DataTableProps<T> {
	data: T[];
	columns: Column<T>[];
	loading?: boolean;
	selectable?: boolean;
	onRowSelect?: (selectedRows: T[]) => void;
	className?: string;
}

type SortState<T> = { columnKey: string; direction: 'asc' | 'desc' } | null;

export function DataTable<T extends Record<string, unknown>>({
	data,
	columns,
	loading = false,
	selectable = false,
	onRowSelect,
	className,
}: DataTableProps<T>) {
	const [selectedKeys, setSelectedKeys] = React.useState<Set<number>>(new Set());
	const [sort, setSort] = React.useState<SortState<T>>(null);

	const sortedData = React.useMemo(() => {
		if (!sort) return data;
		const { columnKey, direction } = sort;
		const column = columns.find((c) => c.key === columnKey);
		if (!column) return data;
		const sorted = [...data].sort((a, b) => {
			const av = a[column.dataIndex];
			const bv = b[column.dataIndex];
			if (av == null && bv == null) return 0;
			if (av == null) return direction === 'asc' ? -1 : 1;
			if (bv == null) return direction === 'asc' ? 1 : -1;
			if (typeof av === 'number' && typeof bv === 'number') {
				return direction === 'asc' ? av - bv : bv - av;
			}
			return direction === 'asc'
				? String(av).localeCompare(String(bv))
				: String(bv).localeCompare(String(av));
		});
		return sorted;
	}, [data, sort, columns]);

	const toggleSort = (column: Column<T>) => {
		if (!column.sortable) return;
		setSort((prev) => {
			if (!prev || prev.columnKey !== column.key) return { columnKey: column.key, direction: 'asc' };
			if (prev.direction === 'asc') return { columnKey: column.key, direction: 'desc' };
			return null; // remove sort
		});
	};

	const allSelected = selectable && sortedData.length > 0 && selectedKeys.size === sortedData.length;
	const someSelected = selectable && selectedKeys.size > 0 && !allSelected;

	const toggleSelectAll = () => {
		if (!selectable) return;
		setSelectedKeys((prev) => {
			if (prev.size === sortedData.length) return new Set();
			return new Set(sortedData.map((_, idx) => idx));
		});
	};

	const toggleRow = (rowIndex: number) => {
		if (!selectable) return;
		setSelectedKeys((prev) => {
			const next = new Set(prev);
			if (next.has(rowIndex)) next.delete(rowIndex);
			else next.add(rowIndex);
			return next;
		});
	};

	React.useEffect(() => {
		if (onRowSelect) {
			const selectedRows = Array.from(selectedKeys).map((idx) => sortedData[idx]).filter(Boolean);
			onRowSelect(selectedRows);
		}
	}, [selectedKeys, sortedData, onRowSelect]);

	return (
		<div className={["w-full overflow-x-auto", className].filter(Boolean).join(" ")}> 
			<table className="min-w-full border-separate border-spacing-0">
				<thead>
					<tr className="text-left text-sm text-gray-600 dark:text-gray-300">
						{selectable && (
							<th className="sticky left-0 bg-white dark:bg-gray-900 p-0">
								<input
									type="checkbox"
									aria-label="Select all rows"
									checked={allSelected}
									ref={(el) => {
										if (el) el.indeterminate = someSelected;
									}}
									onChange={toggleSelectAll}
									className="mx-3 my-2 h-4 w-4 rounded border-gray-300"
								/>
							</th>
						)}
						{columns.map((col) => (
							<th key={col.key} className="whitespace-nowrap px-4 py-3 font-medium">
								<button
									type="button"
									className="inline-flex items-center gap-1 hover:text-gray-900 dark:hover:text-white"
									onClick={() => toggleSort(col)}
									aria-label={col.sortable ? `Sort by ${col.title}` : undefined}
								>
									{col.title}
									{sort?.columnKey === col.key && (
										<span aria-hidden className="text-xs">
											{sort.direction === 'asc' ? '▲' : '▼'}
										</span>
									)}
								</button>
							</th>
						))}
					</tr>
				</thead>
				<tbody>
					{loading ? (
						<tr>
							<td colSpan={(selectable ? 1 : 0) + columns.length} className="px-4 py-8 text-center text-gray-500">
								<div className="mx-auto h-6 w-6 animate-spin rounded-full border-2 border-gray-300 border-t-transparent dark:border-gray-600" aria-label="Loading" />
							</td>
						</tr>
					) : sortedData.length === 0 ? (
						<tr>
							<td colSpan={(selectable ? 1 : 0) + columns.length} className="px-4 py-8 text-center text-gray-500">
								No data
							</td>
						</tr>
					) : (
						sortedData.map((row, rowIndex) => (
							<tr key={rowIndex} className="odd:bg-gray-50 even:bg-white dark:odd:bg-gray-800 dark:even:bg-gray-900">
								{selectable && (
									<td className="sticky left-0 bg-inherit p-0">
										<input
											type="checkbox"
											aria-label={`Select row ${rowIndex + 1}`}
											checked={selectedKeys.has(rowIndex)}
											onChange={() => toggleRow(rowIndex)}
											className="mx-3 my-2 h-4 w-4 rounded border-gray-300"
										/>
									</td>
								)}
								{columns.map((col) => (
									<td key={col.key} className="whitespace-nowrap px-4 py-3 text-sm text-gray-800 dark:text-gray-100">
										{String(row[col.dataIndex] ?? '')}
									</td>
								))}
							</tr>
						))
					)}
				</tbody>
			</table>
		</div>
	);
}

export default DataTable;


