import { ChevronDown } from "lucide-react";

export function CategoryFilter({
    category,
    onCategoryChange
}: {
    category: string;
    onCategoryChange: (value: string) => void;
}) {
    return (
        <div className="flex w-full flex-col gap-1.5 sm:w-auto sm:flex-row sm:items-center sm:gap-2">
            <label
                htmlFor="CategoryFilter"
                className="whitespace-nowrap text-sm font-medium text-emerald-200"
            >
                Filter By:
            </label>
            <div className="relative w-full sm:w-44">
                <select
                    id="CategoryFilter"
                    value={category}
                    onChange={event => onCategoryChange(event.target.value)}
                    className="h-9 w-full appearance-none rounded-lg border border-slate-300 bg-emerald-100 pl-3 pr-9 text-sm text-emerald-800 transition focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/30"
                >
                    <option value="All">All categories</option>
                    <option value="Technology">Technology</option>
                    <option value="Outdoors">Outdoors</option>
                    <option value="Music">Music</option>
                </select>
                <ChevronDown
                    className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
                    aria-hidden="true"
                />
            </div>
        </div>
    );
}
