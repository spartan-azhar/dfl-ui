import { StoryObj } from '@storybook/react-vite';
declare const meta: {
    title: string;
    component: <C extends import('../../../../node_modules/react').ElementType = "button">(props: (import('./Button').ButtonProps & {
        children?: import('../../../../node_modules/react').ReactNode | undefined;
    } & Omit<import('../../../../node_modules/react').PropsWithoutRef<import('../../../../node_modules/react').ComponentProps<C>>, keyof import('./Button').ButtonProps> & {
        as?: C | undefined;
        asChild?: boolean;
    }) & {
        ref?: React.ComponentPropsWithRef<C>["ref"];
    }) => React.ReactElement | null;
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
        size: {
            control: {
                type: "select";
            };
            options: string[];
        };
        children: {
            control: "text";
        };
        as: {
            control: "text";
            description: string;
        };
        isDisabled: {
            control: "boolean";
        };
        isLoading: {
            control: "boolean";
        };
        isBlock: {
            control: "boolean";
        };
        icon: {
            control: false;
        };
    };
    args: {
        onClick: import('@vitest/spy').Mock<(...args: any[]) => any>;
    };
};
export default meta;
type Story = StoryObj<typeof meta>;
export declare const Primary: Story;
export declare const Secondary: Story;
export declare const Tertiary: Story;
export declare const Danger: Story;
export declare const Link: Story;
export declare const Plain: Story;
export declare const Small: Story;
export declare const Medium: Story;
export declare const Large: Story;
export declare const Disabled: Story;
export declare const Loading: Story;
export declare const WithIconStart: Story;
export declare const WithIconEnd: Story;
export declare const AsLink: Story;
export declare const AsChild: Story;
