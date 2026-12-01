import type { Card, Column, Priority} from "../utils/types";
import { Card_C } from "./Card";
import styles from "./Column.module.css";
import {BButton, Button} from "./ui/Button";
import { Plus } from "lucide-react";
import { Dialog } from "./ui/Dialog";
import { useBoardStore } from "../hooks/store";
import { useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { Menu } from "./ui/Menu";
import { useDroppable } from "@dnd-kit/react";
import { CollisionPriority } from "@dnd-kit/abstract";



export function Column_C({boardName , col} : {boardName : string , col : Column})
{     
    const addCard = useBoardStore((s) => s.addCard)
    const getBoard = useBoardStore(s => s.getBoard);
    
    const [isDialogOpen , setIsDialogOpen] = useState<boolean>(false);

    const {register , handleSubmit} = useForm();

    const priorityRef = useRef<HTMLDivElement | null>(null);
    const [priority , setPriority] = useState<Priority>("low");
    // const dateRef = useRef<HTMLDivElement | null>(null);
    // const [date , setDate] = useState("");
    // const labelRef = useRef<HTMLDivElement | null>(null);
    // const [label , setLabel] = useState("");
    
    function closeMenu(ref)
    {
        ref.current?.hidePopover();
        console.log(ref);
    }
    
    function onSubmit(data)
    {
        if (data.taskName.trim() === "")
            return;

        const card : Card = {idx : 0 , name : data.taskName.trim() , description : data.taskDescription.trim() , priority : priority};

        addCard(getBoard(boardName).idx , col.idx , card);
        
        setIsDialogOpen(false);
    }

    const {ref , isDropTarget} = useDroppable({
        id : `${col.name}`,
        type: "column",
        accept: "card",
        collisionPriority: CollisionPriority.Low,
    });

    return (
        <div className={styles.container}>
            <div className={styles.scontainer}>
                <div>
                    <p>{col.name}</p>
                    <p className="color-s">{col.numOfTasks}</p>
                </div>
                <Button className="color-s p-4" onClick={() => setIsDialogOpen(true)}>
                    <Plus width={16} height={16}/>
                </Button>
                <Dialog isOpen={isDialogOpen} onClose={() => setIsDialogOpen(false)}>
                    <div className={styles.dialogAddProject}>
                        <div>
                            <h2 className="color font-h2">Create a new Task</h2>
                        </div>
                        <form onSubmit={handleSubmit(onSubmit)}>
                            <div className={styles.div}>
                                <div className={styles.div}>
                                    <input placeholder="Task Title" className="Input" {...register("taskName")}/>
                                    <textarea placeholder="Add a description for your task" className="TextArea" {...register("taskDescription")}/>
                                </div>
                                <div className={styles.div2}>
                                    <div {...register("taskPriority")}>
                                        <Menu menuRef={priorityRef} buttonChildren={priority} triggerClassName="BButton">
                                            <Button type="button" onClick={() => {setPriority("high"); closeMenu(priorityRef);}}>High</Button>
                                            <Button type="button" onClick={() => {setPriority("medium"); closeMenu(priorityRef);}}>Medium</Button>
                                            <Button type="button" onClick={() => {setPriority("low"); closeMenu(priorityRef);}}>Low</Button>
                                        </Menu>
                                    </div>
                                    <div>
                                        {/* <Menu menuRef={dateRef} buttonChildren={date} triggerClassName="BButton">
                                            <input placeholder="date" className="InputN" {...register("taskDate")} onChange={e => setDate(e.target.value)}></input>
                                        </Menu> */}
                                    </div>
                                </div>
                            </div>
                            <hr/>
                            <div className={styles.div2}>
                                <BButton type="submit">Add Task</BButton>
                                <BButton type="button" onClick={() => setIsDialogOpen(false)}>Cancel</BButton>
                            </div>
                        </form>
                    </div>
                </Dialog>
            </div>

            <div className={`${styles.scontainer2}`} ref={ref}>
                {
                    col.cards.map((elem : Card) =>
                    {
                        return (
                            <Card_C board={getBoard(boardName)} col={col} card={elem}/>
                        )
                    })
                }
            </div>
        </div>
    );
}