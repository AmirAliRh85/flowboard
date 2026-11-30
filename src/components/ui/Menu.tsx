import React, { useId } from "react";
import styles from "./Menu.module.css";

type MenuProps =
{
  children? : React.ReactNode;
  buttonChildren? : React.ReactNode;
  triggerClassName? : string;
  menuClassName? : string;
  menuRef? : React.RefObject<HTMLDivElement | null>;
};

export function Menu(props : MenuProps) {
  const id = useId();

  return (
    <div>
        <button
            type="button"
            popoverTarget={id}
            aria-controls={id}
            aria-haspopup="menu"
            className={props.triggerClassName}
            style={{ anchorName: "--menu-trigger" } as React.CSSProperties}
        >
            {props.buttonChildren}
        </button>

        <div
            id={id}
            ref={props?.menuRef}
            popover="auto"
            className={`${styles.container} ${props.menuClassName ?? ""}`}
            style={{ positionAnchor: "--menu-trigger" } as React.CSSProperties}
        >
            {props.children}
        </div>
    </div>
  );
}