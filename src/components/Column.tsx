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

export function Column_C({col , boardName} : {col : Column , boardName : string})
{
    const addCard = useBoardStore((s) => s.addCard)
    
    const [isDialogOpen , setIsDialogOpen] = useState<boolean>(false);

    const {register , handleSubmit} = useForm();

    const priorityRef = useRef<HTMLDivElement | null>(null);
    const [priority , setPriority] = useState<Priority>("low");
    const dateRef = useRef<HTMLDivElement | null>(null);
    const [date , setDate] = useState("");
    
    function closeMenu(ref)
    {
        ref.current?.hidePopover();
        console.log(ref);
    }
    
    function onSubmit(data)
    {
        if (data.taskName.trim() === "")
            return;

        const card : Card = {name : data.taskName , description : data.taskDescription , priority : priority};

        addCard(boardName , col , card);
        
        setIsDialogOpen(false);
    }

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
                                            <Button onClick={() => {setPriority("high"); closeMenu(priorityRef);}}>High</Button>
                                            <Button onClick={() => {setPriority("medium"); closeMenu(priorityRef);}}>Medium</Button>
                                            <Button onClick={() => {setPriority("low"); closeMenu(priorityRef);}}>Low</Button>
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

            <div className={`${styles.scontainer2}`}>
                {
                    col.cards.map((elem : Card) =>
                    {
                        return (
                            <Card_C card={elem}/>
                        )
                    })
                }
            </div>
        </div>
    );
}