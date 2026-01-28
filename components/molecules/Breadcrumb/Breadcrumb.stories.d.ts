import { StoryObj } from '@storybook/react-vite';
declare const meta: {
    title: string;
    component: ({ "aria-label": ariaLabel, children, className, ...props }: import('./Breadcrumb').BreadcrumbProps) => import("react/jsx-runtime").JSX.Element;
    parameters: {
        layout: string;
    };
    tags: string[];
    argTypes: {
        'aria-label': {
            control: "text";
        };
        children: {
            control: false;
        };
        className: {
            control: "text";
        };
    };
};
export default meta;
type Story = StoryObj<typeof meta>;
export declare const Default: Story;
export declare const ThreeLevels: Story;
export declare const WithRouterLink: Story;
