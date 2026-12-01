import { Calendar } from "lucide-react";
import type { Card } from "../utils/types";
import {Button} from "./ui/Button";
import styles from "./Card.module.css";

export function Card_C({card} : {card : Card})
{
    return (
        <div className={styles.container}>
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