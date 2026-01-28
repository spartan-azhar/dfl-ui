import { default as React } from '../../../../node_modules/react';
export interface BreadcrumbItemRenderArgs {
    className: string;
}
export interface BreadcrumbItemProps {
    /** Content rendered inside the breadcrumb item. */
    children?: React.ReactNode;
    /** Additional classes added to the breadcrumb item. */
    className?: string;
    /** The base element type to render. Defaults to 'a'. */
    component?: React.ElementType;
    /** Flag indicating whether the item is active. */
    isActive?: boolean;
    /** A render function to render the component inside the breadcrumb item. */
    render?: (props: BreadcrumbItemRenderArgs) => React.ReactNode;
    /** Internal prop set by Breadcrumb on all but the last crumb. @private */
    showDivider?: boolean;
    /** Target for breadcrumb link. */
    target?: string;
    /** HREF for breadcrumb link. */
    to?: string;
}
export declare const BreadcrumbItem: React.ForwardRefExoticComponent<BreadcrumbItemProps & Omit<React.HTMLAttributes<HTMLElement>, keyof BreadcrumbItemProps> & React.RefAttributes<HTMLAnchorElement | HTMLSpanElement>>;
