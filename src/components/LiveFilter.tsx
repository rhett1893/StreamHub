
export function LiveFilter({
    liveOnly,
    onLiveOnlyChange
}: {
    liveOnly: boolean;
    onLiveOnlyChange: (value: boolean) => void;
}) {
    return (
        <div>
            <input
                type="checkbox"
                checked={liveOnly}
                id="liveCheck"
                onChange={event => onLiveOnlyChange(event.target.checked)}
            />
            <label htmlFor="liveCheck">Show Only Live Feeds</label>
        </div>
    );
}