import { StoryObj } from '@storybook/react-vite';
declare const meta: {
    title: string;
    component: ({ variant, title, children, className, actionLinks, actionClose, onClose, variantLabel, customIcon, isLiveRegion, isInline, component: TitleComponent, ...props }: import('./Alert').AlertProps) => import("react/jsx-runtime").JSX.Element;
    parameters: {
        layout: string;
    };
    tags: string[];
    argTypes: {
        variant: {
            control: {
                type: "select";
            };
            options: string[];
        };
        title: {
            control: "text";
        };
        children: {
            control: "text";
        };
        actionClose: {
            control: false;
        };
        onClose: {
            if: {
                arg: string;
            };
        };
        actionLinks: {
            control: false;
        };
        customIcon: {
            control: false;
        };
        component: {
            control: false;
        };
    };
};
export default meta;
type Story = StoryObj<typeof meta>;
export declare const Info: Story;
export declare const Success: Story;
export declare const Warning: Story;
export declare const Danger: Story;
export declare const WithActions: Story;
export declare const WithCloseButton: Story;
export declare const Toast: Story;
export declare const Inline: Story;
export declare const WithCustomIcon: Story;
export declare const WithCustomTitleComponent: Story;
