import React, { useId, useRef, useState } from "react";
import styles from "./Menu.module.css";

type MenuProps =
{
    children? : React.ReactNode;
    buttonChildren? : React.ReactNode;
    buttonNode? : React.ReactNode
    triggerClassName? : string;
    menuClassName? : string;
    
    menuRef? : React.RefObject<HTMLDivElement | null>;
    buttonRef? : React.RefObject<HTMLButtonElement | null>;
};

export function Menu(props : MenuProps) {
    const id = useId();
    const buttonRef = useRef<HTMLButtonElement | null>(null);
    const divRef = useRef<HTMLDivElement | null>(null);

    const [menuPos , setMenuPos] = useState({x : 0 , y : 0});

    function handleClick()
    {
        if (!buttonRef.current || !divRef.current)
            return;

        const rect = buttonRef.current?.getBoundingClientRect();
        const rect_div = divRef.current?.getBoundingClientRect();
        const rect_body = document.body.getBoundingClientRect();
        const PADDING = 8;

        if (rect.top + rect.height + rect_div.height > rect_body.height)
        {
            setMenuPos({x : rect.left , y : rect.top - rect_div.height - PADDING});
        }
        else
        {
            setMenuPos({x : rect.left , y : rect.top + rect.height + PADDING - 8});
        }
    }

    function setButtonRefs(node : HTMLButtonElement)
    {
        buttonRef.current = node;
        if (props.buttonRef)
            props.buttonRef.current = node;
    }

    function setDivRefs(node : HTMLDivElement)
    {
        divRef.current = node;
        if (props.menuRef)
            props.menuRef.current = node;
    }

    return (
        <div>
            <button
                type="button"
                onClick={handleClick}
                popoverTarget={id}
                aria-controls={id}
                ref={setButtonRefs}
                aria-haspopup="menu"
                className={props.triggerClassName}
                style={{ anchorName: "--menu-trigger" } as React.CSSProperties}
            >
                {props.buttonChildren}
            </button>

            <div
                id={id}
                ref={setDivRefs}
                popover="auto"
                className={`${styles.container} ${props.menuClassName ?? ""}`}
                style={{ positionAnchor: "--menu-trigger" , left : menuPos.x , top : menuPos.y } as React.CSSProperties}
            >
                {props.children}
            </div>
        </div>
    );
}