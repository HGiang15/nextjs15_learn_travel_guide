import styles from "./Button.module.scss";
import { PropsButton } from "./interfaces";
import Link from "next/link";

function Button({
    children,
    variant = "primary",
    onClick,
    className,
    iconLeft,
    iconRight,
    onlyIcon = false,
    href,
}: PropsButton) {
    const classes = `
        ${styles.button} 
        ${styles[variant]} 
        ${onlyIcon ? styles.onlyIcon : ""} 
        ${className || ""}
    `;

    if (href) {
        return (
            <Link href={href} className={classes}>
                {iconLeft && <span className={styles.iconLeft}>{iconLeft}</span>}
                {!onlyIcon && children}
                {iconRight && <span className={styles.iconRight}>{iconRight}</span>}
            </Link>
        );
    }

    return (
        <button className={classes} onClick={onClick}>
            {iconLeft && <span className={styles.iconLeft}>{iconLeft}</span>}
            {!onlyIcon && children}
            {iconRight && <span className={styles.iconRight}>{iconRight}</span>}
        </button>
    );
}

export default Button;
