import { WorkSpace , WorkSpaceBody , WorkSpaceHeader , WorkSpaceMiddle } from "./Workspace";
import {BButton, Button} from "./ui/Button";
import { useBoardStore, usePanelStore } from "../hooks/store";
import { PanelLeft , Search , ListFilterIcon , SlidersHorizontal, Plus} from "lucide-react";
import { useParams } from "react-router";
import { Column_C } from "./Column";
import type { Column } from "../utils/types";
import { Dialog } from "./ui/Dialog";
import { useState } from "react";
import { useForm } from "react-hook-form";
import styles from "./Projects.module.css";
// import { fetchBoards } from "../lib/api";

function Projects()
{
    const {boardID} = useParams();

    const setIsCollapsed = usePanelStore((state) => state.setIsCollapsed);
    
    const board = useBoardStore((s) => s.boards.get(boardID));
    const addColumn = useBoardStore((s) => s.addColumn);

    const [isDialogOpen , setIsDialogOpen] = useState<boolean>(false);

    const {register , handleSubmit} = useForm();
    
    
    function onSubmit(data)
    {
        if (data.columnName.trim() === "")
            return;

        const col : Column = {name : data.columnName , numOfTasks : 0 , cards : []};
        addColumn(board.name , col);
        setIsDialogOpen(false);
    }

    return (
        <WorkSpace>
            <WorkSpaceHeader>
                <div>
                    <Button onClick={setIsCollapsed}>
                        <PanelLeft width={16} height={16}/>
                    </Button>
                </div>
            </WorkSpaceHeader>
            
            <WorkSpaceMiddle>
                <div>
                    <BButton className="gap-1.5" onClick={() => setIsDialogOpen(true)}>
                        <p>Add Column</p>
                        <Plus width={16} height={16}/>
                    </BButton>

                    <Dialog isOpen={isDialogOpen} onClose={() => setIsDialogOpen(false)}>
                        <div className={styles.dialogAddProject}>
                            <div>
                                <h2 className="color font-h2">Create a new Column</h2>
                            </div>
                            <form onSubmit={handleSubmit(onSubmit)}>
                                <div className={styles.div}>
                                    <input placeholder="Project Name" className="Input" {...register("columnName")}></input>
                                    <p className="color">note: the Column name should not be repeated and it should be a valid name</p>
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

                <div className="flex-r">
                    <Button>
                        <Search width={16} height={16}/>
                    </Button>
                    <Button>
                        <ListFilterIcon width={16} height={16}/>
                    </Button>
                    <Button>
                        <SlidersHorizontal width={16} height={16}/>
                    </Button>
                </div>
            </WorkSpaceMiddle>

            <WorkSpaceBody className="WorkSpaceBody">
                {
                    board &&
                    board.columns.map((elem : Column) =>
                    {
                        return (
                            <Column_C col={elem} boardName={boardID}/>
                        );
                    })
                }
            </WorkSpaceBody>
        </WorkSpace>
    );
}

export {Projects};