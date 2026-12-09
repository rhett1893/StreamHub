import type { ReactNode } from "react";

type BadgeVariant = 'success' | 'danger' | 'neutral';

interface BadgeProps = {
    children: ReactNode;
    variant: BadgeVariant;
};


export function Badge({ children, variant }: BadgeProps) {
    const = baseStyle = 'inline-flex items-center rounded-full text-xs font-medium border'

    if ( variant == 'success' ){
        return(
            <span className={`${baseStyle} bg-green-100 text-green-800 border-green-200`}>
                {children}
            </span>
        );
    }

    if ( variant == 'danger' ){
        return(
            <span className={`${baseStyle} bg-red-100 text-red-800 border-red-200`}>
                {children}
            </span>
        );
    }

    //neutral 
    return(
        <span className={`${baseStyle} bg-gray-100 text-gray-800 border-gray-200`}>
            {children}
        </span>
    );
}
