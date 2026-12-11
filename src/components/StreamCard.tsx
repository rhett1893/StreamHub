import type { Stream } from "../types/stream.ts"
import { Card } from "./Card";
import { Badge } from "./Badge";

interface StreamCardProps {
    stream: Stream;
}

import { Play, Users } from "lucide-react";

export function StreamCard({
  stream
}: StreamCardProps) {
  return (
    <article>
        <Card>
            {/* TOP AREA */}
            <div className="relative flex aspect-video w-full items-center justify-center bg-emerald-950">
                <div className="absolute top-3 left-3">
                    <Badge variant={stream.isLive ? "danger" : "neutral"}>
                        {stream.isLive ? "LIVE" : "OFFLINE"}
                    </Badge>
                </div>

                <button
                type="button"
                onClick={() => console.log(`Playing ${stream.title}`)}
                aria-label={`Play ${stream.title}`}
                className="flex h-10 w-10 items-center justify-center rounded-full bg-emerald-400 text-emerald-950 transition-transform hover:scale-105"
                >
                <Play className="ml-0.5 h-4 w-4 fill-current" />
                </button>
            </div>

            {/* BOTTOM */}
            <div className="space-y-1.5 p-5">
                <h2 className="text-lg font-semibold leading-tight line-clamp-2">
                    {stream.title}
                </h2>
                <p className="text-sm text-emerald-100/80">{stream.category}</p>
                <div className="flex items-center gap-1.5 pt-1 text-sm text-emerald-100/80">
                <Users className="h-4 w-4" />
                <span>{stream.viewers.toLocaleString()} viewers</span>
                </div>
            </div>
        </Card>
    </article>

  );
}
