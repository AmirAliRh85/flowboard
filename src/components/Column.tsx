import type { Board, Card, Column} from "../utils/types";
import { Card_C } from "./Card";
import styles from "./Column.module.css";
import Button from "./ui/Button";
import { Plus } from "lucide-react";
import { Dialog } from "./ui/Dialog";
import { useBoardStore } from "../hooks/store";
import { useState } from "react";
import { useForm } from "react-hook-form";

export function Column_C({col , boardName} : {col : Column , boardName : string})
{
    const addBoard = useBoardStore((s) => s.addBoard)
    
    const [isDialogOpen , setIsDialogOpen] = useState<boolean>(false);

    const {register , handleSubmit} = useForm();
    
    
    function onSubmit(data)
    {
        if (data.projectName.trim() === "")
            return;

        const col : Column = {};
        addBoard(board);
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
                                    <input placeholder="Task Title" className="Input" {...register("boardName")}/>
                                    <textarea placeholder="Add a description for your task" className="TextArea" {...register("description")}/>
                                </div>
                                <div className={styles.div2}>
                                </div>
                            </div>
                            <hr/>
                            <div className={styles.div2}>
                                <button type="submit" className="ButtonBordered">Add Task</button>
                                <button onClick={() => setIsDialogOpen(false)} className="ButtonBordered">Cancel</button>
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