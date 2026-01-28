import { default as React } from '../../../../node_modules/react';
export interface TextInputProps extends Omit<React.ComponentPropsWithRef<'input'>, 'id'> {
    /**
     * The label for the input, which is required for accessibility.
     */
    label: string;
    /**
     * Hides the label visually, but keeps it accessible to screen readers.
     */
    isLabelHidden?: boolean;
    /**
     * A unique identifier for the input. If not provided, one will be generated.
     */
    id?: string;
    /**
     * Additional classes to apply to the container.
     */
    containerClassName?: string;
    /**
     * The layout variant of the text input.
     */
    variant?: 'stacked' | 'horizontal';
}
export declare const TextInput: React.ForwardRefExoticComponent<Omit<TextInputProps, "ref"> & React.RefAttributes<HTMLInputElement>>;
