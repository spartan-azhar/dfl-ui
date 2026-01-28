import { StoryObj } from '@storybook/react-vite';
declare const meta: {
    title: string;
    component: ({ tabs, defaultValue, ariaLabel, className, fullWidth }: import('./Tabs').TabsProps) => import("react/jsx-runtime").JSX.Element;
    parameters: {
        layout: string;
    };
    tags: string[];
    argTypes: {
        tabs: {
            control: "object";
            description: string;
        };
        defaultValue: {
            control: "text";
            description: string;
        };
        ariaLabel: {
            control: "text";
            description: string;
        };
        className: {
            control: "text";
            description: string;
        };
        fullWidth: {
            control: "boolean";
            description: string;
        };
    };
};
export default meta;
type Story = StoryObj<typeof meta>;
export declare const Default: Story;
export declare const FullWidth: Story;
export declare const WithDifferentContent: Story;
export declare const ManyTabs: Story;
export declare const SingleTab: Story;
export declare const WithIcons: Story;
