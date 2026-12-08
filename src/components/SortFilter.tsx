export function SortFilter({
    sort,
    onSortChange
}: {
    sort: string;
    onSortChange: (value: string) => void;
}) {
    return (
        <div>
            <label htmlFor="SortFilter">Sort By</label>
            <select
                id="SortFilter"
                value={sort}
                onChange={event => onSortChange(event.target.value)}
            >
                <option value="Default">Default order</option>
                <option value="MostViewers">Most Viewers</option>
                <option value="FewestViewers">Fewest Viewers</option>
                <option value="Title">Title (A-Z)</option>
            </select>
        </div>
    );
}