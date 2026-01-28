import { default as React } from '../../../../node_modules/react';
export interface BreadcrumbProps {
    /** Aria label added to the breadcrumb nav. */
    'aria-label'?: string;
    /** Children nodes to be rendered to the BreadCrumb. Should be of type BreadCrumbItem. */
    children: React.ReactNode;
    /** Additional classes added to the breadcrumb nav. */
    className?: string;
}
export declare const Breadcrumb: ({ "aria-label": ariaLabel, children, className, ...props }: BreadcrumbProps) => import("react/jsx-runtime").JSX.Element;
