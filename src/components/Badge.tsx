import type { ReactNode } from "react";

type BadgeVariant = 'success' | 'danger' | 'neutral';

interface BadgeProps {
    children: ReactNode;
    variant: BadgeVariant;
};

const variantStyles: Record <BadgeVariant, string> = {
    success: 'bg-green-100 text-green-800 border-green-200',
    neutral: 'bg-gray-100 text-gray-800 border-gray-200',
    danger: 'bg-red-100 text-red-800 border-red-200'
};

export function Badge({ children, variant }: BadgeProps) {
    const baseStyle = 'inline-flex items-center rounded-full text-xs font-medium border px-2.5 py-1'

    return(
        <span className={`${baseStyle} ${variantStyles[variant]}`}>
            {children}
        </span>
    );
}
