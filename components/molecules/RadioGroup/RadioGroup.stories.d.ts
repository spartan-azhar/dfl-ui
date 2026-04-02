import { StoryObj } from '@storybook/react-vite';
declare const meta: {
    title: string;
    component: import('../../../../node_modules/react').FC<import('./RadioGroup').RadioGroupProps>;
    parameters: {
        layout: string;
    };
    tags: string[];
    args: {
        onChange: import('@vitest/spy').Mock<(...args: any[]) => any>;
    };
};
export default meta;
type Story = StoryObj<typeof meta>;
export declare const Default: Story;
export declare const WithDescriptions: Story;
export declare const Compact: Story;
export declare const Interactive: Story;
