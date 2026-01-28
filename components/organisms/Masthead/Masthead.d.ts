import { default as React } from '../../../../node_modules/react';
export interface MastheadProps {
    /** The brand logo and link. */
    brand?: {
        href: string;
        src: string;
        alt: string;
    };
    /** Items to render in the toolbar section. */
    toolbarItems?: React.ReactNode[];
    /** The content to render in the main section of the masthead. */
    children?: React.ReactNode;
}
export declare const Masthead: ({ brand, toolbarItems, children }: MastheadProps) => import("react/jsx-runtime").JSX.Element;
