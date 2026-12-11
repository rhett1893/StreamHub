import { SearchX } from "lucide-react";

interface EmptyStateProps {
    title: string;
    description: string;
    onReset: () => void;
}

export function EmptyState({
    title,
    description,
    onReset
}: EmptyStateProps) {
    return (
        <div className="flex flex-col items-center gap-4 rounded-xl border border-emerald-200 bg-emerald-50 px-6 py-12 text-center mt-4">
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100">
                <SearchX
                    className="h-8 w-8 text-emerald-700"
                    aria-hidden="true"
                />
            </div>

            <h2 className="text-xl font-semibold text-emerald-950">
                {title}
            </h2>

            <p className="max-w-md text-sm text-emerald-800">
                {description}
            </p>

            <button
                type="button"
                onClick={onReset}
                className="cursor-pointer rounded-lg bg-emerald-950 px-4 py-2 text-sm font-medium text-emerald-100 transition-colors hover:bg-emerald-800 focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-2"
            >
                Reset Filters
            </button>
        </div>
    );
}