import type { Stream } from "../types/stream.ts"

export const mockStreams: Stream[] = [
    {
        id: 1,
        title: "Live coding",
        category: "Technology",
        viewers: 250,
        isLive: true
    },
    {
        id: 2,
        title: "Mountain adventures",
        category: "Outdoors",
        viewers: 120,
        isLive: true
    },
    {
        id: 3,
        title: "Evening music",
        category: "Music",
            viewers: 0,
        isLive: false
    },
    {
        id: 4,
        title: "Learning React",
        category: "Technology",
        viewers: 480,
        isLive: true
    }
];
