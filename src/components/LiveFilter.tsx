export function LiveFilter({
    liveOnly,
    onLiveOnlyChange
}: {
    liveOnly: boolean;
    onLiveOnlyChange: (value: boolean) => void;
}) {
    return (
        <div className="flex items-center gap-2">
            <input
                type="checkbox"
                checked={liveOnly}
                id="liveCheck"
                onChange={event => onLiveOnlyChange(event.target.checked)}
                className="h-4 w-4 cursor-pointer rounded accent-emerald-200 focus:outline-none focus:ring-2 focus:ring-emerald-200/50"
            />
            <label
                htmlFor="liveCheck"
                className="whitespace-nowrap cursor-pointer text-sm font-medium text-emerald-200"
            >
                Show Only Live Feeds
            </label>
        </div>
    );
}