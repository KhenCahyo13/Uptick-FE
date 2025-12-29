import { flexRender, type Table as TanstackTableType } from "@tanstack/react-table";

import { FallbackAction } from "../fallback/action";
import { FallbackImage } from "../fallback/image";
import { Loader } from "../fallback/loader";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../ui/table";

export interface DataTableBodyProps<TTable> {
    table: TanstackTableType<TTable>;
    isLoading: boolean;
    isError: boolean;
    refetchData: () => void;
    fallbackMessage?: string;
    loaderMessage?: string;
    onRowClick?: () => void;
}

export const DataTableBody = <TTable,>({
    table,
    isLoading,
    isError,
    refetchData,
    fallbackMessage = "Data not found.",
    loaderMessage = "Loading data...",
    onRowClick
}: DataTableBodyProps<TTable>) => (
    <Table>
        <TableHeader>
            {table.getHeaderGroups().map((headerGroup) => (
                <TableRow key={headerGroup.id}>
                    {headerGroup.headers.map((header) => {
                        return (
                            <TableHead key={header.id}>
                                {header.isPlaceholder
                                    ? null
                                    : flexRender(
                                        header.column.columnDef.header,
                                        header.getContext()
                                    )}
                            </TableHead>
                        )
                    })}
                </TableRow>
            ))}
        </TableHeader>
        <TableBody>
            {isLoading ? (
                <TableRow>
                    <TableCell colSpan={table.getHeaderGroups()[0].headers.length} className="text-center py-8">
                        <Loader label={loaderMessage} />
                    </TableCell>
                </TableRow>
            ) : isError ? (
                <TableRow>
                    <TableCell colSpan={table.getHeaderGroups()[0].headers.length} className="text-center py-8">
                        <FallbackAction
                            onAction={refetchData}
                        />
                    </TableCell>
                </TableRow>
            ) : (
                <>
                    {table.getRowModel().rows?.length ? (
                        table.getRowModel().rows.map((row) => (
                            <TableRow
                                key={row.id}
                                data-state={row.getIsSelected() && "selected"}
                                onClick={onRowClick}
                            >
                                {row.getVisibleCells().map((cell) => (
                                    <TableCell key={cell.id}>
                                        {flexRender(cell.column.columnDef.cell, cell.getContext())}
                                    </TableCell>
                                ))}
                            </TableRow>
                        ))
                    ) : (
                        <TableRow>
                            <TableCell colSpan={table.getHeaderGroups()[0].headers.length} className="text-center py-8">
                                <FallbackImage
                                    imagePath="/assets/fallback/empty.svg"
                                    label={fallbackMessage}
                                />
                            </TableCell>
                        </TableRow>
                    )}
                </>
            )}
        </TableBody>
    </Table>
);