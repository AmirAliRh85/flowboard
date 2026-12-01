import { Calendar } from "lucide-react";
import type { Board, Card, Column } from "../utils/types";
import {Button} from "./ui/Button";
import styles from "./Card.module.css";
import { useBoardStore } from "../hooks/store";
import { useSortable } from "@dnd-kit/react/sortable";

export function Card_C({board , col , card} : {board : Board , col : Column , card : Card})
{
    const setCard = useBoardStore(s => s.setCard);

    const {ref , isDragging } = useSortable({
        id : `${col.name}-${card.name}`,
        index : card.idx,
        group : col.idx,
        type: "card",
        accept: "card",
    });

    return (
        <div className={styles.container} ref={ref} style={{    opacity: isDragging ? 0.5 : 1}}>
            <label>
                {card.name}
            </label>
            <div>
                {
                    card.priority &&
                    <Button className={`${styles.btn} ${card.priority == "high" ? styles.high : (card.priority == "medium" ? styles.medium : styles.low)}`}>
                        {card.priority}
                    </Button>
                }

                {
                    card.date &&
                    <Button className={styles.btn}>
                        <Calendar width={14} height={14}/>
                        {card.date}
                    </Button>
                }

                {
                    card.labels &&
                    card.labels.map((elem) => {
                        return (
                            <Button className={styles.btn}>
                                {elem}
                            </Button>
                        )
                    })
                }
            </div>
        </div>
    );
}