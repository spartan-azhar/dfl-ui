import { StoryObj } from '@storybook/react-vite';
declare const meta: {
    title: string;
    component: ({ onClose, "aria-label": ariaLabel, className, variantLabel, ...props }: import('./AlertActionCloseButton').AlertActionCloseButtonProps) => import("react/jsx-runtime").JSX.Element;
    parameters: {
        layout: string;
    };
    tags: string[];
    argTypes: {
        onClose: {
            action: string;
        };
    };
    args: {
        onClose: import('@vitest/spy').Mock<(...args: any[]) => any>;
    };
};
export default meta;
type Story = StoryObj<typeof meta>;
export declare const Default: Story;
export declare const WithCustomAriaLabel: Story;
