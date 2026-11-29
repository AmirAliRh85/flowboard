import type { Card, Column} from "../utils/types";
import { Card_C } from "./Card";
import styles from "./Column.module.css";
import Button from "./ui/Button";
import { Plus } from "lucide-react";

export function Column_C({col} : {col : Column})
{
    return (
        <div className={styles.container}>
            <div className={styles.scontainer}>
                <div>
                    <p>{col.name}</p>
                    <p className="color-s">{col.numOfTasks}</p>
                </div>
                <Button className="color-s p-4">
                    <Plus width={16} height={16}/>
                </Button>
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