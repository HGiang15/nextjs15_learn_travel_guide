export type ButtonVariant = "primary" | "secondary" | "danger" | "warning" | "text" | "outline";

export interface PropsButton {
    children?: React.ReactNode;
    variant?: ButtonVariant;
    onClick?: () => void;
    className?: string;
    iconLeft?: React.ReactNode;
    iconRight?: React.ReactNode;
    onlyIcon?: boolean;
    href?: string;
}
