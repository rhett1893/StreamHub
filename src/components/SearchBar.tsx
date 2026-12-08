
export function SearchBar({
    search,
    onSearchChange
}: {
    search: string;
    onSearchChange: (value: string) => void;
}) {
    return (
        <div>
            <input
                type="text"
                aria-label="Search streams"
                value={search}
                placeholder="Search streams..."
                onChange={event => onSearchChange(event.target.value)}
            />
        </div>
    );
}