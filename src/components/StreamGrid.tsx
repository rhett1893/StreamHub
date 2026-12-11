import type { Stream } from "../types/stream.ts";
import { StreamCard } from "./StreamCard.tsx";

export function StreamGrid(props: { streams: Stream[] }) {
    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mt-4">
            {props.streams.map(stream => (
                <StreamCard key={stream.id} stream={stream} />
            ))}
        </div>
    );
}