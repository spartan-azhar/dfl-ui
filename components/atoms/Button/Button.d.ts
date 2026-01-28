import { default as React, ElementType } from '../../../../node_modules/react';
export declare const ButtonVariant: {
    readonly primary: "primary";
    readonly secondary: "secondary";
    readonly tertiary: "tertiary";
    readonly danger: "danger";
    readonly link: "link";
    readonly plain: "plain";
};
export declare const ButtonSize: {
    readonly sm: "sm";
    readonly md: "md";
    readonly lg: "lg";
};
export interface ButtonProps {
    /** The variant of the button, controlling its visual style. */
    variant?: keyof typeof ButtonVariant;
    /** How large should the button be? */
    size?: keyof typeof ButtonSize;
    /** Button contents. */
    children: React.ReactNode;
    /** Icon to display in the button. */
    icon?: React.ReactNode;
    /** Position of the icon relative to the text. */
    iconPosition?: 'start' | 'end';
    /** If true, the button will be disabled. */
    isDisabled?: boolean;
    /** If true, the button will show a loading spinner. */
    isLoading?: boolean;
    /** If true, the button will take up the full width of its container. */
    isBlock?: boolean;
}
type PolymorphicComponentProps<C extends ElementType, Props = {}> = React.PropsWithChildren<Props & ButtonProps> & Omit<React.ComponentPropsWithoutRef<C>, keyof (Props & ButtonProps)> & {
    as?: C;
    asChild?: boolean;
};
type ButtonComponent = <C extends ElementType = "button">(props: PolymorphicComponentProps<C> & {
    ref?: React.ComponentPropsWithRef<C>['ref'];
}) => React.ReactElement | null;
declare const Button: ButtonComponent;
export { Button };
