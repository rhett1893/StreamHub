
import { useState } from 'react';
export function StreamViewer() {
    const [stream, setStream] = useState({
        id: 1,
        title: "Live coding",
        viewers: 0,
        isLive: true
    });

    function addViewer() {
        setStream(previous => ({
            ...previous,
            viewers: previous.viewers + 1
        }));
    }

    function removeViewer() {
        setStream(previous => ({
            ...previous,
            viewers: Math.max(0, previous.viewers - 1)
        }));
    }

    function toggleLive() {
        setStream(previous => ({
            ...previous,
            isLive: !previous.isLive
        }));
    }

    function resetViewer() {
        setStream(previous => ({
            ...previous,
            viewers: 0
        }));
    }

    return (
        <>
            {/* <p>{stream.viewers}</p> */}
            <p>{stream.viewers > 0 ? stream.viewers: "No viewers"}</p>
            <p>{stream.isLive ? "LIVE" : "OFFLINE"}</p>

            {stream.viewers > 0 && stream.viewers < 5 && <p>Small audience</p>}
            {stream.viewers > 4 && <p>Growing audience</p>}
            <button onClick={addViewer}>
                Add viewer
            </button>

            <button disabled={stream.viewers === 0} onClick={removeViewer}>
                Remove viewer
            </button>

            <button onClick={resetViewer}>
                Reset
            </button>

            <button onClick={toggleLive}>
                Toggle live
            </button>
        </>
    );
}