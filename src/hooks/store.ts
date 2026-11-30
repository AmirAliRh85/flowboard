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

    addCard : (col : Column , card : Card) => void;
}

export const useBoardStore = create<BoardState>((set , get) => (
{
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

    addCard : (col : Column , card : Card) =>
    {
        set((state) =>
        {
            const current_panel_button = usePanelStore(s => s.name);

            const new_boards = new Map(state.boards);
            new_boards.get(current_panel_button);
        });
    },
}));