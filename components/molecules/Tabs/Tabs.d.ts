import { default as React } from '../../../../node_modules/react';
export interface TabItem {
    value: string;
    label: React.ReactNode;
    content: React.ReactNode;
    disabled?: boolean;
}
export interface TabsProps {
    /** An array of tab objects, each containing a value, label, and content. */
    tabs: TabItem[];
    /** The value of the tab that should be active by default. */
    defaultValue?: string;
    /** An accessible label for the tab list. */
    ariaLabel?: string;
    /** Additional classes to add to the Tabs component. */
    className?: string;
    /** When true, tabs will fill the available width. */
    fullWidth?: boolean;
}
export declare const Tabs: ({ tabs, defaultValue, ariaLabel, className, fullWidth }: TabsProps) => import("react/jsx-runtime").JSX.Element;
export default Tabs;
