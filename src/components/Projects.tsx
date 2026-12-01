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
import { DragDropProvider } from "@dnd-kit/react";
import { move } from "@dnd-kit/helpers";
import { isSortable } from "@dnd-kit/react/sortable";
// import { fetchBoards } from "../lib/api";

function Projects()
{
    const {boardID} = useParams();

    const setIsCollapsed = usePanelStore((state) => state.setIsCollapsed);
    
    const getBoard = useBoardStore((s) => s.getBoard);
    const addColumn = useBoardStore((s) => s.addColumn);
    const moveCard = useBoardStore(s => s.moveCard);

    const [isDialogOpen , setIsDialogOpen] = useState<boolean>(false);

    const {register , handleSubmit} = useForm();
    
    
    function onSubmit(data)
    {
        if (data.columnName.trim() === "")
            return;

        const col : Column = {idx : 0 , name : data.columnName , numOfTasks : 0 , cards : []};
        addColumn(getBoard(boardID).idx , col);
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
                                    <input placeholder="Column Name" className="Input" {...register("columnName")}></input>
                                    <p className="color">note: the Column name should not be repeated and it should be a valid name</p>
                                </div>
                                <hr/>
                                <div className={styles.div2}>
                                    <BButton type="submit">Create Column</BButton>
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
                <DragDropProvider onDragEnd={(event) =>
                {
                    if (event.canceled) return;

                    const { source, target } = event.operation;

                    if (!source || !target) return;

                    console.log("source ID:", source.id);
                    console.log("target ID:", target.id);

                    if (isSortable(source))
                    {
                        console.log("Initial index:", source.initialIndex);
                        console.log("Current index:", source.index);

                        console.log("Initial group:", source.initialGroup);
                        console.log("Current group:", source.group);

                        moveCard(getBoard(boardID).idx , source.initialGroup as number , source.group as number , source.initialIndex , source.index);
                    }
                }}>
                {
                    getBoard(boardID) &&
                    getBoard(boardID).columns.map((elem : Column) =>
                    {
                        return (
                            <Column_C col={elem} boardName={boardID}/>
                        );
                    })
                }
                </DragDropProvider>
            </WorkSpaceBody>
        </WorkSpace>
    );
}

export {Projects};