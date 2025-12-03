import {
    useReactTable,
    getCoreRowModel,
    getSortedRowModel,
    flexRender,
    createColumnHelper,
    type SortingState,
} from '@tanstack/react-table';
import { useState, useMemo } from 'react';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import { ArrowUpDown } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import type { Attribute, Item, ItemValue } from '@/types/infinity';

interface ItemsTableProps {
    data: Item[];
    attributes?: Attribute[];
}

const columnHelper = createColumnHelper<Item>();

// Helper to format cell values based on their type/content
const formatValue = (value: any) => {
    if (value === null || value === undefined) return '-';

    // Handle Objects (e.g., Labels, References)
    if (typeof value === 'object' && !Array.isArray(value)) {
        if (value.name) {
            // Likely a Label or Entity
            return (
                <Badge variant="outline" style={{
                    backgroundColor: value.color ? `${value.color}20` : undefined,
                    borderColor: value.color,
                    color: value.color
                }}>
                    {value.name}
                </Badge>
            );
        }
        // Fallback for other objects
        return JSON.stringify(value);
    }

    // Handle Arrays (e.g., Multiple Select, Members)
    if (Array.isArray(value)) {
        if (value.length === 0) return '-';
        return (
            <div className="flex flex-wrap gap-1">
                {value.map((v, i) => (
                    <span key={i}>{formatValue(v)}</span>
                ))}
            </div>
        );
    }

    // Handle Booleans (Checkbox)
    if (typeof value === 'boolean') {
        return value ? 'Yes' : 'No';
    }

    // Handle Strings (Text, Long Text, Date)
    if (typeof value === 'string') {
        // Simple check for HTML
        if (value.startsWith('<') && value.endsWith('>')) {
            // Strip HTML tags for safety and clean display
            const doc = new DOMParser().parseFromString(value, 'text/html');
            return <span className="line-clamp-2" title={doc.body.textContent || ''}>{doc.body.textContent || '-'}</span>;
        }
        return <span className="line-clamp-2" title={value}>{value}</span>;
    }

    return String(value);
};

export function ItemsTable({ data, attributes = [] }: ItemsTableProps) {
    const [sorting, setSorting] = useState<SortingState>([]);

    const columns = useMemo(() => {
        const baseColumns = [
            columnHelper.accessor('id', {
                header: 'ID',
                cell: (info) => <span className="font-mono text-xs text-muted-foreground">{info.getValue()}</span>,
                size: 100,
            }),
        ];

        // If attributes are provided, use them to generate columns
        if (attributes.length > 0) {
            const attrColumns = attributes.map((attr) =>
                columnHelper.accessor((row) => {
                    // Find the value for this attribute
                    // row.values is likely an array of ItemValue objects
                    const valObj = (row.values as unknown as ItemValue[]).find(v => v.attribute_id === attr.id);
                    return valObj?.data;
                }, {
                    id: attr.id,
                    header: ({ column }) => (
                        <Button
                            variant="ghost"
                            onClick={() => column.toggleSorting(column.getIsSorted() === 'asc')}
                            className="h-8 px-2 text-xs font-medium whitespace-nowrap"
                        >
                            {attr.name}
                            <ArrowUpDown className="ml-2 h-3 w-3" />
                        </Button>
                    ),
                    cell: (info) => <div className="text-xs">{formatValue(info.getValue())}</div>,
                    minSize: 150, // Enforce min width for scrolling
                })
            );
            return [...baseColumns, ...attrColumns];
        }

        // Fallback: Use keys from first item if no attributes provided (legacy behavior)
        // But adapting to the array structure if needed, or just showing raw if structure is unknown
        // Assuming data[0].values is array, this fallback is tricky. 
        // Let's just stick to ID and Created At if no attributes, or try to infer.
        // For now, let's add Created At to the end regardless.
        return baseColumns;

    }, [attributes]);

    // Add Created At column at the end
    const allColumns = [
        ...columns,
        columnHelper.accessor('created_at', {
            header: 'Created At',
            cell: (info) => <span className="text-xs text-muted-foreground whitespace-nowrap">{info.getValue() ? new Date(info.getValue()).toLocaleDateString() : '-'}</span>,
            size: 120,
        }),
    ];

    const table = useReactTable({
        data,
        columns: allColumns,
        getCoreRowModel: getCoreRowModel(),
        getSortedRowModel: getSortedRowModel(),
        onSortingChange: setSorting,
        state: {
            sorting,
        },
    });

    return (
        <div className="rounded-md border border-white/10 bg-card/30 backdrop-blur-sm overflow-hidden flex flex-col h-full max-h-[600px]">
            <div className="overflow-auto flex-1">
                <Table className="relative w-full">
                    <TableHeader className="sticky top-0 bg-card/90 backdrop-blur-md z-10 shadow-sm">
                        {table.getHeaderGroups().map((headerGroup) => (
                            <TableRow key={headerGroup.id} className="border-white/10 hover:bg-transparent">
                                {headerGroup.headers.map((header) => (
                                    <TableHead key={header.id} className="text-xs text-muted-foreground h-10" style={{ minWidth: header.column.columnDef.minSize }}>
                                        {header.isPlaceholder
                                            ? null
                                            : flexRender(header.column.columnDef.header, header.getContext())}
                                    </TableHead>
                                ))}
                            </TableRow>
                        ))}
                    </TableHeader>
                    <TableBody>
                        {table.getRowModel().rows?.length ? (
                            table.getRowModel().rows.map((row) => (
                                <TableRow key={row.id} data-state={row.getIsSelected() && 'selected'} className="border-white/10 hover:bg-white/5">
                                    {row.getVisibleCells().map((cell) => (
                                        <TableCell key={cell.id} className="py-2 align-top">
                                            {flexRender(cell.column.columnDef.cell, cell.getContext())}
                                        </TableCell>
                                    ))}
                                </TableRow>
                            ))
                        ) : (
                            <TableRow>
                                <TableCell colSpan={allColumns.length} className="h-24 text-center text-muted-foreground">
                                    No results.
                                </TableCell>
                            </TableRow>
                        )}
                    </TableBody>
                </Table>
            </div>
        </div>
    );
}
