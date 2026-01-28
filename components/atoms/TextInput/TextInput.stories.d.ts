import { StoryObj } from '@storybook/react-vite';
declare const meta: {
    title: string;
    component: import('../../../../node_modules/react').ForwardRefExoticComponent<Omit<import('./TextInput').TextInputProps, "ref"> & import('../../../../node_modules/react').RefAttributes<HTMLInputElement>>;
    parameters: {
        layout: string;
    };
    tags: string[];
    argTypes: {
        label: {
            control: "text";
        };
        isLabelHidden: {
            control: "boolean";
        };
        variant: {
            control: {
                type: "radio";
            };
            options: string[];
        };
        type: {
            control: {
                type: "select";
            };
            options: string[];
        };
        placeholder: {
            control: "text";
        };
        disabled: {
            control: "boolean";
        };
        readOnly: {
            control: "boolean";
        };
        'aria-invalid': {
            control: "boolean";
        };
    };
    args: {
        onChange: import('@vitest/spy').Mock<(...args: any[]) => any>;
    };
};
export default meta;
type Story = StoryObj<typeof meta>;
export declare const Default: Story;
export declare const WithPlaceholder: Story;
export declare const HiddenLabel: Story;
export declare const Disabled: Story;
export declare const Invalid: Story;
export declare const Horizontal: Story;
