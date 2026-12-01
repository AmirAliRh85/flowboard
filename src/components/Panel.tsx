import styles from "./Panel.module.css";
import {BButton, Button} from "./ui/Button";
import { useBoardStore, usePanelStore } from "../hooks/store";
import { ChevronDown, Search , Home, Plus} from "lucide-react";
import { useState } from "react";
import { Link } from "react-router";
// import { createBoard, fetchBoardsName } from "../lib/api";
import { Dialog } from "./ui/Dialog";
import { useForm } from "react-hook-form";
import type { Board } from "../utils/types";

type PanelButtonProps = React.ComponentPropsWithoutRef<"button"> |
{
    name : string;
    className? : string;
};


function PanelButton({name , className = "" , ...rest} : PanelButtonProps)
{
    const activePanelName = usePanelStore((state) => state.name);
    
    return (
        <button {...rest} className={`${styles.PanelButton} ${activePanelName === name ? styles.active : ""} ${className}`}>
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

        const board : Board = {idx : 0 , name : data.projectName , numOfColumns : 0 , numOfTasks : 0 , columns : []};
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
                    <PanelButton name="home" onClick={() => setPanelButton("home")} className="p-8">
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
                    <Button className="color-s p-4" onClick={() => setIsDialogOpen(true)}>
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
                                    <BButton type="submit">Create Project</BButton>
                                    <BButton type="button" onClick={() => setIsDialogOpen(false)}>Cancel</BButton>
                                </div>
                            </form>
                        </div>
                    </Dialog>
                </div>

                {
                boardsName.map((elem) => 
                {
                    return (
                        <div>
                            <Link to={`boards/${elem}`}>
                                <PanelButton name={elem} onClick={() => {setPanelButton(elem); }}>
                                    <p>{elem}</p>
                                </PanelButton>
                            </Link>
                        </div>
                    )
                })                
                }
            </div>
        </div>
    );
}

export {Panel};