import type { Card, Column, Priority} from "../utils/types";
import { Card_C } from "./Card";
import styles from "./Column.module.css";
import Button from "./ui/Button";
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
                                <div className={styles.div}>
                                    <input placeholder="Task Title" className="Input" {...register("taskName")}/>
                                    <textarea placeholder="Add a description for your task" className="TextArea" {...register("taskDescription")}/>
                                </div>
                                <div className={styles.div2} {...register("taskPriority")}>
                                    <Menu menuRef={priorityRef} buttonChildren={priority} triggerClassName="ButtonBordered">
                                        <Button onClickFn={() => {setPriority("high"); closeMenu(priorityRef);}}>High</Button>
                                        <Button onClickFn={() => {setPriority("medium"); closeMenu(priorityRef);}}>Medium</Button>
                                        <Button onClickFn={() => {setPriority("low"); closeMenu(priorityRef);}}>Low</Button>
                                    </Menu>
                                    <Menu menuRef={priorityRef} buttonChildren={priority} triggerClassName="ButtonBordered">
                                        <input className="InputN"></input>
                                    </Menu>
                                </div>
                            </div>
                            <hr/>
                            <div className={styles.div2}>
                                <button type="submit" className="ButtonBordered">Add Task</button>
                                <button type="button" onClick={() => setIsDialogOpen(false)} className="ButtonBordered">Cancel</button>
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