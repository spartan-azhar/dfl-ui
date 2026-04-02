import { FC } from '../../../../node_modules/react';
export interface RadioOption {
    label: string;
    value: string;
    description?: string;
}
export interface RadioGroupProps {
    options: RadioOption[];
    name: string;
    selectedValue: string | null;
    onChange: (value: string) => void;
    legend: string;
    isCompact?: boolean;
}
export declare const RadioGroup: FC<RadioGroupProps>;
