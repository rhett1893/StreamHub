import { Search } from "lucide-react";

export function SearchBar({
    search,
    onSearchChange
}: {
    search: string;
    onSearchChange: (value: string) => void;
}) {
    return (
        <div className="relative w-full">
            <Search 
                className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-emerald-600"
                aria-hidden="true"
            />
            <label htmlFor="stream-search" className="sr-only">
                Search streams
            </label>
            <input
                id="stream-search"
                type="text"
                aria-label="Search streams"
                value={search}
                placeholder="Search streams..."
                onChange={event => onSearchChange(event.target.value)}
                className="w-full rounded-lg border border-slate-300 bg-emerald-100 py-2 pl-10 pr-4 text-sm text-emerald-800 placeholder:text-emerald-600 transition focus:border-green-500 focus:outline-none focus:ring-2 focus:ring-green-500/30"
            />
        </div>
    );
}