import { default as React } from '../../../../node_modules/react';
export declare const AlertVariant: {
    success: string;
    danger: string;
    warning: string;
    info: string;
    custom: string;
};
export interface AlertProps extends Omit<React.HTMLAttributes<HTMLDivElement>, 'title'> {
    /** The variant of the alert, controlling its color and icon. Defaults to 'custom'. */
    variant?: 'success' | 'danger' | 'warning' | 'info' | 'custom';
    /** The title of the alert. */
    title: React.ReactNode;
    /** Content rendered inside the alert, below the title. */
    children?: React.ReactNode;
    /** Additional classes to add to the alert. */
    className?: string;
    /** A single or multiple action components (e.g., buttons or links) to display. */
    actionLinks?: React.ReactNode;
    /** A component for closing the alert. */
    actionClose?: React.ReactNode;
    /** A callback for when the close button is clicked. If provided, a default close button will be rendered. */
    onClose?: () => void;
    /** A prop passed for more contextual aria-label for close button. */
    variantLabel?: string;
    /** A custom icon to override the default variant icon. */
    customIcon?: React.ReactNode;
    /** Flag to indicate that the alert is a live region. */
    isLiveRegion?: boolean;
    /** Flag to display the alert with inline styling. */
    isInline?: boolean;
    /** The component to use for the title element. */
    component?: React.ElementType;
}
export declare const Alert: ({ variant, title, children, className, actionLinks, actionClose, onClose, variantLabel, customIcon, isLiveRegion, isInline, component: TitleComponent, ...props }: AlertProps) => import("react/jsx-runtime").JSX.Element;
