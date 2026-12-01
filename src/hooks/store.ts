import { create } from "zustand";
import type { Board, Card, Column } from "../utils/types";
import { BOARDS, BOARDS_NAMES } from "../utils/constants";

type PanelState =
{
    isCollapsed : boolean;
    setIsCollapsed : () => void;
    name : string;
    setPanelButton : (new_name : string) => void;
}

export const usePanelStore = create<PanelState>((set) => ({
    isCollapsed : false,
    setIsCollapsed : () => set((state) => ({isCollapsed : !state.isCollapsed})),
    name : "home",
    setPanelButton : (new_name : string) => set({name : new_name}),
}));



type BoardState =
{
    boards : Map<string , Board>;
    boardsName : string[];
    addBoard : (b : Board) => void;
    setBoard : (b : Board) => void;

    addColumn : (boardsName : string , col : Column) => void;

    addCard : (boardName : string , col : Column , card : Card) => void;
}

export const useBoardStore = create<BoardState>((set , get) =>
({
    boards: new Map(BOARDS),
    boardsName : BOARDS_NAMES,

    addBoard : (b : Board) =>
    {
        if (get().boards.has(b.name))
        {
            throw new Error(`Board "${b.name}" already exists`);
        }

        set((state) =>
        {
            const next = new Map(state.boards);
            next.set(b.name, b);
            return { boards : next , boardsName :  [...state.boardsName , b.name] };
        });
    },

    setBoard : (b : Board) =>
    {
        set((state) => 
        {
            const next = new Map(state.boards);
            next.set(b.name , b);
            return { boards : next };
        });
    },

    addColumn : (boardName : string , col : Column) =>
    {
        const _board : Board = {...get().boards.get(boardName)};
        const _boards = new Map<string , Board>([...get().boards]);
        
        for (let i = 0 ; i < _board.columns.length ; i++)
        {
            if (_board.columns[i].name === col.name)
            {
                alert("This column already exists");
                throw new Error("This column already exists");
            }
        }

        _boards.get(boardName).columns.push(col);
        _boards.get(boardName).numOfColumns++;
        _boards.get(boardName).numOfTasks++;

        return {boards : _boards};
    },

    addCard : (boardName : string , col : Column , card : Card) =>
    {
        set((state) =>
        {
            const _board : Board = {...get().boards.get(boardName)};
            const _boards = new Map<string , Board>([...get().boards]);
            
            for (let i = 0 ; i < _board.columns.length ; i++)
            {
                if (_board.columns[i].name === col.name)
                {
                    for (let j = 0 ; j < col.numOfTasks ; j++)
                    {
                        if (card.name === col.cards[j].name)
                        {
                            alert("This card already exists");
                            throw new Error("This card already exists");
                        }
                    }
    
                    _boards.get(boardName).columns[i].cards.push(card);
                    _boards.get(boardName).columns[i].numOfTasks++;
                    _boards.get(boardName).numOfTasks++;
                    break;
                }
            }

            return {boards : _boards};
        });
    },
}));