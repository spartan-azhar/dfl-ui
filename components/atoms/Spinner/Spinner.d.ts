import { default as React } from '../../../../node_modules/react';
export type SpinnerVariant = 'wave' | 'spiral' | 'pulse' | 'random' | 'slide';
export interface SpinnerProps {
    /** Size of the spinner in pixels */
    size?: number;
    /** Color of the squares (defaults to brand primary) */
    color?: string;
    /** Animation style */
    variant?: SpinnerVariant;
    className?: string;
}
export declare const Spinner: React.FC<SpinnerProps>;
