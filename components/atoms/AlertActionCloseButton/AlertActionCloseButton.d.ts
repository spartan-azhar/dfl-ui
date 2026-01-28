import { default as React } from '../../../../node_modules/react';
export interface AlertActionCloseButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    /** A callback for when the close button is clicked. */
    onClose?: () => void;
    /** An accessible label for the close button. Defaults to "Close alert". */
    'aria-label'?: string;
    /** Variant Label for the close button. */
    variantLabel?: string;
    /** Title for the close button. */
    title?: string;
    /** Additional class names for the button. */
    className?: string;
}
export declare const AlertActionCloseButton: ({ onClose, "aria-label": ariaLabel, className, variantLabel, ...props }: AlertActionCloseButtonProps) => import("react/jsx-runtime").JSX.Element;
