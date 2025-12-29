import { IconFilter, IconPlus } from "@tabler/icons-react";
import type { FC, ReactNode } from "react";

import { useDataTableStore } from "@/stores/datatable-store";

import { Button } from "../ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "../ui/dialog";
import { Input } from "../ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { Separator } from "../ui/separator";
import { Can } from "../permissions/can";

export interface DataTableHeaderProps {
    title: string;
    filtersContent?: ReactNode;
    addPermission?: string;
    onAddClick?: () => void;
}

export const DataTableHeader: FC<DataTableHeaderProps> = ({
    title,
    filtersContent,
    addPermission,
    onAddClick
}) => {
    const { openFiltersDialog, search, limit, filters, setOpenFiltersDialog, setSearch, setLimit } = useDataTableStore();

    return (
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <h1 className="font-semibold text-lg">{title}</h1>
            <div className="flex items-center gap-2">
                <Input
                    type="text"
                    placeholder="Search data..."
                    className="flex flex-1"
                    value={search}
                    onChange={(e) => setSearch(e?.target.value)}
                />
                <Select
                    value={limit.toString()}
                    onValueChange={(value) => setLimit(Number(value))}
                >
                    <SelectTrigger className="w-fit">
                        <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                        {[10, 20, 30, 40, 50].map((value) => (
                            <SelectItem key={value} value={value.toString()}>
                                {value}
                            </SelectItem>
                        ))}
                    </SelectContent>
                </Select>
                {filtersContent && (
                    <>
                        <Button size='icon' variant='outline' onClick={() => setOpenFiltersDialog(true)} className="relative">
                            <IconFilter />
                            {filters.length > 0 && (
                                <div className="w-3 h-3 rounded-full bg-destructive absolute -top-0.5 right-0 animate-pulse"></div>
                            )}
                        </Button>
                        <Dialog open={openFiltersDialog} onOpenChange={setOpenFiltersDialog}>
                            <DialogContent>
                                <DialogHeader>
                                    <DialogTitle>Filters</DialogTitle>
                                </DialogHeader>
                                <Separator />
                                {filtersContent}
                            </DialogContent>
                        </Dialog>
                    </>
                )}
                {onAddClick && (
                    <Can permission={addPermission!}>
                        <Button size='sm' onClick={onAddClick}>
                            <IconPlus />
                            <span className="hidden md:block">Add New</span>
                        </Button>
                    </Can>
                )}
            </div>
        </div>
    )
};