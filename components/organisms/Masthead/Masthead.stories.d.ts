import { StoryObj } from '@storybook/react-vite';
declare const meta: {
    title: string;
    component: ({ brand, toolbarItems, children }: import('./Masthead').MastheadProps) => import("react/jsx-runtime").JSX.Element;
    parameters: {
        layout: string;
    };
    tags: string[];
};
export default meta;
type Story = StoryObj<typeof meta>;
export declare const Default: Story;
