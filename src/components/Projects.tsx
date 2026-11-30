import { WorkSpace , WorkSpaceBody , WorkSpaceHeader , WorkSpaceMiddle } from "./Workspace";
import Button from "./ui/Button";
import { useBoardStore, usePanelStore } from "../hooks/store";
import { PanelLeft , Search , ListFilterIcon , SlidersHorizontal} from "lucide-react";
import { useParams } from "react-router";
import { Column_C } from "./Column";
import type { Column } from "../utils/types";
// import { fetchBoards } from "../lib/api";

function Projects()
{
    const {boardID} = useParams();

    const setIsCollapsed = usePanelStore((state) => state.setIsCollapsed);
    
    const board = useBoardStore((s) => s.boards.get(boardID));


    return (
        <WorkSpace>
            <WorkSpaceHeader>
                <div>
                    <Button onClickFn={setIsCollapsed}>
                        <PanelLeft width={16} height={16}/>
                    </Button>
                </div>
            </WorkSpaceHeader>
            
            <WorkSpaceMiddle>
                <div>
                    <button className="ButtonBordered p-4" >
                        Add Column
                    </button>
                </div>

                <div className="flex-r">
                    <Button>
                        <Search width={16} height={16}/>
                    </Button>
                    <Button>
                        <ListFilterIcon width={16} height={16}/>
                    </Button>
                    <Button>
                        <SlidersHorizontal width={16} height={16}/>
                    </Button>
                </div>
            </WorkSpaceMiddle>

            <WorkSpaceBody className="WorkSpaceBody">
                {
                    board &&
                    board.columns.map((elem : Column) =>
                    {
                        return (
                            <Column_C col={elem} boardName={boardID}/>
                        );
                    })
                }
            </WorkSpaceBody>
        </WorkSpace>
    );
}

export {Projects};