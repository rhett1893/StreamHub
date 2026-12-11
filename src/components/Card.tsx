import type { ReactNode } from "react";

interface CardProps {
    children: ReactNode;
}

export function Card({ children }: CardProps) {
    return (
        <div className="overflow-hidden rounded-xl border border-green-950 bg-emerald-700 text-white shadow-sm">
            {children}
        </div>
    );
}