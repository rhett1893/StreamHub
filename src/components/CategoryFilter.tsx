export function CategoryFilter({
    category,
    onCategoryChange
}: {
    category: string;
    onCategoryChange: (value: string) => void;
}) {
    return (
        <div>
            <label htmlFor="CategoryFilter">Filter by Category</label>
            <select
                id="CategoryFilter"
                value={category}
                onChange={event => onCategoryChange(event.target.value)}
            >
                <option value="All">All categories</option>
                <option value="Tech">Technology</option>
                <option value="Outdoors">Outdoors</option>
                <option value="Music">Music</option>
            </select>
        </div>
    );
}