import { ChevronDown } from "lucide-react";

export function SortFilter({
    sort,
    onSortChange
}: {
    sort: string;
    onSortChange: (value: string) => void;
}) {
    return (
        <div className="flex w-full flex-col gap-1.5 sm:w-auto sm:flex-row sm:items-center sm:gap-2">
            <label
                htmlFor="SortFilter"
                className="whitespace-nowrap text-sm font-medium text-emerald-200"
            >
                Sort By:
            </label>
            <div className="relative w-full sm:w-44">
                <select
                    id="SortFilter"
                    value={sort}
                    onChange={event => onSortChange(event.target.value)}
                    className="h-9 w-full appearance-none rounded-lg border border-slate-300 bg-emerald-100 pl-3 pr-9 text-sm text-emerald-800 transition focus:border-green-500 focus:outline-none focus:ring-2 focus:ring-green-500/30"
                >
                    <option value="Default">Default order</option>
                    <option value="MostViewers">Most Viewers</option>
                    <option value="FewestViewers">Fewest Viewers</option>
                    <option value="Title">Title (A-Z)</option>
                </select>
                <ChevronDown
                    className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
                    aria-hidden="true"
                />
            </div>
        </div>
    );
}
