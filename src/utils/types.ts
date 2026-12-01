import type { LucideIcon } from "lucide-react";

type Priority = "high" | "medium" | "low";

type Card =
{
    idx : number;

    name : string;
    description? : string;

    priority? : Priority;
    assignee? : string;
    labels? : string[];
    date? : string;
};

type Column =
{
    idx : number;

    name : string;

    numOfTasks : number;
    cards : Card[];
    icon? : LucideIcon;
};

type Board =
{
    idx : number;
    
    name : string;
    numOfTasks : number;
    numOfColumns : number;
    columns : Column[];
}

export {type Card , type Column , type Board , type Priority}