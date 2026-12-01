import styles from "./Button.module.css";

type ButtonProps = React.ComponentPropsWithoutRef<"button"> | {
    children? : React.ReactNode;
    className? : string
};

export function Button({children , className = "" , ...rest} : ButtonProps)
{
    return (
        <button {...rest} className={`${styles.Button} ${className}`}>
            {children}
        </button>
    );
}

export function BButton({children , className = "" , ...rest} : ButtonProps)
{
    return (
        <button {...rest} className={`${styles.BButton} ${className}`}>
            {children}
        </button>
    );
}