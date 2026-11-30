import { WorkSpace , WorkSpaceBody , WorkSpaceHeader , WorkSpaceMiddle } from "./Workspace";
import Button from "./ui/Button";
import { usePanelStore } from "../hooks/store";
import { PanelLeft , Search , ListFilterIcon , SlidersHorizontal} from "lucide-react";
import { useEffect, useId, useState } from "react";
import type { Board, Column } from "../utils/types";
import { Column_C } from "./Column";
import { fetchBoards } from "../lib/api";
import { useParams } from "react-router";

function Projects()
{
    const {projectID} = useParams();
    const setIsCollapsed = usePanelStore((state) => state.setIsCollapsed);
    const [board , setBoard] = useState<Board>();

    useEffect(() =>
    {
        fetchBoards().then((data) =>
        {
            data.forEach((elem) =>
            {
                if (elem.name === projectID)
                {
                    setBoard(elem);
                    return;
                }
            });
        });

    } , [projectID]);

    const id = useId();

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
                            <Column_C col={elem}/>
                        );
                    })
                }
            </WorkSpaceBody>
        </WorkSpace>
    );
}

export {Projects};