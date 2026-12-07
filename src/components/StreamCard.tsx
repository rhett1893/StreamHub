import type { Stream } from "../types/stream.ts"

export function StreamCard(props: { stream: Stream }) {
    return (
    <div>
        <h2>Stream Title: {props.stream.title} </h2>
        <p>Category : {props.stream.category} </p>
        <p>Viewers : {props.stream.viewers} </p>
        <p>{props.stream.isLive ? "LIVE" : "OFFLINE"}</p>
    </div>);
}

