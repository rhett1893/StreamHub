import type { Stream } from "../types/stream.ts";
import { StreamCard } from "./StreamCard.tsx";

export function StreamGrid(props: { streams: Stream[] }) {
    return (
        <div>
            {props.streams.map(stream => (
                <StreamCard key={stream.id} stream={stream} />
            ))}
        </div>
    );
}