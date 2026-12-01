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
    boards : Board[];
    boardsName : string[]
    addBoard : (b : Board) => void;
    setBoard : (boardIdx : number , board : Board) => void;
    getBoard : (boardName : string) => Board;

    addColumn : (boardIdx : number , col : Column) => void;

    addCard : (boardIdx : number , colIdx : number , card : Card) => void;
    setCard : (boardIdx : number , colIdx : number , card : Card) => void;
    delCard : (boardIdx : number , colIdx : number , card : Card) => void;

    moveCard : (
        boardIdx: number,
        sourceColIdx: number,
        destinationColIdx: number,
        sourceCardIdx: number,
        destinationCardIdx: number
    ) => void;
}

export const useBoardStore = create<BoardState>((set , get) =>
({
    boards: [...BOARDS],
    boardsName : [...BOARDS_NAMES],

    addBoard : (b : Board) =>
    {
        get().boards.forEach((elem) =>
        {
            if (elem.name === b.name)
                throw new Error(`Board "${b.name}" already exists`);
        })

        set((state) =>
        {
            const next = [...state.boards];
            b.idx = next.length;
            next.push({...b});
            return { boards : next , boardsName : [...state.boardsName , b.name]};
        });
    },

    setBoard : (boardIdx : number , board : Board) =>
    {
        set((state) => 
        {
            const next = [...state.boards];
            next[boardIdx] = {...board};
            return { boards : next };
        });
    },

    getBoard : (boardName : string) =>
    {
        for (let i = 0 ; i < get().boards.length ; i++)
        {
            if (boardName === get().boards[i].name)
                return {...get().boards[i]};
        }
    },

    addColumn : (boardIdx : number , col : Column) =>
    {
        set((state) =>
        {
            const _board : Board = {...get().boards[boardIdx]};
            const _boards = [...get().boards];
            
            for (let i = 0 ; i < _board.columns.length ; i++)
            {
                if (_board.columns[i].name === col.name)
                {
                    alert("This column already exists");
                    throw new Error("This column already exists");
                }
            }

            col.idx = _board.numOfColumns;
            _boards[boardIdx].columns.push(col);
            _boards[boardIdx].numOfColumns++;

            return {boards : _boards};
        });
    },

    addCard : (boardIdx : number , colIdx : number , card : Card) =>
    {
        set((state) =>
        {
            const _board : Board = {...get().boards[boardIdx]};
            const _boards = [...get().boards];
            
            for (let i = 0 ; i < _board.columns.length ; i++)
            {
                if (_board.columns[i].name === _board.columns[colIdx].name)
                {
                    for (let j = 0 ; j < _board.columns[colIdx].numOfTasks ; j++)
                    {
                        if (card.name === _board.columns[colIdx].cards[j].name)
                        {
                            alert("This card already exists");
                            throw new Error("This card already exists");
                        }
                    }
    
                    card.idx = _board.columns[i].numOfTasks;
                    _boards[boardIdx].columns[i].cards.push(card);
                    _boards[boardIdx].columns[i].numOfTasks++;
                    _boards[boardIdx].numOfTasks++;
                    break;
                }
            }

            return {boards : _boards};
        });
    },

    setCard : (boardIdx : number , colIdx : number , card : Card) =>
    {
        set((state) =>
        {
            const _boards = [...get().boards];
            
            _boards[boardIdx].columns[colIdx].cards[card.idx] = card;
            
            return {boards : _boards};
        });
    },
    
    delCard : (boardIdx : number , colIdx : number , card : Card) =>
    {
        set((state) =>
        {

            const _boards = [...get().boards];
            const _cards = _boards[boardIdx].columns[colIdx].cards.splice(card.idx , 1);

            for (let i = card.idx ; i < _cards.length ; i++)
                _cards[i].idx = i;

            _boards[boardIdx].columns[colIdx].numOfTasks--;
            _boards[boardIdx].columns[colIdx].cards = _cards;
            
            return {boards : _boards};
        })
    },

    moveCard: (boardIdx , sourceColIdx , destinationColIdx , sourceCardIdx , destinationCardIdx) =>
    {
        set((state) => {
            const nextBoards = [...state.boards];
    
            // Clone the board
            const board = { ...nextBoards[boardIdx] };
    
            // Clone the columns array
            const columns = [...board.columns];
    
            // Clone the source and destination columns
            const sourceColumn = {
                ...columns[sourceColIdx],
                cards: [...columns[sourceColIdx].cards],
            };
    
            const destinationColumn =
                sourceColIdx === destinationColIdx
                    ? sourceColumn
                    : {
                        ...columns[destinationColIdx],
                        cards: [...columns[destinationColIdx].cards],
                    };
    
            // Remove the card from its original position
            const [movedCard] = sourceColumn.cards.splice(sourceCardIdx, 1);
    
            if (!movedCard) return state;
    
            // Insert it at the destination position
            destinationColumn.cards.splice(
                destinationCardIdx,
                0,
                movedCard
            );
    
            // Recalculate indexes
            sourceColumn.cards.forEach((card, index) => {
                card.idx = index;
            });
    
            if (sourceColIdx !== destinationColIdx) {
                destinationColumn.cards.forEach((card, index) => {
                    card.idx = index;
                });
            }
    
            // Update columns
            columns[sourceColIdx] = sourceColumn;
            columns[destinationColIdx] = destinationColumn;
    
            // Update board
            board.columns = columns;
            nextBoards[boardIdx] = board;
            nextBoards[boardIdx].columns[sourceColIdx].numOfTasks--;
            nextBoards[boardIdx].columns[destinationColIdx].numOfTasks++;
    
            return {boards : nextBoards};
        });
    },
}));