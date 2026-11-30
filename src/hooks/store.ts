import { create } from "zustand";
import type { Board } from "../utils/types";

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
    board : Board;
    setBoard : () => void;
}

export const useBoardStore = create<BoardState>((set) => (
{
    board : null,
    setBoard : () => set((state) => ({board : state.board})),
}));