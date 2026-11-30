import styles from "./Panel.module.css";
import Button from "./ui/Button";
import { useBoardStore, usePanelStore } from "../hooks/store";
import { ChevronDown, Search , Home, Plus, MoreHorizontal } from "lucide-react";
import { useEffect, useRef , useState , type CSSProperties } from "react";
import { Link } from "react-router";
// import { createBoard, fetchBoardsName } from "../lib/api";
import { Menu } from "./ui/Menu";
import { Dialog } from "./ui/Dialog";
import { useForm } from "react-hook-form";
import type { Board } from "../utils/types";

type PanelButtonProps =
{
    name : string;

    children? : React.ReactNode;
    onClickFn? : (e : React.MouseEvent) => void;
    onClickFnInner? : (e : React.MouseEvent) => void;
    className? : string;
    style? : CSSProperties;

    more? : boolean;
};


function PanelButton(props : PanelButtonProps)
{
    const buttonRef = useRef<HTMLButtonElement | null>(null);
    const name = usePanelStore((state) => state.name);

    return (
        <button ref={buttonRef} onClick={props.onClickFn} className={`PanelButton ${name === props.name ? "active" : ""} ${props.className}`} style={props.style}>
            {props.children}
            {   
                (props.more ?? true) &&

                <Button className={`p-4 icon`} onClickFn={props.onClickFnInner}>
                    <MoreHorizontal width={16} height={16}/>
                </Button>
            }
        </button>
    );
};


function Panel()
{
    const isCollapsed = usePanelStore((s) => s.isCollapsed);
    const setPanelButton = usePanelStore((s) => s.setPanelButton);

    const boardsName = useBoardStore((s) => s.boardsName);
    const addBoard = useBoardStore((s) => s.addBoard)
    
    const [isDialogOpen , setIsDialogOpen] = useState<boolean>(false);

    const {register , handleSubmit} = useForm();
    
    
    function onSubmit(data)
    {
        if (data.projectName.trim() === "")
            return;

        const board : Board = {name : data.projectName , numOfColumns : 0 , numOfTasks : 0 , columns : []};
        addBoard(board);
        setIsDialogOpen(false);
    }


    return (
        <div className={`${styles.container} ${isCollapsed ? styles.containerIsCollapsed : null}`}>
            <div className="flex-r gap">
                <Button className="color w-f">
                    <p>WorkSpace</p>
                    <ChevronDown width={16} height={16}/>
                </Button>
                <Button>
                    <Search width={16} height={16}/>
                </Button>
            </div>

            <div className="font-s">
                <Link to="home">
                    <PanelButton name="home" onClickFn={() => setPanelButton("home")} more={false} className="p-8">
                            <div className="flex-r gap">
                                <Home width={16} height={16}/>
                                <p>Home</p>
                            </div>
                    </PanelButton>
                </Link>
            </div>

            <div className="flex-c gap overflow-y">
                <div className="flex-r">
                    <label className="font-s color">Projects</label>
                    <Button className="color-s p-4" onClickFn={() => setIsDialogOpen(true)}>
                        <Plus width={16} height={16}/>
                    </Button>

                    <Dialog isOpen={isDialogOpen} onClose={() => setIsDialogOpen(false)}>
                        <div className={styles.dialogAddProject}>
                            <div>
                                <h2 className="color font-h2">Create a new project</h2>
                            </div>
                            <form onSubmit={handleSubmit(onSubmit)}>
                                <div className={styles.div}>
                                    <input placeholder="Project Name" className="Input" {...register("projectName")}></input>
                                    <p className="color">note: the project name should not be repeated and it should be a valid name</p>
                                </div>
                                <hr/>
                                <div className={styles.div2}>
                                    <button type="submit" className="ButtonBordered">Create Project</button>
                                    <button onClick={() => setIsDialogOpen(false)} className="ButtonBordered">Cancel</button>
                                </div>
                            </form>
                        </div>
                    </Dialog>
                </div>

                {
                boardsName.map((elem : string) => 
                {
                    return (
                        <div>
                            <Link to={`boards/${elem}`}>
                                <PanelButton name={elem} onClickFn={() => setPanelButton(elem)}>
                                    <p>{elem}</p>
                                </PanelButton>
                            </Link>
                        </div>
                    )
                })                
                }
            </div>
        </div>
        // <Menu menuRef={menuRef} buttonChildren={<Plus width={16} height={16}/>} triggerClassName="Button p-4">
        //     <Button onClickFn={closeMenu}>option 1</Button>
        // </Menu>
    );
}

export {Panel};