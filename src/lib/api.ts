import type { Board } from "../utils/types";


// export async function fetchBoard(id : string) : Promise<Board>
// {
//     const response = await fetch(`/api/projects/${id}`);
//     if (!response.ok)
//         throw new Error("Failed to fetch from project api");
//     return response.json();
// };

// export async function fetchBoards() : Promise<Board[]>
// {
//     const response = await fetch(`/api/projects`);
//     if (!response.ok)
//         throw new Error("Failed to fetch from project api");
//     return response.json();
// };

// export async function fetchBoardsName()
// {
//     const names : string[] = (await fetchBoards()).map(elem => elem.name);
//     return names;
// };

// export async function createBoard(board: Board)
// {
//     const url = `/api/projects/${encodeURIComponent(board.name)}`;

//     const response = await fetch(url, {
//         method: "POST",
//         headers: { "Content-Type" : "application/json" },
//         body: JSON.stringify(board),
//     });

//     if (!response.ok) {
//         const text = await response.text().catch(() => "");
//         throw new Error(
//         `Failed to create board (${response.status} ${response.statusText}): ${text}`
//         );
//     }

//     Guard against empty bodies (204) or non-JSON responses
//     const contentType = response.headers.get("content-type") ?? "";
//     if (!contentType.includes("application/json")) {
//         return null;
//     }

//     return response.json();
// }