import { StoryObj } from '@storybook/react-vite';
declare const meta: {
    title: string;
    component: import('../../../../node_modules/react').ForwardRefExoticComponent<import('../../../../node_modules/react').RefAttributes<HTMLDivElement>>;
    parameters: {
        layout: string;
        design: {
            type: string;
            url: string;
        };
    };
    tags: string[];
};
export default meta;
type Story = StoryObj<typeof meta>;
export declare const Default: Story;
