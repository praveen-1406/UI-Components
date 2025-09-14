import '../../index.css';
import { useState, useEffect, useMemo } from "react";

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
}

const DataTable = <T extends { [key: string]: any }>({
    data,
    columns,
    loading = false,
    selectable = false,
    onRowSelect,
}: DataTableProps<T>) => {
    const [sortConfig, setSortConfig] = useState<{ key: string; direction: "asc" | "desc" } | null>(null);
    const [selectedRows, setSelectedRows] = useState<T[]>([]);

    useEffect(() => {
        if (onRowSelect) {
            onRowSelect(selectedRows);
        }
    }, [selectedRows, onRowSelect]);

    const handleSort = (column: Column<T>) => {
        if (!column.sortable) return;
        let direction: "asc" | "desc" = "asc";
        if (sortConfig && sortConfig.key === column.key && sortConfig.direction === "asc") {
            direction = "desc";
        }
        setSortConfig({ key: column.key, direction });
    };

    const sortedData = useMemo(() => {
        if (!sortConfig) return data;
        const { key, direction } = sortConfig;
        const column = columns.find((col) => col.key === key);
        if (!column) return data;
        const sorted = [...data].sort((a, b) => {
            const aVal = a[column.dataIndex];
            const bVal = b[column.dataIndex];
            if (aVal < bVal) return direction === "asc" ? -1 : 1;
            if (aVal > bVal) return direction === "asc" ? 1 : -1;
            return 0;
        });
        return sorted;
    }, [data, sortConfig, columns]);

    const toggleRow = (row: T) => {
        if (selectedRows.some((r) => r === row)) {
            setSelectedRows(selectedRows.filter((r) => r !== row));
        } else {
            setSelectedRows([...selectedRows, row]);
        }
    };

    if (loading) {
        return <div className="p-4 text-center">Loading...</div>;
    }

    if (data.length === 0) {
        return <div className="p-4 text-center text-gray-500">No data available</div>;
    }

    return (
        <div className="h-screen flex justify-center items-center overflow-x-auto">
            <table className="min-w-full border border-gray-200 bg-gray-100">
                <thead>
                    <tr>
                        {selectable && <th className="border-b px-4 py-2">Select</th>}
                        {columns.map((column) => {
                            const isSorted = sortConfig && sortConfig.key === column.key;
                            return (
                                <th
                                    key={column.key}
                                    className="border-b px-4 py-2 text-left cursor-pointer select-none"
                                    onClick={() => handleSort(column)}
                                >
                                    <div className="flex items-center space-x-1">
                                        <span>{column.title}</span>
                                        {column.sortable && (
                                            <span className="text-xs">
                                                {isSorted ? (sortConfig!.direction === "asc" ? "▲" : "▼") : "⇅"}
                                            </span>
                                        )}
                                    </div>
                                </th>
                            );
                        })}
                    </tr>
                </thead>
                <tbody>
                    {sortedData.map((row, rowIndex) => (
                        <tr key={rowIndex} className="hover:bg-gray-50">
                            {selectable && (
                                <td className="border-b px-4 py-2 text-center">
                                    <input
                                        type="checkbox"
                                        checked={selectedRows.includes(row)}
                                        onChange={() => toggleRow(row)}
                                    />
                                </td>
                            )}
                            {columns.map((column) => (
                                <td key={column.key} className="border-b px-4 py-2">
                                    {row[column.dataIndex]}
                                </td>
                            ))}
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default DataTable;
