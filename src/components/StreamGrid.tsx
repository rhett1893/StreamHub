import type { Stream } from "../types/stream.ts"
import { StreamCard } from "./StreamCard.tsx"

export function StreamGrid(props: { streams: Stream[] }) {
    return (
        <ul>
            {props.streams.map(stream => (
                <li key={stream.id}>
                    <StreamCard stream={stream} />
                </li>
            ))}
        </ul>
    );
}