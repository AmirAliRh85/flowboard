import type { Board } from "../utils/types";


export async function fetchBoard(id : string) : Promise<Board>
{
    const response = await fetch(`/api/projects/${id}`);
    if (!response.ok)
        throw new Error("Failed to fetch from project api");
    return response.json();
};

export async function fetchBoards() : Promise<Board[]>
{
    const response = await fetch(`/api/projects`);
    if (!response.ok)
        throw new Error("Failed to fetch from project api");
    return response.json();
};

export async function fetchBoardsName()
{
    const names : string[] = (await fetchBoards()).map(elem => elem.name);
    return names;
};

export async function createBoard(board : Board)
{
    const response = await fetch(`/api/projects/${board.name}` , {
        method : "POST",
        body : JSON.stringify(board),
        headers : {"Content-Type" : "application/json"},
    });

    if (!response.ok)
    {
        const text = response.text().catch(() => "");
        throw new Error("An Error happened in posting data");
    }

    return response.json();
}